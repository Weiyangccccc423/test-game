#!/usr/bin/env python3
"""Finalize generated image batches into project-ready assets."""

from __future__ import annotations

import argparse
import shutil
import subprocess
import sys
from dataclasses import dataclass
from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path(__file__).resolve().parents[1]
CODEX_HOME = Path.home() / ".codex"
CHROMA_HELPER = CODEX_HOME / "skills/.system/imagegen/scripts/remove_chroma_key.py"


@dataclass(frozen=True)
class CopyAsset:
    source: str
    target: str


@dataclass(frozen=True)
class AlphaAsset:
    source: str
    target: str
    alpha_scale: float | None = None
    cool_tint: bool = False


COPY_ASSETS = [
    CopyAsset("assets/source/batch-02/bg/bg_004_inn_reception.png", "assets/images/bg/bg_004_inn_reception.png"),
    CopyAsset("assets/source/batch-02/bg/bg_006_town_office_notice.png", "assets/images/bg/bg_006_town_office_notice.png"),
    CopyAsset("assets/source/batch-02/bg/bg_010_archive_room.png", "assets/images/bg/bg_010_archive_room.png"),
    CopyAsset("assets/source/batch-02/cg/cg_003_father_note_scene.png", "assets/images/cg/cg_003_father_note_scene.png"),
    CopyAsset("assets/source/batch-02/cg/cg_007_locked_room_scene.png", "assets/images/cg/cg_007_locked_room_scene.png"),
    CopyAsset("assets/source/batch-02/ui/ui_001_phone_dial.png", "assets/images/ui/ui_001_phone_dial.png"),
    CopyAsset("assets/source/batch-02/ui/ui_002_call_waveform.png", "assets/images/ui/ui_002_call_waveform.png"),
    CopyAsset("assets/source/batch-02/ui/ui_003_clue_notebook.png", "assets/images/ui/ui_003_clue_notebook.png"),
    CopyAsset("assets/source/batch-03/cg/cg_004_qin_double_age.png", "assets/images/cg/cg_004_qin_double_age.png"),
    CopyAsset("assets/source/batch-03/cg/cg_005_lin_first_call.png", "assets/images/cg/cg_005_lin_first_call.png"),
    CopyAsset("assets/source/batch-03/cg/cg_009_reality_breach.png", "assets/images/cg/cg_009_reality_breach.png"),
    CopyAsset("assets/source/batch-03/cg/cg_010_true_ending_after_rain.png", "assets/images/cg/cg_010_true_ending_after_rain.png"),
    CopyAsset("assets/source/batch-03/props/prop_003_anonymous_note.png", "assets/images/props/prop_003_anonymous_note.png"),
    CopyAsset("assets/source/batch-03/props/prop_004_old_phone_card.png", "assets/images/props/prop_004_old_phone_card.png"),
    CopyAsset("assets/source/batch-03/props/prop_005_medical_note.png", "assets/images/props/prop_005_medical_note.png"),
    CopyAsset("assets/source/batch-03/props/prop_006_line_map.png", "assets/images/props/prop_006_line_map.png"),
    CopyAsset("assets/source/batch-03/props/prop_007_key_envelope.png", "assets/images/props/prop_007_key_envelope.png"),
    CopyAsset("assets/source/batch-03/props/prop_008_teacup_medicine.png", "assets/images/props/prop_008_teacup_medicine.png"),
]


ALPHA_ASSETS = [
    AlphaAsset("assets/source/batch-02/characters/gu_huairen_normal_source.png", "assets/images/characters/gu_huairen/normal.png"),
    AlphaAsset("assets/source/batch-02/characters/gu_huairen_tired_source.png", "assets/images/characters/gu_huairen/tired.png"),
    AlphaAsset("assets/source/batch-02/characters/he_yunshen_normal_source.png", "assets/images/characters/he_yunshen/normal.png"),
    AlphaAsset("assets/source/batch-02/characters/he_yunshen_angry_source.png", "assets/images/characters/he_yunshen/angry.png"),
    AlphaAsset("assets/source/batch-02/characters/lu_mingzhou_normal_source.png", "assets/images/characters/lu_mingzhou/normal.png"),
    AlphaAsset("assets/source/batch-03/characters/shenzhi_investigate_source.png", "assets/images/characters/shenzhi/investigate.png"),
    AlphaAsset("assets/source/batch-03/characters/shenzhi_worried_source.png", "assets/images/characters/shenzhi/worried.png"),
    AlphaAsset("assets/source/batch-03/characters/qin_xuesheng_tense_source.png", "assets/images/characters/qin_xuesheng/tense.png"),
    AlphaAsset("assets/source/batch-03/characters/qin_xuesheng_cold_source.png", "assets/images/characters/qin_xuesheng/cold.png"),
    AlphaAsset("assets/source/batch-03/characters/lin_wanzhao_wary_source.png", "assets/images/characters/lin_wanzhao/wary.png", 0.78, True),
    AlphaAsset("assets/source/batch-03/characters/lin_wanzhao_relieved_source.png", "assets/images/characters/lin_wanzhao/relieved.png", 0.74, True),
    AlphaAsset("assets/source/batch-03/characters/xu_mingyuan_echo_source.png", "assets/images/characters/xu_mingyuan/echo.png", 0.70, True),
    AlphaAsset("assets/source/batch-03/fx/fx_001_glass_white_reflection_source.png", "assets/images/fx/fx_001_glass_white_reflection.png", 0.42, False),
    AlphaAsset("assets/source/batch-03/fx/fx_002_old_town_echo_source.png", "assets/images/fx/fx_002_old_town_echo.png", 0.36, True),
]


BATCH_02_TARGETS = [
    "assets/images/bg/bg_004_inn_reception.png",
    "assets/images/bg/bg_006_town_office_notice.png",
    "assets/images/bg/bg_010_archive_room.png",
    "assets/images/characters/gu_huairen/normal.png",
    "assets/images/characters/gu_huairen/tired.png",
    "assets/images/characters/he_yunshen/normal.png",
    "assets/images/characters/he_yunshen/angry.png",
    "assets/images/characters/lu_mingzhou/normal.png",
    "assets/images/cg/cg_003_father_note_scene.png",
    "assets/images/cg/cg_007_locked_room_scene.png",
    "assets/images/ui/ui_001_phone_dial.png",
    "assets/images/ui/ui_002_call_waveform.png",
    "assets/images/ui/ui_003_clue_notebook.png",
]


BATCH_03_TARGETS = [
    "assets/images/cg/cg_004_qin_double_age.png",
    "assets/images/cg/cg_005_lin_first_call.png",
    "assets/images/cg/cg_009_reality_breach.png",
    "assets/images/cg/cg_010_true_ending_after_rain.png",
    "assets/images/characters/shenzhi/investigate.png",
    "assets/images/characters/shenzhi/worried.png",
    "assets/images/characters/qin_xuesheng/tense.png",
    "assets/images/characters/qin_xuesheng/cold.png",
    "assets/images/characters/lin_wanzhao/wary.png",
    "assets/images/characters/lin_wanzhao/relieved.png",
    "assets/images/characters/xu_mingyuan/echo.png",
    "assets/images/props/prop_003_anonymous_note.png",
    "assets/images/props/prop_004_old_phone_card.png",
    "assets/images/props/prop_005_medical_note.png",
    "assets/images/props/prop_006_line_map.png",
    "assets/images/props/prop_007_key_envelope.png",
    "assets/images/props/prop_008_teacup_medicine.png",
    "assets/images/fx/fx_001_glass_white_reflection.png",
    "assets/images/fx/fx_002_old_town_echo.png",
]


def copy_assets() -> None:
    for asset in COPY_ASSETS:
        source = ROOT / asset.source
        target = ROOT / asset.target
        if not source.exists():
            raise FileNotFoundError(source)
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(source, target)
        print(f"[copy] {asset.target}")


def remove_chroma(source: Path, target: Path) -> None:
    if not CHROMA_HELPER.exists():
        raise FileNotFoundError(CHROMA_HELPER)
    target.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [
            sys.executable,
            str(CHROMA_HELPER),
            "--input",
            str(source),
            "--out",
            str(target),
            "--auto-key",
            "border",
            "--soft-matte",
            "--transparent-threshold",
            "12",
            "--opaque-threshold",
            "220",
            "--despill",
        ],
        check=True,
    )


def adjust_alpha(path: Path, alpha_scale: float | None, cool_tint: bool) -> None:
    if alpha_scale is None and not cool_tint:
        return

    image = Image.open(path).convert("RGBA")
    r, g, b, a = image.split()
    if cool_tint:
        r = r.point(lambda value: max(0, min(255, int(value * 0.86))))
        g = g.point(lambda value: max(0, min(255, int(value * 0.96))))
        b = b.point(lambda value: max(0, min(255, int(value * 1.08 + 8))))
    if alpha_scale is not None:
        a = a.point(lambda value: max(0, min(255, int(value * alpha_scale))))
    Image.merge("RGBA", (r, g, b, a)).save(path)


def alpha_assets() -> None:
    for asset in ALPHA_ASSETS:
        source = ROOT / asset.source
        target = ROOT / asset.target
        if not source.exists():
            raise FileNotFoundError(source)
        remove_chroma(source, target)
        adjust_alpha(target, asset.alpha_scale, asset.cool_tint)
        print(f"[alpha] {asset.target}")


def checkerboard(size: tuple[int, int], cell: int = 16) -> Image.Image:
    image = Image.new("RGB", size, (220, 220, 220))
    draw = ImageDraw.Draw(image)
    for y in range(0, size[1], cell):
        for x in range(0, size[0], cell):
            if (x // cell + y // cell) % 2 == 0:
                draw.rectangle([x, y, x + cell - 1, y + cell - 1], fill=(188, 188, 188))
    return image


def fit_image(image: Image.Image, box: tuple[int, int]) -> Image.Image:
    work = image.convert("RGBA")
    work.thumbnail(box, Image.Resampling.LANCZOS)
    return work


def make_contact_sheet(paths: list[str], out_path: str, columns: int = 4) -> None:
    tile_w, tile_h, label_h, margin = 360, 260, 34, 16
    rows = (len(paths) + columns - 1) // columns
    sheet = Image.new("RGB", (columns * tile_w + (columns + 1) * margin, rows * (tile_h + label_h) + (rows + 1) * margin), (34, 38, 41))
    draw = ImageDraw.Draw(sheet)

    for index, rel_path in enumerate(paths):
        path = ROOT / rel_path
        image = Image.open(path)
        row, col = divmod(index, columns)
        x = margin + col * (tile_w + margin)
        y = margin + row * (tile_h + label_h + margin)
        bg = checkerboard((tile_w, tile_h))
        thumb = fit_image(image, (tile_w, tile_h))
        px = x + (tile_w - thumb.width) // 2
        py = y + (tile_h - thumb.height) // 2
        bg.paste(thumb, (px - x, py - y), thumb if thumb.mode == "RGBA" else None)
        sheet.paste(bg, (x, y))
        label = Path(rel_path).name
        draw.text((x + 6, y + tile_h + 8), label[:48], fill=(238, 238, 238))

    out = ROOT / out_path
    out.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out, quality=92)
    print(f"[sheet] {out_path}")


def validate_targets(paths: list[str]) -> None:
    missing = [path for path in paths if not (ROOT / path).exists()]
    if missing:
        raise FileNotFoundError("missing finalized assets: " + ", ".join(missing))


def main() -> int:
    parser = argparse.ArgumentParser(description="Finalize generated image batches.")
    parser.add_argument("--skip-copy", action="store_true")
    parser.add_argument("--skip-alpha", action="store_true")
    parser.add_argument("--skip-sheets", action="store_true")
    args = parser.parse_args()

    if not args.skip_copy:
        copy_assets()
    if not args.skip_alpha:
        alpha_assets()

    targets = BATCH_02_TARGETS + BATCH_03_TARGETS
    validate_targets(targets)
    if not args.skip_sheets:
        make_contact_sheet(BATCH_02_TARGETS, "assets/tmp/contact_batch_02.jpg")
        make_contact_sheet(BATCH_03_TARGETS, "assets/tmp/contact_batch_03.jpg")
        make_contact_sheet(
            [
                "assets/images/bg/bg_001_station_morning.png",
                "assets/images/bg/bg_002_phone_booth_day.png",
                "assets/images/bg/bg_003_phone_booth_night_rain.png",
                "assets/images/bg/bg_004_inn_reception.png",
                "assets/images/bg/bg_005_father_house_dusk.png",
                "assets/images/bg/bg_006_town_office_notice.png",
                "assets/images/bg/bg_007_sanatorium_exterior.png",
                "assets/images/bg/bg_008_telephone_exchange.png",
                "assets/images/bg/bg_009_archive_corridor_night.png",
                "assets/images/bg/bg_010_archive_room.png",
                "assets/images/ui/ui_001_phone_dial.png",
                "assets/images/ui/ui_002_call_waveform.png",
                "assets/images/ui/ui_003_clue_notebook.png",
            ],
            "assets/tmp/contact_bg_ui_all.jpg",
        )
        make_contact_sheet(
            [
                "assets/images/cg/cg_001_phone_booth_reflection.png",
                "assets/images/cg/cg_003_father_note_scene.png",
                "assets/images/cg/cg_004_qin_double_age.png",
                "assets/images/cg/cg_005_lin_first_call.png",
                "assets/images/cg/cg_007_locked_room_scene.png",
                "assets/images/cg/cg_008_loop_2359.png",
                "assets/images/cg/cg_009_reality_breach.png",
                "assets/images/cg/cg_010_true_ending_after_rain.png",
            ],
            "assets/tmp/contact_cg_all.jpg",
        )
        make_contact_sheet(
            [
                "assets/images/characters/shenzhi/normal.png",
                "assets/images/characters/shenzhi/investigate.png",
                "assets/images/characters/shenzhi/worried.png",
                "assets/images/characters/qin_xuesheng/normal.png",
                "assets/images/characters/qin_xuesheng/tense.png",
                "assets/images/characters/qin_xuesheng/cold.png",
                "assets/images/characters/lin_wanzhao/echo.png",
                "assets/images/characters/lin_wanzhao/wary.png",
                "assets/images/characters/lin_wanzhao/relieved.png",
                "assets/images/characters/gu_huairen/normal.png",
                "assets/images/characters/gu_huairen/tired.png",
                "assets/images/characters/he_yunshen/normal.png",
                "assets/images/characters/he_yunshen/angry.png",
                "assets/images/characters/lu_mingzhou/normal.png",
                "assets/images/characters/xu_mingyuan/echo.png",
            ],
            "assets/tmp/contact_characters_all.jpg",
            columns=5,
        )
        make_contact_sheet(
            [
                "assets/images/props/prop_001_father_note.png",
                "assets/images/props/prop_002_old_photo.png",
                "assets/images/props/prop_003_anonymous_note.png",
                "assets/images/props/prop_004_old_phone_card.png",
                "assets/images/props/prop_005_medical_note.png",
                "assets/images/props/prop_006_line_map.png",
                "assets/images/props/prop_007_key_envelope.png",
                "assets/images/props/prop_008_teacup_medicine.png",
                "assets/images/fx/fx_001_glass_white_reflection.png",
                "assets/images/fx/fx_002_old_town_echo.png",
            ],
            "assets/tmp/contact_props_fx_all.jpg",
        )

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
