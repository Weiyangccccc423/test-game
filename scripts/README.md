# 脚本索引

本目录保存图像生成、后处理和校验脚本。所有脚本默认从仓库根目录运行。

## 脚本列表

| 脚本 | 用途 |
| --- | --- |
| `validate-image-prep.mjs` | 校验核心文档、提示词章节、manifest 结构和目标目录 |
| `generate-image-batch.py` | 从 JSONL 批次调用图像 API 并写入源图 |
| `finalize-generated-assets.py` | 将源图复制/去背景为正式资产，并生成接触表 |
| `validate-generated-assets.py` | 校验正式资产存在、尺寸、状态和透明通道 |

## 环境

Python 依赖位于本地 `.venv/`。`uv` 位于 `.tools/bin/uv`。

图像生成脚本读取 `.env`：

```sh
OPENAI_API_KEY=
OPENAI_BASE_URL=
IMAGE_MODEL=openai/gpt-image-2
```

不要打印或提交 `.env`。

## 校验

准备校验：

```sh
node scripts/validate-image-prep.mjs
```

正式资产校验：

```sh
.venv/bin/python scripts/validate-generated-assets.py
```

当前正式资产预期：

- 背景、CG、UI、FX：`2048x1152`
- 物证：`1280x960`
- 角色：`1024x1536`
- 角色和 FX：`RGBA` 且四角透明
- `data/image-assets.json` 中状态为 `approved`

## 生成流程

从批次文件生成源图：

```sh
.venv/bin/python scripts/generate-image-batch.py \
  --input tmp/imagegen/batch-02.jsonl \
  --out-dir assets/source/batch-02 \
  --model openai/gpt-image-2 \
  --quality medium \
  --concurrency 2 \
  --force
```

后处理正式资产并生成接触表：

```sh
.venv/bin/python scripts/finalize-generated-assets.py
```

仅重建接触表：

```sh
.venv/bin/python scripts/finalize-generated-assets.py --skip-copy --skip-alpha
```

## 注意事项

- `generate-image-batch.py` 是项目本地脚本，用于兼容 `openai/gpt-image-2` 这类网关模型名。
- 不要修改系统 imagegen skill CLI。
- 透明资产采用绿幕源图加本地去背景流程。
- 重生成正式资产后，必须重新运行两个校验命令。
