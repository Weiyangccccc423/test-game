# 《第七日来电》视觉资产生成提示词

> 本文档用于后续调用图像模型生成背景、CG、角色立绘和物证图。  
> 不要在本文档中写入 API key、base url 或任何私密凭据。

## 1. 使用目标

本文件把 `docs/storyboard.md` 中的首批视觉资产转成可执行提示词。

优先服务第一版原型：

- 序章
- 第一周目
- 电话亭核心演出
- 主要角色初登场
- 顾怀仁密室案

## 2. 统一美术方向

### 2.1 总体风格

固定风格前缀：

```txt
cinematic visual novel art, grounded mystery thriller, rainy seaside town, subtle surreal atmosphere, detailed environmental storytelling, soft overcast light, realistic anime style, mature tone, restrained color palette, natural perspective, high detail, no exaggerated expression
```

中文描述：

- 现实感强的视觉小说风格。
- 海边旧镇、雨、雾、旧电话线是主要氛围。
- 梦幻感要克制，像记忆错位，不像魔法奇观。
- 不做血腥恐怖，不做轻喜剧。

### 2.2 负面提示词

统一负面提示：

```txt
gore, explicit injury, horror monster, jump scare, comedy face, chibi, overly cute, neon cyberpunk, fantasy magic circle, steampunk machinery, exaggerated gothic castle, low resolution, blurry, distorted hands, bad anatomy, unreadable text, watermark, logo, extra limbs
```

### 2.3 色彩方向

建议主色：

- 雾灰
- 深海蓝绿
- 旧木棕
- 暖黄灯光
- 生锈暗红
- 医院白光作为少量异常色

避免：

- 大面积纯紫渐变。
- 高饱和赛博霓虹。
- 过度血红。
- 过度日系校园明亮色。

### 2.4 尺寸建议

| 资产类型 | 建议比例 | 建议尺寸 |
| --- | --- | --- |
| 背景 BG | 16:9 | 1920x1080 |
| 事件 CG | 16:9 | 1920x1080 |
| 角色立绘 | 透明背景 | 1024x1536 或 1536x2048 |
| 半身立绘 | 透明背景 | 1024x1536 |
| 物证图 | 4:3 或 1:1 | 1024x1024 / 1280x960 |
| UI 背景 | 16:9 | 1920x1080 |

## 3. 背景图提示词

### BG-001：雾汐镇车站

用途：

- 序章结束。
- 第一周目起点。
- 轮回重启画面。

提示词：

```txt
cinematic visual novel background, grounded mystery thriller, small seaside town train station in early morning mist, old station sign reading "雾汐镇" but text area can be blank for later editing, wet platform after rain, distant sea fog, muted colors, quiet atmosphere, subtle sense of unease, realistic anime style, soft overcast light, no people in foreground, 16:9 composition
```

负面提示：

```txt
crowded station, modern city, bright sunny day, fantasy architecture, comedy mood, unreadable large text, watermark
```

备注：

- 站牌文字可以后期手动加，避免模型生成乱码。
- 需要保留画面左或右侧空位放角色立绘。

### BG-002：电话亭白天

用途：

- 周一上午初见电话亭。
- 电话亭普通探索。

提示词：

```txt
cinematic visual novel background, old public telephone booth at the edge of a quiet seaside town street, daytime after rain, wet pavement, faded red or dark green booth, glass panels with dust and water drops, telephone receiver visible and oddly clean, old telephone wires overhead, subtle surreal atmosphere, realistic anime style, restrained colors, no people, 16:9
```

负面提示：

```txt
modern smartphone kiosk, cyberpunk phone booth, fantasy portal, glowing magic symbols, horror blood, crowded street
```

备注：

- 电话亭外观后续要保持一致。
- 玻璃反光区域要清晰，方便后续叠加白光 FX。

### BG-003：电话亭雨夜

用途：

- 周一深夜第一次响铃。
- 周日 23:59 轮回。
- 多数电话事件。

提示词：

```txt
cinematic visual novel background, same old public telephone booth at night in heavy rain, dim warm light inside the booth, empty seaside town street disappearing into rain and fog, wet asphalt reflecting the booth, telephone wires swaying, melancholic suspense mood, subtle surreal atmosphere, realistic anime style, 16:9 composition, no visible characters
```

负面提示：

```txt
monster, ghost figure, bloody scene, neon cyberpunk, fantasy portal, excessive lens flare, crowded street
```

备注：

- 需要和 BG-002 是同一电话亭。
- 可作为电话界面底图。

### BG-004：旅馆前台

用途：

- 周一下午入住。
- 电话簿线索。

提示词：

```txt
cinematic visual novel background, old seaside town inn reception desk, wooden counter, wall-mounted rotary telephone, old guest register, faded wallpaper, small rain-streaked window, quiet afternoon light, grounded mystery thriller mood, realistic anime style, detailed environmental storytelling, 16:9, no people
```

负面提示：

```txt
luxury hotel, modern lobby, bright cheerful colors, fantasy decorations, messy unreadable signs, watermark
```

备注：

- 前台墙上可有旧电话簿或号码牌，但文字后期加。

### BG-005：父亲旧居

用途：

- 周一傍晚调查。
- 父亲线索、旧照片、残页。

提示词：

```txt
cinematic visual novel background, abandoned family house interior at dusk, old wooden desk, covered furniture, dust in blue evening light, drawers partly open as if searched, old framed photo silhouettes, rain outside the window, melancholy mystery atmosphere, realistic anime style, 16:9, no people
```

负面提示：

```txt
haunted mansion, gore, ghost, fantasy magic, overly messy clutter, bright daylight, comedy mood
```

备注：

- 桌面需要能放置残页、旧照片。
- 氛围是私人记忆，不是鬼屋。

### BG-006：镇公所公告栏

用途：

- 贺云深初登场。
- 拆除公告。

提示词：

```txt
cinematic visual novel background, small coastal town government office exterior, public notice board soaked by recent rain, old demolition notice papers pinned under glass, muted civic building, overcast afternoon, quiet but tense mood, realistic anime style, 16:9, empty foreground space for character sprites
```

负面提示：

```txt
large modern city hall, political rally, crowd, bright sunny weather, readable generated text, watermark
```

备注：

- 公告文字后期手动加。
- 右侧留贺云深立绘空间。

### BG-007：旧疗养院外观

用途：

- 顾怀仁线。
- 沈栀调查。
- 周日案发前后。

提示词：

```txt
cinematic visual novel background, abandoned seaside sanatorium exterior, rusted iron gate, old concrete building, east wing partially hidden by dark trees, overcast sky, wet ground, old telephone cables running along the wall, grounded mystery thriller, subtle unease, realistic anime style, 16:9
```

负面提示：

```txt
haunted castle, zombie hospital, gore, supernatural monsters, bright modern hospital, fantasy ruins
```

备注：

- 东楼需要在画面中可识别。
- 不要太恐怖，要像真实废弃设施。

### BG-008：旧电话局外观

用途：

- 秦雪声初登场。
- 17 号线路调查。

提示词：

```txt
cinematic visual novel background, old rural telephone exchange office, faded signboard, weathered wooden door, obsolete telephone wires and ceramic insulators, damp alley in a seaside town, overcast afternoon, subtle suspense mood, realistic anime style, 16:9, no people
```

负面提示：

```txt
futuristic server room, cyberpunk neon, fantasy tower, comedy shopfront, unreadable large text, watermark
```

备注：

- 招牌文字后期手动加。
- 门锁和线路可做局部特写。

### BG-009：资料室走廊

用途：

- 周日案发。
- 密室门外。

提示词：

```txt
cinematic visual novel background, old sanatorium interior corridor at night, archive room door at the end, dim fluorescent light, old broadcast control box on the wall, damp floor, long shadows, realistic anime style, grounded mystery thriller, 16:9, no gore, no people
```

负面提示：

```txt
blood splatter, monster, asylum horror, fantasy dungeon, extreme darkness, unreadable text
```

备注：

- 广播控制箱要可见。
- 资料室门要明显。

### BG-010：资料室内部

用途：

- 密室现场。
- 现场调查。

提示词：

```txt
cinematic visual novel background, old sanatorium archive room at night, wooden desk, metal filing cabinets, old rotary telephone on the desk, scattered documents, small wall pass-through slot partly hidden by shelves, locked window, dim lamp, tense mystery atmosphere, realistic anime style, 16:9, no body, no blood
```

负面提示：

```txt
gore, corpse, blood pool, fantasy library, modern office, bright cheerful lighting, messy unreadable text
```

备注：

- 这张不放尸体，作为普通调查背景。
- 顾怀仁死亡 CG 单独生成。

## 4. 事件 CG 提示词

### CG-001：雨夜电话亭倒影

用途：

- 序章。

提示词：

```txt
cinematic visual novel event CG, night rain, close view of a puddle reflecting an old public telephone booth, blurred silhouette of a person standing nearby, wet pavement, soft warm booth light, distant seaside fog, subtle surreal mystery mood, realistic anime style, dramatic composition, 16:9
```

负面提示：

```txt
horror monster, blood, clear face, fantasy portal, neon cyberpunk, comedy mood
```

### CG-002：第一次接听

用途：

- 序章和周一深夜。

提示词：

```txt
cinematic visual novel event CG, close-up of an old telephone receiver inside a public phone booth, rain streaks on glass, faint white hospital-like light reflected in the glass, dust around but receiver is clean, tense quiet atmosphere, realistic anime style, 16:9
```

负面提示：

```txt
smartphone, modern payphone, gore, ghost face, magic circle, excessive glow, unreadable text
```

### CG-003：父亲旧居残页

用途：

- 周一傍晚线索。

提示词：

```txt
cinematic visual novel clue CG, old wooden desk in an abandoned family house, torn notebook page, old faded photograph, dust patterns showing drawer was searched, rainy dusk blue light from window, grounded mystery mood, realistic anime style, detailed paper textures, 16:9
```

负面提示：

```txt
readable random text, modern laptop, blood, fantasy symbols, bright cheerful colors, watermark
```

备注：

- 残页文字“17 号线路”后期手动加。
- 照片背字后期手动加。

### CG-004：年轻与老年秦雪声重叠

用途：

- 周三深夜电话争吵。

提示词：

```txt
cinematic visual novel event CG, reflection on rain-covered phone booth glass, an elderly former telephone operator's face overlapping with his younger self, old telephone wires and switchboard shadows behind them, subtle time distortion, serious mystery atmosphere, realistic anime style, not horror, 16:9
```

负面提示：

```txt
monster transformation, gore, demonic face, fantasy magic, exaggerated expression, comedy, cyberpunk
```

### CG-005：林晚照第一次接通

用途：

- 周四深夜拨向过去。

提示词：

```txt
cinematic visual novel event CG, teenage girl from fifteen years ago seen through telephone static and rainy glass, old sanatorium east wing in the background, half-transparent memory-like presence, cautious expression, old-fashioned clothes or plain hospital cardigan, melancholic suspense, realistic anime style, 16:9
```

负面提示：

```txt
ghost horror, transparent corpse, gore, magical girl, school comedy, overly cute, bright fantasy glow
```

备注：

- 她应像“通话残影”，不是鬼。

### CG-006：沈栀东楼遇险

用途：

- 周五失败分支。

提示词：

```txt
cinematic visual novel event CG, rainy night outside an abandoned sanatorium east wing, camera flash from an upper window briefly illuminating a woman's silhouette with a camera, dark corridor behind her, tense but non-graphic suspense, realistic anime style, 16:9
```

负面提示：

```txt
visible attacker, gore, blood, monster, extreme horror, action pose, comedy
```

### CG-007：顾怀仁密室现场

用途：

- 第一周目周日深夜。

提示词：

```txt
cinematic visual novel mystery scene CG, old sanatorium archive room at night, desk lamp, scattered documents, old telephone receiver hanging from desk, an elderly man collapsed partly obscured behind the desk, non-graphic, no blood, locked-room mystery atmosphere, realistic anime style, 16:9
```

负面提示：

```txt
gore, blood pool, graphic corpse, horror monster, police tape, modern office, sensational crime scene
```

备注：

- 死者不要正面血腥。
- 重点是旧电话、档案、密室感。

### CG-008：23:59 轮回

用途：

- 第一周目结尾。

提示词：

```txt
cinematic visual novel event CG, inside an old phone booth at 23:59, rain running down glass, telephone dial and receiver in foreground, warm booth light mixed with cold white hospital-like reflection, subtle heart monitor line reflection, intense quiet suspense, realistic anime style, 16:9
```

负面提示：

```txt
magic portal, fantasy clock, gore, ghost, neon cyberpunk, unreadable digital text, watermark
```

备注：

- 时间 `23:59` 可后期用 UI 字体加。

### CG-009：现实白光破口

用途：

- 第六周目现实破口。

提示词：

```txt
cinematic visual novel event CG, old rainy phone booth street partially overlapping with a sterile hospital corridor, subtle double exposure, white surgical light reflected on wet pavement, telephone wires blending with medical monitor cables, surreal but grounded, realistic anime style, 16:9
```

负面提示：

```txt
full operating room, graphic surgery, fantasy portal, monsters, excessive glow, sci-fi cyberpunk
```

### CG-010：真结局雨停

用途：

- 真结局结尾。

提示词：

```txt
cinematic visual novel ending CG, old public telephone booth in a seaside town after the rain has stopped, early morning light, wet street reflecting soft sky, telephone receiver resting quietly, no ringing, calm bittersweet atmosphere, realistic anime style, restrained colors, 16:9
```

负面提示：

```txt
bright cheerful postcard, fantasy magic, crowd, confetti, horror, dark storm
```

## 5. 角色立绘提示词

### 5.1 角色立绘统一要求

固定前缀：

```txt
visual novel character sprite, realistic anime style, grounded suspense mystery tone, clean silhouette, subtle facial expression, natural body proportion, soft overcast lighting, transparent background, full body or knees-up composition
```

固定负面：

```txt
chibi, super deformed, exaggerated comedy face, fantasy armor, school idol costume, cyberpunk outfit, extra limbs, bad hands, watermark, logo, background scenery
```

备注：

- 先生成常态，再以常态为参考做差分。
- 角色服装应适合海边小镇雨季。
- 所有立绘光源方向尽量统一：柔和阴天侧光。

### 5.2 沈栀

角色定位：

- 外地记者。
- 冷静、敏锐、能独立行动。
- 代表现实中等待主角醒来的未来。

常态提示词：

```txt
visual novel character sprite, realistic anime style, young adult female investigative journalist in her late twenties, calm sharp eyes, short or shoulder-length dark hair, practical raincoat or trench coat, camera strap, small notebook, grounded mystery thriller tone, subtle confidence, transparent background, full body
```

调查表情：

```txt
same character, focused investigative expression, holding a camera and notebook, slightly leaning forward, alert but controlled, transparent background
```

担忧表情：

```txt
same character, quiet worried expression, raincoat slightly wet, one hand holding documents close, restrained emotion, transparent background
```

负面补充：

```txt
teen school uniform, idol pose, exaggerated smile, cute mascot style, glamorous fashion model
```

### 5.3 秦雪声

角色定位：

- 旧电话局退休职员。
- 表面无害，实际压迫。
- 手部细节重要。

常态提示词：

```txt
visual novel character sprite, realistic anime style, elderly Chinese man, retired telephone exchange worker, thin build, weathered face, gray hair, old dark coat, slightly hunched posture, hands partly hidden, evasive eyes, grounded mystery thriller, transparent background, full body
```

紧张表情：

```txt
same elderly man, tense expression after hearing a forbidden clue, fingers trembling slightly, forced cough, eyes avoiding contact, transparent background
```

压迫表情：

```txt
same elderly man, quiet cold expression, no longer pretending to be confused, one hand visible with small scratches, subtle menace, grounded realistic style, transparent background
```

负面补充：

```txt
evil villain costume, glowing eyes, monster, fantasy wizard, exaggerated grin, horror gore
```

### 5.4 陆鸣舟

角色定位：

- 年轻警员。
- 理性、克制、重证据。

常态提示词：

```txt
visual novel character sprite, realistic anime style, young male town police officer in his late twenties, neat short black hair, practical local police uniform or dark duty jacket, calm serious expression, restrained posture, grounded realism, transparent background, full body
```

严肃表情：

```txt
same character, serious investigative expression, holding a small notebook or case file, ready to act but controlled, transparent background
```

负面补充：

```txt
action hero pose, tactical SWAT armor, comedy policeman, sunglasses, exaggerated muscles
```

### 5.5 贺云深

角色定位：

- 镇长之子。
- 体面、强势、强伪嫌疑人。

常态提示词：

```txt
visual novel character sprite, realistic anime style, well-dressed man in his early thirties, son of a town mayor, refined but cold demeanor, dark formal coat, neat hair, controlled smile, subtle arrogance, grounded mystery thriller, transparent background, full body
```

愤怒表情：

```txt
same character, restrained anger, jaw tense, eyes sharp, one hand adjusting coat or holding documents, still elegant but threatening, transparent background
```

负面补充：

```txt
mafia boss costume, fantasy noble outfit, exaggerated villain grin, flashy luxury fashion
```

### 5.6 顾怀仁

角色定位：

- 旧疗养院院长。
- 病态、疲惫、藏秘密。

常态提示词：

```txt
visual novel character sprite, realistic anime style, elderly sanatorium director, tired face, thin frame, formal but old-fashioned clothes, cardigan or doctor's coat under dark overcoat, controlled but nervous expression, grounded suspense tone, transparent background, full body
```

疲惫表情：

```txt
same elderly director, exhausted and sickly expression, one hand near chest or holding medicine, guilt and fear in his eyes, transparent background
```

惊慌表情：

```txt
same character, startled fearful expression, looking toward an unseen phone or door, documents clutched in hand, transparent background
```

负面补充：

```txt
mad scientist, horror doctor, blood, monstrous face, villain costume
```

### 5.7 林晚照 / 苏晚

角色定位：

- 十五年前少女。
- 病历假名“苏晚”，真实姓名“林晚照”。
- 悲剧羁绊，不是鬼。

残影立绘：

```txt
visual novel character sprite, realistic anime style, teenage girl from fifteen years ago, quiet cautious expression, simple old-fashioned cardigan or plain patient-like coat, slightly translucent telephone static effect, melancholic but not ghostly, soft rain-reflected light, transparent background, half body
```

警惕表情：

```txt
same teenage girl, wary expression, holding an old telephone receiver close, afraid but determined, subtle static and rain glass effect, transparent background
```

释然表情：

```txt
same teenage girl, gentle relieved expression, still melancholic, as if finally heard through a phone call, subtle fading static, transparent background
```

负面补充：

```txt
ghost horror, dead body, blood, magical girl outfit, school idol style, overly cute smile, glowing spirit
```

### 5.8 许明远

角色定位：

- 主角父亲。
- 旧照片和记忆残响。

残影提示词：

```txt
visual novel character sprite, realistic anime style, middle-aged Chinese man from fifteen years ago, gentle but tired eyes, plain coat, old photograph texture, partially faded memory-like presence, serious and protective mood, transparent background, half body
```

负面补充：

```txt
heroic action pose, fantasy warrior, ghost horror, glowing spirit, exaggerated tragedy
```

## 6. 物证图提示词

### PROP-001：父亲残页

用途：

- `EV-D-001`
- 关键词 `17 号线路`

提示词：

```txt
clue item illustration, torn notebook page on old wooden desk, yellowed paper, pencil marks and blank area for later text, dust, rainy dusk light, realistic anime visual novel style, close-up, 4:3
```

备注：

- “17 号线路”后期手动写入。

### PROP-002：旧照片

用途：

- `EV-D-004`

提示词：

```txt
clue item illustration, old faded photograph lying on a dusty desk, back side partly visible with blank space for handwritten note, worn edges, blue-gray dusk light, melancholic mystery atmosphere, realistic anime style, close-up, 4:3
```

备注：

- “苏晚不是她的真名？”后期手动写入。

### PROP-003：匿名纸条

用途：

- `EV-D-006`

提示词：

```txt
clue item illustration, anonymous note on old telephone exchange memo paper, rain stains, faint embossed corner mark, blank area for later readable text, tense mystery mood, realistic anime style, close-up, 4:3
```

备注：

- 纸条正文后期手动加。
- 角落压印可画成模糊旧电话局标记。

### PROP-004：旧电话卡

用途：

- 拨向过去仪式。

提示词：

```txt
clue item illustration, old plastic telephone card from fifteen years ago, worn surface, faded design, small scratches, lying beside medical record paper, rainy soft light, realistic anime style, close-up, 1:1
```

负面提示：

```txt
modern credit card, readable random numbers, bright colorful design, sci-fi card
```

### PROP-005：病历夹层纸条

用途：

- 林晚照留下证据。

提示词：

```txt
clue item illustration, old medical record folder opened to reveal a hidden folded note in the inner layer, yellowed paper, aged hospital stamp area blank for later editing, quiet tragic mystery mood, realistic anime style, close-up, 4:3
```

备注：

- 真名和 17 号线路提示后期手动加。

### PROP-006：旧线路图

用途：

- 17 号线路、现实资料位置。

提示词：

```txt
clue item illustration, old telephone exchange line map on yellowed engineering paper, many thin lines and numbered nodes but no readable text, one route circled in red pencil, worn fold marks, realistic anime style, close-up, 4:3
```

负面提示：

```txt
modern circuit board, fantasy map, readable random text, cyberpunk interface
```

备注：

- 具体 `17` 编号后期手动标注。

### PROP-007：资料室钥匙与病历袋

用途：

- 密室钥匙回置。

提示词：

```txt
clue item illustration, old brass key partly inside a worn medical record envelope, dust pattern disturbed, dim archive room light, mystery investigation close-up, realistic anime style, 4:3
```

### PROP-008：顾怀仁茶杯与药盒

用途：

- 支撑早于 21 点死亡。

提示词：

```txt
clue item illustration, porcelain teacup on archive room desk beside an old medicine box, subtle residue in tea, scattered documents, dim lamp light, grounded mystery tone, realistic anime style, close-up, 4:3
```

负面提示：

```txt
blood, poison skull symbol, obvious murder label, fantasy potion
```

## 7. UI 与特效资产提示词

### UI-001：电话拨盘界面背景

提示词：

```txt
visual novel UI background, close-up of old rotary phone dial inside a public telephone booth, dark rain-streaked glass, warm dim light, space for interactive number buttons, grounded mystery style, no readable text, 16:9
```

### UI-002：电话波形界面

提示词：

```txt
minimal visual novel phone call interface, dark translucent background, subtle analog audio waveform, faint heart monitor rhythm mixed with phone static, old telephone texture, restrained mystery UI, no text, 16:9
```

### UI-003：线索笔记界面背景

提示词：

```txt
visual novel clue notebook UI background, open investigation notebook on wooden desk, pinned small photos, blank paper areas for later text, muted rainy light, clean readable layout, grounded mystery tone, 16:9
```

### FX-001：玻璃白光反射

提示词：

```txt
transparent overlay effect, soft white hospital-like light reflection on rain-covered glass, subtle and realistic, no text, no characters
```

### FX-002：旧年代街景残影

提示词：

```txt
transparent overlay effect, faint old seaside town street from fifteen years ago, telephone poles and old shop silhouettes, memory-like double exposure, subtle, no text
```

## 8. 生成批次建议

### 8.1 第一批：原型必需

建议先生成：

- `BG-001` 雾汐镇车站
- `BG-002` 电话亭白天
- `BG-003` 电话亭雨夜
- `BG-005` 父亲旧居
- `BG-007` 旧疗养院外观
- `BG-008` 旧电话局外观
- `BG-009` 资料室走廊
- 沈栀常态
- 秦雪声常态
- 林晚照残影
- `CG-008` 23:59 轮回

### 8.2 第二批：第一周目完整体验

继续生成：

- `BG-004` 旅馆前台
- `BG-006` 镇公所公告栏
- `BG-010` 资料室内部
- 顾怀仁常态 / 疲惫
- 贺云深常态 / 愤怒
- 陆鸣舟常态
- `CG-003` 父亲旧居残页
- `CG-007` 顾怀仁密室现场

### 8.3 第三批：梦幻与终局

继续生成：

- `CG-004` 秦雪声双年龄重叠
- `CG-005` 林晚照第一次接通
- `CG-009` 现实白光破口
- `CG-010` 真结局雨停
- 沈栀担忧
- 秦雪声压迫
- 林晚照释然
- 许明远残影

## 9. 文件命名建议

建议资产命名：

```txt
assets/images/bg/bg_001_station_morning.png
assets/images/bg/bg_002_phone_booth_day.png
assets/images/bg/bg_003_phone_booth_night_rain.png

assets/images/cg/cg_001_phone_booth_reflection.png
assets/images/cg/cg_008_loop_2359.png

assets/images/characters/shenzhi/normal.png
assets/images/characters/shenzhi/investigate.png
assets/images/characters/shenzhi/worried.png

assets/images/props/prop_001_father_note.png
```

## 10. 后续接入建议

生图前的配套文档已补齐：

- `docs/art-direction.md`：固定角色年龄、服装、发型、色彩、电话亭造型。
- `docs/chapter-01-script.md`：确认第一批图能覆盖序章和第一周目核心体验。
- `docs/asset-manifest.md`：固定生成批次、目标路径和验收标准。
- `docs/image-generation-checklist.md`：作为正式调用模型前的检查清单。

如果后续要实际调用图像 API：

- API key 放环境变量，例如 `OPENAI_API_KEY`。
- base url 放环境变量，例如 `OPENAI_BASE_URL`。
- 不要写入 Markdown、源码或 git 提交。
