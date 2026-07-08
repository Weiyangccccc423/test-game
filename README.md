# 《第七日来电》仓库索引

《第七日来电》是一个围绕电话亭、轮回记忆和本格推理展开的 Web 文字冒险 / 悬疑视觉小说项目。

## 当前状态

已完成第一版叙事与视觉资产准备：

- 剧情主线、七日时间线、电话亭规则、案件真相、证据链和结局设计已成文。
- 序章与第一周目脚本、分镜、美术方向和图像提示词已成文。
- 三批视觉资产已生成、后处理并通过校验。
- `assets/images/` 下正式 PNG 共 46 张。
- 第一版设定集见 `docs/setting-collection-v1.md`。

## 目录索引

| 路径 | 说明 |
| --- | --- |
| `AGENTS.md` | 自动化协作者工作规则 |
| `docs/` | 设计、剧情、美术、分镜和验收文档 |
| `assets/` | 正式图像资产、源图和接触表 |
| `data/` | 机器可读资源清单 |
| `scripts/` | 生成、后处理和校验脚本 |
| `tmp/imagegen/` | 图像生成 JSONL 批次任务 |
| `.env.example` | 图像 API 环境变量模板 |

## 主要文档

| 文档 | 用途 |
| --- | --- |
| `docs/README.md` | 设计文档总索引 |
| `docs/setting-collection-v1.md` | 第一版设定集和资产使用说明 |
| `docs/story-outline.md` | 世界观、主线、梦幻层和感情线 |
| `docs/seven-day-timeline.md` | 七日事件与可干预节点 |
| `docs/phone-rules.md` | 电话亭机制、号码和轮回规则 |
| `docs/case-truth.md` | 核心案件真相与密室手法 |
| `docs/evidence-list.md` | 线索、物证、证词和推理结论 |
| `docs/chapter-01-script.md` | 序章与第一周目脚本 |
| `docs/art-direction.md` | 美术一致性规范 |
| `docs/visual-asset-prompts.md` | 图像生成提示词 |
| `docs/image-generation-review-v1.md` | 第一版视觉资产验收记录 |

## 资产入口

| 路径 | 内容 |
| --- | --- |
| `assets/images/` | 游戏正式引用资产 |
| `assets/source/` | 生成源图 |
| `assets/tmp/` | 接触表和检查图 |
| `data/image-assets.json` | 资产 manifest |

第一版正式资产数量：

- 背景：10 张
- 事件 CG：8 张
- 角色立绘：15 张
- 物证：8 张
- UI：3 张
- FX：2 张

## 常用命令

校验准备文档与 manifest：

```sh
node scripts/validate-image-prep.mjs
```

校验正式图像资产：

```sh
.venv/bin/python scripts/validate-generated-assets.py
```

重新生成接触表：

```sh
.venv/bin/python scripts/finalize-generated-assets.py --skip-copy --skip-alpha
```

## 凭据规则

`.env` 只允许本地使用，不能提交，不能复制到文档或日志。示例变量见 `.env.example`。
