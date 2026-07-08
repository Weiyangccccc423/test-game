# 《第七日来电》第一版生图验收记录

## 1. 生成概况

本轮完成 `batch-02` 与 `batch-03`，并整合此前已通过的 `batch-01`。

正式资产：

- `assets/images/`

源图：

- `assets/source/batch-01/`
- `assets/source/batch-02/`
- `assets/source/batch-03/`

接触表：

- `assets/tmp/contact_batch_02.jpg`
- `assets/tmp/contact_batch_03.jpg`
- `assets/tmp/contact_bg_ui_all.jpg`
- `assets/tmp/contact_cg_all.jpg`
- `assets/tmp/contact_characters_all.jpg`
- `assets/tmp/contact_props_fx_all.jpg`

## 2. 验收结论

结论：第一版设定集资产通过。

可用于：

- 序章原型。
- 第一周目完整流程。
- 电话亭拨号界面。
- 基础线索本和证据展示。
- 梦幻/现实破口/真结局演出。

## 3. 重生成记录

| 资产 | 原问题 | 处理 |
| --- | --- | --- |
| `CG-008` | 初版出现清晰人物脸 | 已重生成无人物版本 |
| `UI-002` | 波形过暗，不够明确 | 已重生成更清晰的波形背景 |
| `CHAR-SZ-003` | 沈栀担忧差分与常态一致性不足 | 已重生成，服装和发型更接近常态 |

## 4. 自动校验

已通过：

```sh
node scripts/validate-image-prep.mjs
.venv/bin/python scripts/validate-generated-assets.py
```

当前 `assets/images/` 下正式 PNG 数量：46。

## 5. 遗留风险

- 角色差分仍是生成式近似一致，正式生产阶段建议引入参考图或专门立绘流程。
- 关键中文、号码、档案文本应后期手动添加。
- FX 在引擎内需要按场景调透明度和混合模式。
