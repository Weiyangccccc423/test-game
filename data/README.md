# 数据目录索引

本目录保存机器可读配置。

| 文件 | 用途 |
| --- | --- |
| `image-assets.json` | 三批正式视觉资产 manifest |

## `image-assets.json`

字段含义：

- `project`：项目名。
- `status`：当前资产整体状态。
- `artDirection`：美术方向文档路径。
- `promptDoc`：提示词文档路径。
- `manifestDoc`：资产 manifest 文档路径。
- `checklist`：生图检查清单路径。
- `batches`：按批次组织的正式资产。

每个资产包含：

- `id`
- `type`
- `name`
- `target`
- `promptSection`
- `status`

正式资产校验命令：

```sh
.venv/bin/python scripts/validate-generated-assets.py
```
