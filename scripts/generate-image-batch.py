#!/usr/bin/env python3
"""Minimal project-local image batch generator.

This intentionally does not modify or replace the system imagegen CLI. It exists
because some OpenAI-compatible gateways expose model names such as
`openai/gpt-image-2`, while the system CLI validates only bare `gpt-image-*`
names.
"""

from __future__ import annotations

import argparse
import base64
import json
import os
import sys
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from typing import Any

from openai import OpenAI


def load_dotenv(path: Path) -> None:
    if not path.exists():
        return

    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        if key and key not in os.environ:
            os.environ[key] = value


def build_prompt(job: dict[str, Any]) -> str:
    lines: list[str] = []

    field_labels = [
        ("use_case", "Use case"),
        ("scene", "Scene/backdrop"),
        ("subject", "Subject"),
        ("style", "Style/medium"),
        ("composition", "Composition/framing"),
        ("lighting", "Lighting/mood"),
        ("palette", "Color palette"),
        ("materials", "Materials/textures"),
        ("text", "Text"),
        ("constraints", "Constraints"),
    ]

    for field, label in field_labels:
        value = job.get(field)
        if value:
            lines.append(f"{label}: {value}")

    prompt = job.get("prompt")
    if prompt:
        lines.append(f"Primary request: {prompt}" if lines else str(prompt))

    negative = job.get("negative")
    if negative:
        lines.append(f"Avoid: {negative}")

    return "\n".join(lines).strip()


def output_paths(job: dict[str, Any], out_dir: Path, index: int, n: int, output_format: str) -> list[Path]:
    out = job.get("out")
    if out:
        base = out_dir / str(out)
    else:
        base = out_dir / f"image_{index}.{output_format}"

    if n == 1:
        return [base]

    stem = base.stem
    suffix = base.suffix or f".{output_format}"
    return [base.with_name(f"{stem}_{i + 1}{suffix}") for i in range(n)]


def request_image(client: OpenAI, job: dict[str, Any], args: argparse.Namespace) -> tuple[dict[str, Any], list[Path]]:
    prompt = build_prompt(job)
    if not prompt:
        raise ValueError("job is missing prompt")

    model = job.get("model") or args.model
    size = job.get("size") or args.size
    quality = job.get("quality") or args.quality
    output_format = job.get("output_format") or args.output_format
    n = int(job.get("n") or args.n)

    params: dict[str, Any] = {
        "model": model,
        "prompt": prompt,
        "n": n,
        "size": size,
        "quality": quality,
        "output_format": output_format,
    }

    if job.get("background") or args.background:
        params["background"] = job.get("background") or args.background
    if job.get("moderation") or args.moderation:
        params["moderation"] = job.get("moderation") or args.moderation
    if job.get("output_compression") or args.output_compression is not None:
        params["output_compression"] = int(job.get("output_compression") or args.output_compression)

    response = client.images.generate(**params)
    outputs = output_paths(job, args.out_dir, int(job["_index"]), n, output_format)

    for item, out_path in zip(response.data, outputs):
        out_path.parent.mkdir(parents=True, exist_ok=True)
        b64_json = getattr(item, "b64_json", None)
        if not b64_json:
            raise RuntimeError("image response did not contain b64_json")
        out_path.write_bytes(base64.b64decode(b64_json))

    return job, outputs


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate image assets from a JSONL batch file.")
    parser.add_argument("--input", required=True, type=Path)
    parser.add_argument("--out-dir", required=True, type=Path)
    parser.add_argument("--model", default=os.environ.get("IMAGE_MODEL", "gpt-image-2"))
    parser.add_argument("--size", default="auto")
    parser.add_argument("--quality", default="medium")
    parser.add_argument("--output-format", default="png")
    parser.add_argument("--output-compression", type=int)
    parser.add_argument("--background")
    parser.add_argument("--moderation")
    parser.add_argument("--n", type=int, default=1)
    parser.add_argument("--concurrency", type=int, default=2)
    parser.add_argument("--force", action="store_true")
    parser.add_argument("--max-attempts", type=int, default=1)
    parser.add_argument("--env-file", type=Path, default=Path(".env"))
    args = parser.parse_args()

    load_dotenv(args.env_file)

    api_key = os.environ.get("OPENAI_API_KEY")
    if not api_key:
        print("Error: OPENAI_API_KEY is not set.", file=sys.stderr)
        return 2

    base_url = os.environ.get("OPENAI_BASE_URL") or None
    client = OpenAI(api_key=api_key, base_url=base_url)
    args.out_dir.mkdir(parents=True, exist_ok=True)

    jobs: list[dict[str, Any]] = []
    with args.input.open("r", encoding="utf-8") as handle:
        for index, line in enumerate(handle, start=1):
            if not line.strip():
                continue
            job = json.loads(line)
            job["_index"] = index
            outputs = output_paths(job, args.out_dir, index, int(job.get("n") or args.n), job.get("output_format") or args.output_format)
            if not args.force:
                existing = [str(path) for path in outputs if path.exists()]
                if existing:
                    raise FileExistsError(f"output exists; use --force to replace: {existing[0]}")
            jobs.append(job)

    print(f"OPENAI_API_KEY is set.")
    if base_url:
        print("OPENAI_BASE_URL is set.")
    print(f"Generating {len(jobs)} job(s) with model {args.model}.")

    failures: list[str] = []
    with ThreadPoolExecutor(max_workers=max(1, args.concurrency)) as executor:
        future_to_job = {}
        for job in jobs:
            future = executor.submit(run_with_retries, client, job, args)
            future_to_job[future] = job

        for future in as_completed(future_to_job):
            job = future_to_job[future]
            label = job.get("out") or f"job {job['_index']}"
            try:
                _, paths = future.result()
                print(f"[ok] {label} -> {', '.join(str(path) for path in paths)}")
            except Exception as error:  # noqa: BLE001 - batch runner should continue and report all failures
                failures.append(f"{label}: {error}")
                print(f"[failed] {label}: {error}", file=sys.stderr)

    if failures:
        print("\nFailures:", file=sys.stderr)
        for failure in failures:
            print(f"- {failure}", file=sys.stderr)
        return 1

    return 0


def run_with_retries(client: OpenAI, job: dict[str, Any], args: argparse.Namespace) -> tuple[dict[str, Any], list[Path]]:
    attempts = max(1, args.max_attempts)
    last_error: Exception | None = None
    for attempt in range(1, attempts + 1):
        try:
            return request_image(client, job, args)
        except Exception as error:  # noqa: BLE001 - retry wrapper preserves the final error
            last_error = error
            if attempt < attempts:
                time.sleep(min(2 * attempt, 8))
    assert last_error is not None
    raise last_error


if __name__ == "__main__":
    raise SystemExit(main())
