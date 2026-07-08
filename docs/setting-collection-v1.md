# 《第七日来电》第一版设定集

版本：`v1`

状态：已生成并通过当前自动校验。

生成方式：

- 模型：`openai/gpt-image-2`
- 脚本：`scripts/generate-image-batch.py`
- 正式资产：`assets/images/`
- 源图：`assets/source/batch-01/`、`assets/source/batch-02/`、`assets/source/batch-03/`
- 资产索引：`data/image-assets.json`
- 检查用接触表：`assets/tmp/contact_bg_ui_all.jpg`、`assets/tmp/contact_cg_all.jpg`、`assets/tmp/contact_characters_all.jpg`、`assets/tmp/contact_props_fx_all.jpg`

## 1. 视觉定位

《第七日来电》的第一版视觉方向是现实感较强的悬疑视觉小说：

- 海边旧镇、雨、雾、旧电话线构成基础气氛。
- 电话亭是现实与意识空间的交界物，不做明确魔法门表现。
- 梦幻感来自记忆错位、玻璃反光、电话静电、医院白光和年代残影。
- 画面避免血腥恐怖、怪物化、夸张表情和赛博霓虹。
- 关键证据上的中文、号码和档案内容后续由 UI 或贴图手动添加。

主色方向：

- 雾灰
- 深海蓝绿
- 旧木棕
- 暖黄灯光
- 生锈暗红
- 医院白光

## 2. 世界与地点

### 雾汐镇车站

用途：

- 序章结束。
- 每周目开始。
- 轮回感建立。

资产：

- `assets/images/bg/bg_001_station_morning.png`

画面要点：

- 海边小站、雨后站台、雾气与空站牌。
- 可在站牌区域后期加入“雾汐镇”。

### 电话亭

用途：

- 核心玩法场所。
- 拨号、接通过去、结算和真结局。
- 意识空间与现实病房的映射点。

资产：

- `assets/images/bg/bg_002_phone_booth_day.png`
- `assets/images/bg/bg_003_phone_booth_night_rain.png`
- `assets/images/cg/cg_001_phone_booth_reflection.png`
- `assets/images/cg/cg_008_loop_2359.png`
- `assets/images/cg/cg_010_true_ending_after_rain.png`
- `assets/images/ui/ui_001_phone_dial.png`
- `assets/images/ui/ui_002_call_waveform.png`
- `assets/images/fx/fx_001_glass_white_reflection.png`

画面要点：

- 暗红旧电话亭是全作主视觉锚点。
- 白天版本用于普通探索，雨夜版本用于深夜通话和异常事件。
- 终局版本雨停、清晨、听筒归位，表达“铃声停止”。

### 父亲旧居

用途：

- 主角私人记忆。
- 父亲残页、旧照片与 17 号线路线索。

资产：

- `assets/images/bg/bg_005_father_house_dusk.png`
- `assets/images/cg/cg_003_father_note_scene.png`
- `assets/images/props/prop_001_father_note.png`
- `assets/images/props/prop_002_old_photo.png`

画面要点：

- 灰尘、旧桌、抽屉被翻动的痕迹。
- 氛围是私人记忆和悬疑，不是鬼屋。

### 旧疗养院

用途：

- 林晚照线。
- 顾怀仁线。
- 密室案发地。

资产：

- `assets/images/bg/bg_007_sanatorium_exterior.png`
- `assets/images/bg/bg_009_archive_corridor_night.png`
- `assets/images/bg/bg_010_archive_room.png`
- `assets/images/cg/cg_005_lin_first_call.png`
- `assets/images/cg/cg_007_locked_room_scene.png`

画面要点：

- 外观应像真实废弃设施，东楼可辨认。
- 资料室内部承担密室调查，不直接展示血腥。
- 密室 CG 保留非图形化尸体信息，重点在旧电话、档案和房间结构。

### 旧电话局

用途：

- 秦雪声登场。
- 17 号线路调查。
- 拨向过去仪式的技术来源。

资产：

- `assets/images/bg/bg_008_telephone_exchange.png`
- `assets/images/props/prop_004_old_phone_card.png`
- `assets/images/props/prop_006_line_map.png`

画面要点：

- 褪色招牌、旧线路、陶瓷绝缘子和潮湿巷道。
- 线路图保留结构，具体 `17` 编号后期添加。

### 旅馆与镇公所

用途：

- 旅馆作为第一周目的安全点和电话簿线索点。
- 镇公所用于贺云深登场和拆除公告线。

资产：

- `assets/images/bg/bg_004_inn_reception.png`
- `assets/images/bg/bg_006_town_office_notice.png`

画面要点：

- 旅馆前台有旧电话、登记簿和雨窗。
- 镇公所公告栏留出后期加字空间。

## 3. 角色设定

### 沈栀

定位：

- 外地记者。
- 冷静、敏锐、能独立行动。
- 现实层面等待主角醒来的未来关联者。

资产：

- `assets/images/characters/shenzhi/normal.png`
- `assets/images/characters/shenzhi/investigate.png`
- `assets/images/characters/shenzhi/worried.png`

设定要点：

- 黑色或深色雨衣、相机、笔记本。
- 情绪克制，不做夸张惊恐。
- `worried` 版本经过重生成，用于统一服装和发型。

### 秦雪声

定位：

- 旧电话局退休职员。
- 表面无害，实际掌握关键隐瞒。
- 与 17 号线路和旧案核心真相有关。

资产：

- `assets/images/characters/qin_xuesheng/normal.png`
- `assets/images/characters/qin_xuesheng/tense.png`
- `assets/images/characters/qin_xuesheng/cold.png`
- `assets/images/cg/cg_004_qin_double_age.png`

设定要点：

- 老旧深色外套、回避视线、手部细节重要。
- `cold` 用于伪装卸下后的压迫感。
- 双年龄 CG 表达时间线错位，不做怪物化。

### 林晚照 / 苏晚

定位：

- 十五年前少女。
- 病历假名“苏晚”，真实姓名“林晚照”。
- 电话可以抵达的过去回声。

资产：

- `assets/images/characters/lin_wanzhao/echo.png`
- `assets/images/characters/lin_wanzhao/wary.png`
- `assets/images/characters/lin_wanzhao/relieved.png`
- `assets/images/cg/cg_005_lin_first_call.png`

设定要点：

- 她不是鬼，而是通话中被接住的记忆残影。
- 立绘经过冷色和透明度处理，和电话静电、雨玻璃效果匹配。
- `wary` 用于第一次相信玩家前，`relieved` 用于被听见后的情绪转折。

### 顾怀仁

定位：

- 旧疗养院院长。
- 病态、疲惫、藏秘密。
- 密室案死者，也是旧案关键参与者。

资产：

- `assets/images/characters/gu_huairen/normal.png`
- `assets/images/characters/gu_huairen/tired.png`
- `assets/images/cg/cg_007_locked_room_scene.png`
- `assets/images/props/prop_008_teacup_medicine.png`

设定要点：

- 外表体面但衰弱，内心有强烈负罪感。
- 茶杯与药盒用于支撑死亡时间和健康状态推理。

### 贺云深

定位：

- 镇长之子。
- 体面、强势、强伪嫌疑人。
- 与拆除公告和镇政压力线有关。

资产：

- `assets/images/characters/he_yunshen/normal.png`
- `assets/images/characters/he_yunshen/angry.png`

设定要点：

- 深色正装大衣，保持优雅但带控制感。
- 愤怒差分应是克制怒意，不是黑帮化或夸张反派化。

### 陆鸣舟

定位：

- 年轻警员。
- 理性、克制、重证据。
- 可作为玩家在现实调查线中的制度内支点。

资产：

- `assets/images/characters/lu_mingzhou/normal.png`

设定要点：

- 本地警员制服或深色执勤外套。
- 形象保持现实、清爽、可合作。

### 许明远

定位：

- 主角父亲。
- 旧照片和记忆残响。
- 与 17 号线路和主角意识空间伏笔相关。

资产：

- `assets/images/characters/xu_mingyuan/echo.png`

设定要点：

- 中年、疲惫但温和。
- 立绘做旧照片残影处理，避免幽灵恐怖感。

## 4. 事件 CG

第一版事件 CG：

| ID | 用途 | 资产 |
| --- | --- | --- |
| `CG-001` | 序章雨夜电话亭倒影 | `assets/images/cg/cg_001_phone_booth_reflection.png` |
| `CG-003` | 父亲旧居残页 | `assets/images/cg/cg_003_father_note_scene.png` |
| `CG-004` | 秦雪声双年龄重叠 | `assets/images/cg/cg_004_qin_double_age.png` |
| `CG-005` | 林晚照第一次接通 | `assets/images/cg/cg_005_lin_first_call.png` |
| `CG-007` | 顾怀仁密室现场 | `assets/images/cg/cg_007_locked_room_scene.png` |
| `CG-008` | 23:59 轮回 | `assets/images/cg/cg_008_loop_2359.png` |
| `CG-009` | 现实白光破口 | `assets/images/cg/cg_009_reality_breach.png` |
| `CG-010` | 真结局雨停 | `assets/images/cg/cg_010_true_ending_after_rain.png` |

验收备注：

- `CG-008` 初版出现清晰人物脸，已重生成无人物版本。
- `CG-007` 保留密室案信息，但不表现血腥。
- `CG-009` 使用电话亭街景与医院走廊双曝光，适合现实状态映射。

## 5. 物证

第一版物证资产：

| ID | 用途 | 资产 |
| --- | --- | --- |
| `PROP-001` | 父亲残页，后期添加“17 号线路” | `assets/images/props/prop_001_father_note.png` |
| `PROP-002` | 旧照片，后期添加背面文字 | `assets/images/props/prop_002_old_photo.png` |
| `PROP-003` | 匿名纸条 | `assets/images/props/prop_003_anonymous_note.png` |
| `PROP-004` | 旧电话卡 | `assets/images/props/prop_004_old_phone_card.png` |
| `PROP-005` | 病历夹层纸条 | `assets/images/props/prop_005_medical_note.png` |
| `PROP-006` | 旧线路图 | `assets/images/props/prop_006_line_map.png` |
| `PROP-007` | 资料室钥匙与病历袋 | `assets/images/props/prop_007_key_envelope.png` |
| `PROP-008` | 茶杯与药盒 | `assets/images/props/prop_008_teacup_medicine.png` |

使用备注：

- 所有关键文字建议由游戏 UI 或后期贴图添加。
- 物证图可先作为调查弹窗、证据列表缩略图和推理板素材。

## 6. UI 与 FX

UI 资产：

- `assets/images/ui/ui_001_phone_dial.png`
- `assets/images/ui/ui_002_call_waveform.png`
- `assets/images/ui/ui_003_clue_notebook.png`

FX 资产：

- `assets/images/fx/fx_001_glass_white_reflection.png`
- `assets/images/fx/fx_002_old_town_echo.png`

使用备注：

- `ui_001_phone_dial` 适合叠加拨号按钮。
- `ui_002_call_waveform` 已重生成，波形更明确。
- `ui_003_clue_notebook` 保留空白区，适合叠加线索文字。
- 两个 FX 均为 RGBA 透明叠加图，可用于电话亭玻璃、回忆闪回和现实破口演出。

## 7. 生成与验收记录

生成批次：

- `batch-01`：14 张，原型必需。
- `batch-02`：13 张，第一周目完整体验。
- `batch-03`：19 张，梦幻与终局。

总计：

- 正式 PNG：46 张。
- 背景：10 张。
- 事件 CG：8 张。
- 角色立绘：15 张。
- 物证：8 张。
- UI：3 张。
- FX：2 张。

已修正项：

- `assets/images/cg/cg_008_loop_2359.png`：去除不应出现的清晰人物脸。
- `assets/images/ui/ui_002_call_waveform.png`：重生成，使波形更明确。
- `assets/images/characters/shenzhi/worried.png`：重生成，使沈栀差分一致性更好。

自动校验：

```sh
node scripts/validate-image-prep.mjs
.venv/bin/python scripts/validate-generated-assets.py
```

校验覆盖：

- `data/image-assets.json` 中所有 target 存在。
- 背景、CG、UI、FX 为 `2048x1152`。
- 物证为 `1280x960`。
- 角色为 `1024x1536`。
- 角色和 FX 为 RGBA，且四角透明。
- 所有索引状态均为 `approved`。

## 8. 后续制作建议

短期接入：

- 用 `data/image-assets.json` 作为资源加载索引。
- 对物证和 UI 中的文字统一使用游戏字体叠加。
- 先以 `assets/tmp/contact_*` 接触表做内部视觉评审。

中期优化：

- 如果进入正式制作，应为主要角色建立参考图驱动的差分生成流程。
- 秦雪声、林晚照、顾怀仁可在关键章节补更多半身表情。
- 电话亭白天、雨夜、终局三张已经能支撑核心循环，但可后续补室内近景与听筒特写。

风险备注：

- 当前角色差分是生成式近似一致，不等同于严格同模角色立绘。
- 物证上的关键文字必须后期手动添加，不能依赖生成图中的随机笔迹。
- FX 已具备透明通道，但实际引擎中仍需调混合模式和透明度。
