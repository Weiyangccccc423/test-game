#!/usr/bin/env python3
"""Validate generated image assets listed in data/image-assets.json."""

from __future__ import annotations

import json
import sys
from pathlib import Path

from PIL import Image


EXPECTED_SIZE = {
    "background": (2048, 1152),
    "cg": (2048, 1152),
    "ui": (2048, 1152),
    "fx": (2048, 1152),
    "prop": (1280, 960),
    "character": (1024, 1536),
}

ALPHA_TYPES = {"character", "fx"}


def main() -> int:
    root = Path.cwd()
    manifest = json.loads((root / "data/image-assets.json").read_text(encoding="utf-8"))
    errors: list[str] = []

    for batch in manifest["batches"]:
        for asset in batch["assets"]:
            target = root / asset["target"]
            if not target.exists():
                errors.append(f"{asset['id']}: missing target {asset['target']}")
                continue

            try:
                image = Image.open(target)
            except Exception as error:  # noqa: BLE001
                errors.append(f"{asset['id']}: cannot open image: {error}")
                continue

            expected = EXPECTED_SIZE.get(asset["type"])
            if expected and image.size != expected:
                errors.append(f"{asset['id']}: expected size {expected}, got {image.size}")

            if asset["type"] in ALPHA_TYPES:
                if image.mode != "RGBA":
                    errors.append(f"{asset['id']}: {asset['type']} image must be RGBA, got {image.mode}")
                else:
                    alpha = image.getchannel("A")
                    if alpha.getextrema()[0] != 0:
                        errors.append(f"{asset['id']}: alpha channel has no transparent pixels")
                    corners = [
                        alpha.getpixel((0, 0)),
                        alpha.getpixel((image.width - 1, 0)),
                        alpha.getpixel((0, image.height - 1)),
                        alpha.getpixel((image.width - 1, image.height - 1)),
                    ]
                    if any(value != 0 for value in corners):
                        errors.append(f"{asset['id']}: image corners are not transparent: {corners}")
            elif image.mode not in {"RGB", "RGBA"}:
                errors.append(f"{asset['id']}: unexpected image mode {image.mode}")

            if asset["status"] != "approved":
                errors.append(f"{asset['id']}: expected approved status, got {asset['status']}")

    if errors:
        print("Generated asset validation failed:\n", file=sys.stderr)
        for error in errors:
            print(f"- {error}", file=sys.stderr)
        return 1

    print("Generated asset validation passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
