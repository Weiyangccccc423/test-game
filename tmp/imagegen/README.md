# 图像生成批次索引

本目录保存图像生成 JSONL 任务文件。

| 文件 | 内容 |
| --- | --- |
| `batch-01.jsonl` | 原型必需资产 |
| `batch-02.jsonl` | 第一周目完整体验资产 |
| `batch-03.jsonl` | 梦幻与终局资产 |
| `cg-008-retry.jsonl` | `CG-008` 无人物版本重生成 |
| `retry-visual-fixes.jsonl` | `UI-002` 与 `CHAR-SZ-003` 修正重生成 |

## 使用方式

```sh
.venv/bin/python scripts/generate-image-batch.py \
  --input tmp/imagegen/batch-03.jsonl \
  --out-dir assets/source/batch-03 \
  --model openai/gpt-image-2 \
  --quality medium \
  --concurrency 2 \
  --force
```

## 规则

- JSONL 文件不得包含 API key 或 base URL。
- `out` 字段应指向 `assets/source/` 下的相对输出路径。
- 生成正式资产后，同步更新 `data/image-assets.json` 和相关验收文档。
