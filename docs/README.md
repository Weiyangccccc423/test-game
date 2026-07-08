# 《第七日来电》设计文档索引

本目录保存剧情、玩法、美术、分镜、生图和验收文档。

当前状态：`v1` 设定集与 46 张正式视觉资产已生成并通过校验。

## 推荐阅读路径

### 快速了解项目

1. `story-outline.md`
2. `phone-rules.md`
3. `setting-collection-v1.md`

### 接剧情与脚本

1. `story-outline.md`
2. `seven-day-timeline.md`
3. `case-truth.md`
4. `evidence-list.md`
5. `characters.md`
6. `endings.md`
7. `chapter-01-script.md`

### 接视觉与 UI

1. `art-direction.md`
2. `storyboard.md`
3. `setting-collection-v1.md`
4. `asset-manifest.md`
5. `visual-asset-prompts.md`
6. `image-generation-review-v1.md`

### 继续生图或替换资产

1. `art-direction.md`
2. `visual-asset-prompts.md`
3. `asset-manifest.md`
4. `image-generation-checklist.md`
5. `image-generation-review-v1.md`
6. `../scripts/README.md`

## 剧情与玩法文档

| 文档 | 用途 |
| --- | --- |
| `story-outline.md` | 总体世界观、主线、梦幻层和感情线 |
| `seven-day-timeline.md` | 七日事件、角色行动、可干预节点 |
| `phone-rules.md` | 电话类型、号码、接通规则、最终三通电话 |
| `case-truth.md` | 真凶、密室手法、旧案、现实遇袭 |
| `evidence-list.md` | 线索、物证、证词、关键词、推理结论编号 |
| `characters.md` | 角色目标、秘密、信任规则、电话行为 |
| `endings.md` | 结局触发、终局推理题、错误反馈 |

## 剧本与分镜文档

| 文档 | 用途 |
| --- | --- |
| `storyboard.md` | 序章、第一周目和关键 CG 分镜 |
| `chapter-01-script.md` | 序章与第一周目可转节点脚本 |

## 美术与资产文档

| 文档 | 用途 |
| --- | --- |
| `art-direction.md` | 美术设定、色彩、电话亭造型、角色外观和验收标准 |
| `visual-asset-prompts.md` | 背景、CG、角色、物证、UI 和 FX 提示词 |
| `asset-manifest.md` | 资产 ID、目标路径、生成批次和验收重点 |
| `image-generation-checklist.md` | 生图前、生成中、生成后的检查清单 |
| `setting-collection-v1.md` | 第一版设定集、正式资产路径和使用说明 |
| `image-generation-review.md` | 第一批生图验收记录 |
| `image-generation-review-v1.md` | 三批资产整合后的第一版验收记录 |

## 机器可读入口

| 文件 | 用途 |
| --- | --- |
| `../data/image-assets.json` | 三批正式资产 manifest |
| `../scripts/validate-image-prep.mjs` | 校验文档和 manifest 准备状态 |
| `../scripts/validate-generated-assets.py` | 校验正式图像文件、尺寸、透明通道和状态 |

## 校验命令

```sh
node scripts/validate-image-prep.mjs
.venv/bin/python scripts/validate-generated-assets.py
```

## 文档维护规则

- 新增设定时，优先更新对应主题文档，再更新本索引。
- 新增正式资产时，同步更新 `../data/image-assets.json` 和 `asset-manifest.md`。
- 图像提示词的私密参数、API key 和 base URL 不得写入文档。
- 物证和 UI 的关键文字以后期叠加为准，文档中只记录内容要求。
