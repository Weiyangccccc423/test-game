# 《第七日来电》第一批生图验收记录

## 1. 生成概况

生成批次：

- `batch-01` 原型必需资产。

模型：

- `openai/gpt-image-2`

生成方式：

- 项目内脚本 `scripts/generate-image-batch.py`。
- 原因：当前网关暴露模型名为 `openai/gpt-image-2`，系统 imagegen CLI 只接受裸 `gpt-image-*` 模型名。

源图目录：

- `assets/source/batch-01/`

正式资产目录：

- `assets/images/`

## 2. 人工视觉验收

| ID | 结果 | 备注 |
| --- | --- | --- |
| `BG-001` | 通过 | 海边小站、雨后雾气、可作为轮回起点 |
| `BG-002` | 通过 | 暗红电话亭、白天雨后、玻璃反光可用 |
| `BG-003` | 通过 | 雨夜电话亭，和白天版本风格接近 |
| `BG-005` | 通过 | 父亲旧居有私人记忆感，不像鬼屋 |
| `BG-007` | 通过 | 旧疗养院真实废弃感成立 |
| `BG-008` | 通过 | 旧电话局外观和线路感明确 |
| `BG-009` | 通过 | 资料室走廊、广播控制箱、密室氛围成立 |
| `CHAR-SZ-001` | 通过 | 沈栀职业感、相机和笔记明确 |
| `CHAR-QX-001` | 通过 | 秦雪声无害老人外观成立，手部可见 |
| `CHAR-LWZ-001` | 通过 | 已后期降低透明度和冷色处理，作为电话残影可用 |
| `CG-001` | 通过 | 雨夜电话亭倒影和主角模糊影子成立 |
| `CG-008` | 通过 | 初版出现人物脸，已重生成无人物版本并替换 |
| `PROP-001` | 通过 | 留有手动添加“17 号线路”的空白 |
| `PROP-002` | 通过 | 旧照片与空白背面适合后期加字 |

## 3. 后期处理

角色透明处理：

- `assets/images/characters/shenzhi/normal.png`
- `assets/images/characters/qin_xuesheng/normal.png`
- `assets/images/characters/lin_wanzhao/echo.png`

处理方式：

- 从绿幕源图使用 chroma-key 去背。
- 林晚照额外降低 alpha 并轻微冷色化，以增强残影感。

重生成：

- `CG-008` 初版因包含清晰人物脸，与主角不露正脸设定冲突。
- 已生成 `assets/source/batch-01/cg/cg_008_loop_2359_v2.png` 并替换正式文件。

## 4. 自动校验

通过命令：

```sh
.venv/bin/python scripts/validate-generated-assets.py
```

检查项：

- 所有第一批 target 文件存在。
- 背景和 CG 为 `2048x1152`。
- 物证为 `1280x960`。
- 角色为 `1024x1536`。
- 角色为 RGBA。
- 角色四角透明。
- `data/image-assets.json` 中第一批状态为 `approved`。

## 5. 当前可用于原型的正式资产

背景：

- `assets/images/bg/bg_001_station_morning.png`
- `assets/images/bg/bg_002_phone_booth_day.png`
- `assets/images/bg/bg_003_phone_booth_night_rain.png`
- `assets/images/bg/bg_005_father_house_dusk.png`
- `assets/images/bg/bg_007_sanatorium_exterior.png`
- `assets/images/bg/bg_008_telephone_exchange.png`
- `assets/images/bg/bg_009_archive_corridor_night.png`

角色：

- `assets/images/characters/shenzhi/normal.png`
- `assets/images/characters/qin_xuesheng/normal.png`
- `assets/images/characters/lin_wanzhao/echo.png`

CG：

- `assets/images/cg/cg_001_phone_booth_reflection.png`
- `assets/images/cg/cg_008_loop_2359.png`

物证：

- `assets/images/props/prop_001_father_note.png`
- `assets/images/props/prop_002_old_photo.png`

## 6. 注意事项

- 生成图中所有关键中文仍应后期手动添加。
- 第一批可支撑序章和第一周目的核心原型。
- 第二批生成前，应以本批电话亭造型和整体色调作为一致性参考。
