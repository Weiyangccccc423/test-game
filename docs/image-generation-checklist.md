# 《第七日来电》图像生成与替换检查清单

> 本清单用于新增、重生成或替换视觉资产前后检查。  
> 当前 `v1` 资产已生成并通过验收，正式状态以 `data/image-assets.json` 为准。

## 1. 必需文档

开始生成或替换资产前，确认以下文档存在且互相一致：

- `docs/art-direction.md`：美术基准与一致性规范。
- `docs/storyboard.md`：镜头与资产用途。
- `docs/chapter-01-script.md`：序章与第一周目脚本骨架。
- `docs/visual-asset-prompts.md`：具体提示词。
- `docs/asset-manifest.md`：资产 ID、路径、批次和验收标准。
- `docs/setting-collection-v1.md`：当前设定集和正式资产说明。
- `docs/image-generation-review-v1.md`：当前已验收资产记录。
- `docs/characters.md`：角色年龄、功能和状态。
- `docs/evidence-list.md`：物证和线索编号。

## 2. 批次范围

当前三批正式资产：

- `batch-01`：原型必需，14 张。
- `batch-02`：第一周目完整体验，13 张。
- `batch-03`：梦幻与终局，19 张。

正式资产总计 46 张：

- 背景：10 张。
- 事件 CG：8 张。
- 角色立绘：15 张。
- 物证：8 张。
- UI：3 张。
- FX：2 张。

新增或替换资产时：

- 先确认是否已有对应 ID。
- 替换正式资产时保留源图或重生成记录。
- 同步更新 `data/image-assets.json`、`docs/asset-manifest.md` 和验收文档。
- 刷新接触表后再做人工视觉检查。

## 3. 提示词检查

每条提示词必须确认：

- 包含统一美术风格。
- 包含明确场景或角色身份。
- 包含尺寸或比例要求。
- 包含负面提示。
- 没有要求模型生成关键中文文字。
- 没有提前剧透现实抢救室完整画面。
- 没有要求血腥、怪物或惊吓画面。

## 4. 角色一致性检查

角色立绘生成前确认：

- 沈栀：相机肩带、深色风衣/雨衣、冷静职业感。
- 秦雪声：旧深色外套、手部细节、回避眼神。
- 林晚照：旧式浅色衣物、电话杂讯感、非鬼魂。
- 顾怀仁：病态疲惫、老院长、文件/药盒。
- 陆鸣舟：地方警员、克制、非特警。
- 贺云深：体面深色大衣、控制感、非黑帮。
- 许明远：旧照片残影感，温和疲惫，非鬼魂恐怖。

同一角色差分应尽量参考已选中的常态版本。当前角色差分是生成式近似一致，正式生产阶段建议引入参考图流程。

## 5. 场景一致性检查

场景生成前确认：

- 电话亭固定为暗红老式公共电话亭。
- 电话亭白天、雨夜、23:59 轮回和真结局雨停应像同一地点。
- 旧疗养院东楼可识别。
- 旧电话局不画成现代服务器机房。
- 资料室必须有旧电话、档案柜和传递槽暗示。
- 背景保留角色立绘站位。
- 现实破口使用医院白光和双曝光，不做魔法门。

## 6. 文字与证据检查

物证和 UI 图生成前确认：

- 中文文字后期手动添加。
- 随机英文、随机数字或乱码不可出现在关键位置。
- 物证图留出后期文字区域。
- `PROP-001` 后期添加“17 号线路”。
- `PROP-002` 后期添加“苏晚不是她的真名？”。
- `PROP-005` 后期添加“林晚照”和 17 号线路提示。
- `PROP-006` 后期标注 17 号线路。

## 7. 安全与凭据检查

严禁：

- 在 Markdown 中写 API key。
- 在源码中硬编码 API key。
- 把 `.env` 提交到仓库。
- 在生成记录中保存完整密钥。
- 在对话或日志中打印 `.env` 内容。

允许：

- 使用 `.env.example` 记录变量名。
- 使用环境变量读取 `OPENAI_API_KEY`。
- 使用环境变量读取 `OPENAI_BASE_URL`。
- 在 `assets/source/` 记录 request id、模型和提示词。

## 8. 输出验收检查

每张图生成后检查：

- 是否符合目标 ID。
- 是否尺寸正确。
- 是否无水印。
- 是否无乱码。
- 是否没有多余人物或错误物件。
- 是否符合 `docs/art-direction.md`。
- 是否可直接裁切或缩放进入游戏。
- 是否需要手动修图。

角色立绘额外检查：

- 背景是否透明。
- 手部是否畸形。
- 年龄是否符合设定。
- 表情是否克制。
- 与其他角色是否同一美术风格。

FX 额外检查：

- 是否为 RGBA。
- 四角是否透明。
- 是否适合叠加，不包含硬边框。

## 9. 后处理与接触表

生成源图后运行：

```sh
.venv/bin/python scripts/finalize-generated-assets.py
```

仅重建接触表：

```sh
.venv/bin/python scripts/finalize-generated-assets.py --skip-copy --skip-alpha
```

重点查看：

- `assets/tmp/contact_bg_ui_all.jpg`
- `assets/tmp/contact_cg_all.jpg`
- `assets/tmp/contact_characters_all.jpg`
- `assets/tmp/contact_props_fx_all.jpg`

## 10. 自动校验

每次正式资产变更后运行：

```sh
node scripts/validate-image-prep.mjs
.venv/bin/python scripts/validate-generated-assets.py
```

通过后再更新验收记录。

## 11. 生图完成后的下一步

生成或替换完成后继续：

- 后期添加中文文字。
- 更新 `docs/asset-manifest.md` 状态说明。
- 更新 `data/image-assets.json`。
- 更新 `docs/image-generation-review-v1.md` 或新增版本验收记录。
- 建立原型页面或视觉小说引擎资源引用。
- 用截图检查背景、立绘和 UI 是否适配桌面/移动端。
