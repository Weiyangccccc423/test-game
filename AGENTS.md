# AGENTS.md

本文件给后续自动化协作者使用。人类阅读入口见 `README.md`。

## 当前项目状态

《第七日来电》是一个 Web 文字冒险 / 推理悬疑视觉小说项目。

当前已完成：

- 主线设定、七日时间线、电话亭规则、案件真相、证据链和结局设计。
- 序章与第一周目脚本、分镜、美术方向和图像提示词。
- 三批视觉资产生成与验收，正式 PNG 共 46 张。
- 第一版设定集：`docs/setting-collection-v1.md`。
- 第一版生图验收记录：`docs/image-generation-review-v1.md`。

## 快速入口

优先阅读：

1. `README.md`：仓库入口和目录索引。
2. `docs/README.md`：设计文档索引。
3. `docs/setting-collection-v1.md`：当前设定集和资产使用说明。
4. `data/image-assets.json`：机器可读资产清单。
5. `scripts/README.md`：脚本、生成和校验流程。

## 工作边界

- 不要打印、复制或提交 `.env` 内容。
- 不要把 API key、base URL 或请求响应中的私密凭据写入文档、源码或日志。
- 不要修改 `/root/.codex/skills/.system/*` 下的系统脚本。
- 不要随意覆盖 `assets/images/` 中已验收资产；若要替换，先保留源图和记录原因。
- `assets/source/` 保存生成源图和重生成备份，通常不作为游戏直接引用。
- `assets/tmp/` 保存接触表和检查图，可以重建，不应作为剧情或引擎逻辑来源。
- 关键中文、号码、档案正文应由游戏 UI 或后期贴图添加，不依赖生成图中的随机文字。

## 目录职责

| 路径 | 用途 |
| --- | --- |
| `docs/` | 剧情、规则、分镜、美术和验收文档 |
| `assets/images/` | 游戏正式引用的 PNG 资产 |
| `assets/source/` | 图像模型生成源图 |
| `assets/tmp/` | 接触表和视觉检查临时图 |
| `data/` | 机器可读 manifest |
| `scripts/` | 生成、后处理和校验脚本 |
| `tmp/imagegen/` | 图像生成 JSONL 批次任务 |

## 常用校验

```sh
node scripts/validate-image-prep.mjs
.venv/bin/python scripts/validate-generated-assets.py
```

预期：

- `Image preparation validation passed.`
- `Generated asset validation passed.`

## 图像生成约定

项目使用本地脚本调用用户配置的 OpenAI 兼容图像网关：

```sh
.venv/bin/python scripts/generate-image-batch.py \
  --input tmp/imagegen/batch-02.jsonl \
  --out-dir assets/source/batch-02 \
  --model openai/gpt-image-2 \
  --quality medium \
  --concurrency 2 \
  --force
```

脚本读取 `.env`，但不得输出凭据。透明角色和 FX 采用纯色绿幕源图加本地去背景流程，正式落盘后用 `scripts/validate-generated-assets.py` 检查 RGBA 与透明角。

## 文档维护约定

- 新增剧情设定时，优先更新对应主题文档，再更新 `docs/README.md`。
- 新增正式资产时，必须同步更新 `data/image-assets.json`。
- 新增脚本时，必须同步更新 `scripts/README.md`。
- 新增目录级约定时，优先在该目录的 `README.md` 中说明。
- 文档中的资产路径应指向 `assets/images/`，除非明确讨论源图或检查图。
