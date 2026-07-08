# 《第七日来电》视觉资产 Manifest

> 本文档是视觉资产总表。  
> 它回答：有哪些图、按什么批次组织、保存到哪里、引用哪个提示词、如何验收。  
> 当前机器可读状态以 `data/image-assets.json` 为准。

## 1. 状态说明

| 状态 | 说明 |
| --- | --- |
| `planned` | 已规划，尚未生成 |
| `generated` | 已生成原图，尚未人工筛选 |
| `selected` | 已选中可用版本 |
| `edited` | 已完成必要裁切、去字、修正或透明处理 |
| `approved` | 已通过验收，可进入游戏原型 |
| `rejected` | 不可用，需要重生成 |

当前 `v1` 资产已生成并通过验收，`data/image-assets.json` 中三批资产状态均为 `approved`。

## 2. 目录规范

保存路径：

```txt
assets/images/bg/
assets/images/cg/
assets/images/characters/
assets/images/props/
assets/images/ui/
assets/images/fx/
assets/source/
```

说明：

- `assets/images/*` 保存游戏可用图。
- `assets/source/` 保存生成原图、备选版本和提示词输出记录。
- 中文文字、号码、档案内容优先后期手动添加，不依赖模型生成。

## 3. 第一批：原型必需

第一批目标是验证整体风格，支撑序章和第一周目核心体验。

| ID | 类型 | 名称 | 目标路径 | 提示词来源 | 验收重点 |
| --- | --- | --- | --- | --- | --- |
| `BG-001` | BG | 雾汐镇车站 | `assets/images/bg/bg_001_station_morning.png` | `docs/visual-asset-prompts.md#bg-001雾汐镇车站` | 海边小站、雾、可作为轮回起点 |
| `BG-002` | BG | 电话亭白天 | `assets/images/bg/bg_002_phone_booth_day.png` | `docs/visual-asset-prompts.md#bg-002电话亭白天` | 暗红电话亭、听筒干净、玻璃可反光 |
| `BG-003` | BG | 电话亭雨夜 | `assets/images/bg/bg_003_phone_booth_night_rain.png` | `docs/visual-asset-prompts.md#bg-003电话亭雨夜` | 与白天同一电话亭、暖光、雨夜 |
| `BG-005` | BG | 父亲旧居 | `assets/images/bg/bg_005_father_house_dusk.png` | `docs/visual-asset-prompts.md#bg-005父亲旧居` | 蒙尘、翻乱抽屉、私人记忆感 |
| `BG-007` | BG | 旧疗养院外观 | `assets/images/bg/bg_007_sanatorium_exterior.png` | `docs/visual-asset-prompts.md#bg-007旧疗养院外观` | 东楼可辨认、真实废弃建筑 |
| `BG-008` | BG | 旧电话局外观 | `assets/images/bg/bg_008_telephone_exchange.png` | `docs/visual-asset-prompts.md#bg-008旧电话局外观` | 褪色招牌、旧线路、门锁 |
| `BG-009` | BG | 资料室走廊 | `assets/images/bg/bg_009_archive_corridor_night.png` | `docs/visual-asset-prompts.md#bg-009资料室走廊` | 门、广播控制箱、夜间可读 |
| `CHAR-SZ-001` | Character | 沈栀常态 | `assets/images/characters/shenzhi/normal.png` | `docs/visual-asset-prompts.md#52-沈栀` | 记者、相机肩带、冷静 |
| `CHAR-QX-001` | Character | 秦雪声常态 | `assets/images/characters/qin_xuesheng/normal.png` | `docs/visual-asset-prompts.md#53-秦雪声` | 无害老人、旧外套、手部可见 |
| `CHAR-LWZ-001` | Character | 林晚照残影 | `assets/images/characters/lin_wanzhao/echo.png` | `docs/visual-asset-prompts.md#57-林晚照--苏晚` | 半透明通话感，不恐怖 |
| `CG-001` | CG | 雨夜电话亭倒影 | `assets/images/cg/cg_001_phone_booth_reflection.png` | `docs/visual-asset-prompts.md#cg-001雨夜电话亭倒影` | 序章氛围、主角影子模糊 |
| `CG-008` | CG | 23:59 轮回 | `assets/images/cg/cg_008_loop_2359.png` | `docs/visual-asset-prompts.md#cg-0082359-轮回` | 电话亭内、雨、冷白反光 |
| `PROP-001` | Prop | 父亲残页 | `assets/images/props/prop_001_father_note.png` | `docs/visual-asset-prompts.md#prop-001父亲残页` | 留出后期写“17 号线路”的空白 |
| `PROP-002` | Prop | 旧照片 | `assets/images/props/prop_002_old_photo.png` | `docs/visual-asset-prompts.md#prop-002旧照片` | 留出后期写背面文字的空白 |

## 4. 第二批：第一周目完整体验

| ID | 类型 | 名称 | 目标路径 | 提示词来源 | 验收重点 |
| --- | --- | --- | --- | --- | --- |
| `BG-004` | BG | 旅馆前台 | `assets/images/bg/bg_004_inn_reception.png` | `docs/visual-asset-prompts.md#bg-004旅馆前台` | 旧电话簿、旧电话、安全点 |
| `BG-006` | BG | 镇公所公告栏 | `assets/images/bg/bg_006_town_office_notice.png` | `docs/visual-asset-prompts.md#bg-006镇公所公告栏` | 公告栏空白可后期加字 |
| `BG-010` | BG | 资料室内部 | `assets/images/bg/bg_010_archive_room.png` | `docs/visual-asset-prompts.md#bg-010资料室内部` | 档案柜、旧电话、传递槽暗示 |
| `CHAR-GHR-001` | Character | 顾怀仁常态 | `assets/images/characters/gu_huairen/normal.png` | `docs/visual-asset-prompts.md#56-顾怀仁` | 老院长、疲惫、藏秘密 |
| `CHAR-GHR-002` | Character | 顾怀仁疲惫 | `assets/images/characters/gu_huairen/tired.png` | `docs/visual-asset-prompts.md#56-顾怀仁` | 病态、心虚、有药盒感 |
| `CHAR-HYS-001` | Character | 贺云深常态 | `assets/images/characters/he_yunshen/normal.png` | `docs/visual-asset-prompts.md#55-贺云深` | 体面、控制感、深色大衣 |
| `CHAR-HYS-002` | Character | 贺云深愤怒 | `assets/images/characters/he_yunshen/angry.png` | `docs/visual-asset-prompts.md#55-贺云深` | 克制怒意，不黑帮化 |
| `CHAR-LMZ-001` | Character | 陆鸣舟常态 | `assets/images/characters/lu_mingzhou/normal.png` | `docs/visual-asset-prompts.md#54-陆鸣舟` | 年轻警员、克制现实感 |
| `CG-003` | CG | 父亲旧居残页 | `assets/images/cg/cg_003_father_note_scene.png` | `docs/visual-asset-prompts.md#cg-003父亲旧居残页` | 残页、旧照片、灰尘断层 |
| `CG-007` | CG | 顾怀仁密室现场 | `assets/images/cg/cg_007_locked_room_scene.png` | `docs/visual-asset-prompts.md#cg-007顾怀仁密室现场` | 非血腥，旧电话和密室感 |
| `UI-001` | UI | 电话拨盘界面 | `assets/images/ui/ui_001_phone_dial.png` | `docs/visual-asset-prompts.md#ui-001电话拨盘界面背景` | 可叠加按钮，无乱码 |
| `UI-002` | UI | 电话波形界面 | `assets/images/ui/ui_002_call_waveform.png` | `docs/visual-asset-prompts.md#ui-002电话波形界面` | 可显示通话状态 |
| `UI-003` | UI | 线索笔记界面 | `assets/images/ui/ui_003_clue_notebook.png` | `docs/visual-asset-prompts.md#ui-003线索笔记界面背景` | 留空白区，易读 |

## 5. 第三批：梦幻与终局

| ID | 类型 | 名称 | 目标路径 | 提示词来源 | 验收重点 |
| --- | --- | --- | --- | --- | --- |
| `CG-004` | CG | 秦雪声双年龄重叠 | `assets/images/cg/cg_004_qin_double_age.png` | `docs/visual-asset-prompts.md#cg-004年轻与老年秦雪声重叠` | 记忆错位，不怪物化 |
| `CG-005` | CG | 林晚照第一次接通 | `assets/images/cg/cg_005_lin_first_call.png` | `docs/visual-asset-prompts.md#cg-005林晚照第一次接通` | 通话残影，不鬼魂化 |
| `CG-009` | CG | 现实白光破口 | `assets/images/cg/cg_009_reality_breach.png` | `docs/visual-asset-prompts.md#cg-009现实白光破口` | 电话亭与医院走廊双曝光 |
| `CG-010` | CG | 真结局雨停 | `assets/images/cg/cg_010_true_ending_after_rain.png` | `docs/visual-asset-prompts.md#cg-010真结局雨停` | 安静、释然、无铃声 |
| `CHAR-SZ-002` | Character | 沈栀调查 | `assets/images/characters/shenzhi/investigate.png` | `docs/visual-asset-prompts.md#52-沈栀` | 专注、相机与笔记 |
| `CHAR-SZ-003` | Character | 沈栀担忧 | `assets/images/characters/shenzhi/worried.png` | `docs/visual-asset-prompts.md#52-沈栀` | 克制担忧 |
| `CHAR-QX-002` | Character | 秦雪声紧张 | `assets/images/characters/qin_xuesheng/tense.png` | `docs/visual-asset-prompts.md#53-秦雪声` | 手抖、回避 |
| `CHAR-QX-003` | Character | 秦雪声压迫 | `assets/images/characters/qin_xuesheng/cold.png` | `docs/visual-asset-prompts.md#53-秦雪声` | 不再伪装，冷静 |
| `CHAR-LWZ-002` | Character | 林晚照警惕 | `assets/images/characters/lin_wanzhao/wary.png` | `docs/visual-asset-prompts.md#57-林晚照--苏晚` | 害怕但清醒 |
| `CHAR-LWZ-003` | Character | 林晚照释然 | `assets/images/characters/lin_wanzhao/relieved.png` | `docs/visual-asset-prompts.md#57-林晚照--苏晚` | 被听见后的安静 |
| `CHAR-XMY-001` | Character | 许明远残影 | `assets/images/characters/xu_mingyuan/echo.png` | `docs/visual-asset-prompts.md#58-许明远` | 旧照片质感 |
| `PROP-003` | Prop | 匿名纸条 | `assets/images/props/prop_003_anonymous_note.png` | `docs/visual-asset-prompts.md#prop-003匿名纸条` | 便签纸压印，正文空白 |
| `PROP-004` | Prop | 旧电话卡 | `assets/images/props/prop_004_old_phone_card.png` | `docs/visual-asset-prompts.md#prop-004旧电话卡` | 旧物，避免随机号码 |
| `PROP-005` | Prop | 病历夹层纸条 | `assets/images/props/prop_005_medical_note.png` | `docs/visual-asset-prompts.md#prop-005病历夹层纸条` | 留出真名和线路文字 |
| `PROP-006` | Prop | 旧线路图 | `assets/images/props/prop_006_line_map.png` | `docs/visual-asset-prompts.md#prop-006旧线路图` | 无随机可读字，后期标 17 |
| `PROP-007` | Prop | 钥匙与病历袋 | `assets/images/props/prop_007_key_envelope.png` | `docs/visual-asset-prompts.md#prop-007资料室钥匙与病历袋` | 支撑钥匙回置 |
| `PROP-008` | Prop | 茶杯与药盒 | `assets/images/props/prop_008_teacup_medicine.png` | `docs/visual-asset-prompts.md#prop-008顾怀仁茶杯与药盒` | 不画明显毒药符号 |
| `FX-001` | FX | 玻璃白光反射 | `assets/images/fx/fx_001_glass_white_reflection.png` | `docs/visual-asset-prompts.md#fx-001玻璃白光反射` | 透明叠加 |
| `FX-002` | FX | 旧年代街景残影 | `assets/images/fx/fx_002_old_town_echo.png` | `docs/visual-asset-prompts.md#fx-002旧年代街景残影` | 透明叠加 |

## 6. 生成记录模板

每次实际生成后，建议在 `assets/source/` 旁边记录：

```txt
asset_id:
date:
model:
prompt_source:
prompt_final:
negative_prompt:
size:
seed_or_request_id:
selected_file:
status:
notes:
```

## 7. 验收顺序

每批生成或重生成后按以下顺序验收：

1. 技术可用性：尺寸、清晰度、透明背景、无水印。
2. 设定一致性：是否符合 `docs/art-direction.md`。
3. 剧情可用性：是否符合 `docs/storyboard.md` 场景用途。
4. 证据准确性：物证是否符合 `docs/evidence-list.md`。
5. 后期成本：是否需要大量修图或重绘。

任一核心项失败，状态标为 `rejected`，不进入原型。通过后同步更新 `data/image-assets.json`、相关验收记录和目录索引。
