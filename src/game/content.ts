import type { EvidenceDefinition, GameNode } from "./types";

const bg = {
  station: "assets/images/bg/bg_001_station_morning.png",
  phoneDay: "assets/images/bg/bg_002_phone_booth_day.png",
  phoneNight: "assets/images/bg/bg_003_phone_booth_night_rain.png",
  inn: "assets/images/bg/bg_004_inn_reception.png",
  fatherHouse: "assets/images/bg/bg_005_father_house_dusk.png",
  townOffice: "assets/images/bg/bg_006_town_office_notice.png"
};

const cg = {
  reflection: "assets/images/cg/cg_001_phone_booth_reflection.png",
  loop: "assets/images/cg/cg_008_loop_2359.png"
};

const character = {
  shenzhi: "assets/images/characters/shenzhi/normal.png",
  shenzhiWorried: "assets/images/characters/shenzhi/worried.png"
};

const prop = {
  fatherNote: "assets/images/props/prop_001_father_note.png",
  oldPhoto: "assets/images/props/prop_002_old_photo.png"
};

const ui = {
  phoneDial: "assets/images/ui/ui_001_phone_dial.png",
  waveform: "assets/images/ui/ui_002_call_waveform.png",
  notebook: "assets/images/ui/ui_003_clue_notebook.png"
};

const fx = {
  whiteReflection: "assets/images/fx/fx_001_glass_white_reflection.png"
};

export const evidenceDefinitions: EvidenceDefinition[] = [
  {
    id: "EV-P-001",
    name: "电话亭听筒没有灰尘",
    type: "physical",
    description: "废弃电话亭的玻璃蒙尘，听筒却像刚被人拿起过。"
  },
  {
    id: "EV-P-002",
    name: "电话亭玻璃白光",
    type: "physical",
    description: "电话亭玻璃里一闪而过的冷白灯影，不像街灯。"
  },
  {
    id: "EV-P-003",
    name: "父亲旧居被翻动",
    type: "physical",
    description: "抽屉灰尘断开，说明有人比你更早回到旧居寻找资料。"
  },
  {
    id: "EV-D-001",
    name: "父亲残页：17 号线路",
    type: "document",
    description: "父亲旧笔记的残页上，只剩下“17 号线路”这个词。"
  },
  {
    id: "EV-D-002",
    name: "旧疗养院拆除公告",
    type: "document",
    description: "镇公所公告显示旧疗养院将在下周一拆除。"
  },
  {
    id: "EV-D-003",
    name: "旅馆旧电话簿",
    type: "document",
    description: "旅馆电话簿仍保留旧电话局号码，号码格式与现在不同。"
  },
  {
    id: "EV-D-004",
    name: "旧照片背面留言",
    type: "document",
    description: "旧照片背面留有一句疑问：苏晚不是她的真名？"
  },
  {
    id: "EV-C-001",
    name: "电话亭电流声像心电声",
    type: "call",
    description: "深夜电话中规律的电流声，节奏不像普通忙音。"
  },
  {
    id: "EV-M-001",
    name: "忙音与心电声重合",
    type: "memory",
    description: "那段忙音让你想起白光里听见的机械节奏。"
  },
  {
    id: "KW-001",
    name: "17 号线路",
    type: "keyword",
    description: "可用于追问旧电话局、秦雪声和旧案转接记录。"
  },
  {
    id: "KW-003",
    name: "苏晚不是病历上的名字",
    type: "keyword",
    description: "可用于打开苏晚真实身份线。"
  }
];

export const gameNodes: Record<string, GameNode> = {
  "CH00-001": {
    id: "CH00-001",
    kind: "dialogue",
    title: "黑屏心电",
    text: ["有一通电话，一直没有被接起。"],
    next: "CH00-002",
    setPhase: "Prologue"
  },
  "CH00-002": {
    id: "CH00-002",
    kind: "dialogue",
    title: "白光碎片",
    overlays: [fx.whiteReflection],
    speaker: "陌生声音",
    text: ["听得到吗？", "血压……", "你想回答，却先听见了雨。"],
    next: "CH00-003"
  },
  "CH00-003": {
    id: "CH00-003",
    kind: "cg",
    title: "雨夜倒影",
    cg: cg.reflection,
    text: ["水洼里倒着一座电话亭。", "你看不清自己，只看见听筒在轻轻晃。"],
    next: "CH00-004"
  },
  "CH00-004": {
    id: "CH00-004",
    kind: "phone",
    title: "接听",
    background: ui.waveform,
    phone: { mode: "incoming", status: "来电中" },
    text: ["电话铃响了三声。第三声里混进了尖细的心电声。"],
    choices: [
      {
        label: "接听",
        next: "CH00-005",
        icon: "phone"
      }
    ]
  },
  "CH00-005": {
    id: "CH00-005",
    kind: "dialogue",
    title: "快闪",
    background: ui.waveform,
    text: ["十七号……", "不要让他碰电话……", "然后，世界向后倒去。"],
    next: "CH01-MON-AM-001"
  },
  "CH01-MON-AM-001": {
    id: "CH01-MON-AM-001",
    kind: "dialogue",
    title: "车站",
    background: bg.station,
    text: ["周一，上午。", "雾汐镇站牌上的油漆，比记忆里剥落得更多。", "海雾从轨道尽头涌来，像有人把远处擦掉了。"],
    next: "CH01-MON-AM-002",
    setPhase: "Mon-AM",
    resetActions: 3
  },
  "CH01-MON-AM-002": {
    id: "CH01-MON-AM-002",
    kind: "dialogue",
    title: "沈栀初登场",
    background: bg.station,
    characters: [
      {
        id: "shenzhi",
        name: "沈栀",
        sprite: character.shenzhi,
        placement: "right",
        active: true
      }
    ],
    speaker: "沈栀",
    text: ["许听澜？", "我是沈栀。我们通过邮件联系过。", "你说，你父亲的案子和旧疗养院有关。"],
    next: "CH01-MON-AM-003"
  },
  "CH01-MON-AM-003": {
    id: "CH01-MON-AM-003",
    kind: "dialogue",
    title: "拆除通知",
    background: bg.station,
    characters: [
      {
        id: "shenzhi",
        name: "沈栀",
        sprite: character.shenzhi,
        placement: "right",
        active: true
      }
    ],
    speaker: "沈栀",
    text: ["旧疗养院下周一拆除。", "如果你父亲真的留下过什么，我们只剩七天。", "七天。这个数字让你莫名不安。"],
    grants: { evidence: ["EV-D-002"] },
    next: "CH01-MON-AM-004"
  },
  "CH01-MON-AM-004": {
    id: "CH01-MON-AM-004",
    kind: "choice",
    title: "远处电话亭",
    background: bg.phoneDay,
    text: ["离开车站时，你看见街口有一座旧电话亭。", "它立在海风里，像一件早该被搬走却始终没有搬走的东西。"],
    choices: [
      {
        label: "查看电话亭",
        next: "CH01-MON-AM-005",
        icon: "search"
      },
      {
        label: "先和沈栀离开",
        next: "CH01-MON-DAY-HUB",
        icon: "arrow"
      }
    ]
  },
  "CH01-MON-AM-005": {
    id: "CH01-MON-AM-005",
    kind: "dialogue",
    title: "听筒无尘",
    background: bg.phoneDay,
    text: ["电话亭的玻璃蒙着灰，门轴也锈住了。", "可听筒是干净的。", "像刚被人拿起过。"],
    grants: { evidence: ["EV-P-001"] },
    next: "CH01-MON-AM-006"
  },
  "CH01-MON-AM-006": {
    id: "CH01-MON-AM-006",
    kind: "phone",
    title: "无号码拨盘",
    background: ui.phoneDial,
    phone: { mode: "static", status: "细小电流声" },
    text: ["你拿起听筒。", "里面没有拨号音，只有很轻、很规律的电流声。"],
    next: "CH01-MON-AM-007"
  },
  "CH01-MON-AM-007": {
    id: "CH01-MON-AM-007",
    kind: "dialogue",
    title: "白光反射",
    background: bg.phoneDay,
    overlays: [fx.whiteReflection],
    text: ["玻璃反光里有一道白光闪过。", "你回头看，街上没有车，也没有能照出那种光的灯。"],
    grants: { evidence: ["EV-P-002"] },
    next: "CH01-MON-DAY-HUB"
  },
  "CH01-MON-DAY-HUB": {
    id: "CH01-MON-DAY-HUB",
    kind: "hub",
    title: "周一行动",
    background: bg.inn,
    text: ["下午的雨停了一会儿。", "你还有一些时间，可以决定先去哪里。"],
    setPhase: "Mon-Day",
    choices: [
      {
        label: "调查旅馆前台",
        description: "查看旧电话簿。",
        next: "CH01-MON-PM-INN",
        icon: "notebook",
        costAction: true,
        disabledWhenNoActions: true
      },
      {
        label: "前往镇公所",
        description: "确认拆除公告。",
        next: "CH01-MON-PM-OFFICE",
        icon: "map",
        costAction: true,
        disabledWhenNoActions: true
      },
      {
        label: "回父亲旧居",
        description: "寻找父亲留下的资料。",
        next: "CH01-MON-EV-FATHER-HOUSE",
        icon: "search",
        costAction: true,
        disabledWhenNoActions: true
      },
      {
        label: "去电话亭",
        description: "尝试拨打已知号码。",
        next: "CH01-MON-PHONE-BOOTH",
        icon: "phone",
        costAction: true,
        disabledWhenNoActions: true
      },
      {
        label: "结束白天行动",
        next: "CH01-MON-NIGHT-001",
        icon: "arrow"
      }
    ]
  },
  "CH01-MON-PM-INN": {
    id: "CH01-MON-PM-INN",
    kind: "dialogue",
    title: "旅馆旧电话簿",
    background: bg.inn,
    text: ["旅馆前台的电话簿比柜台还旧。", "泛黄的页脚里，旧电话局号码仍然被保留下来。", "号码旁边有一行已经褪色的手写标记：017。"],
    grants: { evidence: ["EV-D-003"], keywords: ["KW-001"] },
    next: "CH01-MON-DAY-HUB"
  },
  "CH01-MON-PM-OFFICE": {
    id: "CH01-MON-PM-OFFICE",
    kind: "dialogue",
    title: "镇公所公告栏",
    background: bg.townOffice,
    text: ["拆除公告被雨水泡得发皱。", "旧疗养院的名字在纸面上晕开，像一个快要被抹掉的伤口。", "下周一。所有档案都会在那之前被清走。"],
    grants: { evidence: ["EV-D-002"] },
    next: "CH01-MON-DAY-HUB"
  },
  "CH01-MON-EV-FATHER-HOUSE": {
    id: "CH01-MON-EV-FATHER-HOUSE",
    kind: "dialogue",
    title: "父亲旧居",
    background: bg.fatherHouse,
    text: ["父亲旧居的门锁已经生锈，但屋里不像十五年没人进来过。", "抽屉里的灰尘被人翻断了。", "有人比你先回来过。"],
    grants: { evidence: ["EV-P-003"] },
    next: "CH01-MON-EV-NOTE"
  },
  "CH01-MON-EV-NOTE": {
    id: "CH01-MON-EV-NOTE",
    kind: "cg",
    title: "父亲残页",
    cg: prop.fatherNote,
    text: ["纸页边缘被撕得很齐，只剩下一行你能辨认的字。", "17 号线路。"],
    grants: { evidence: ["EV-D-001"], keywords: ["KW-001"] },
    next: "CH01-MON-EV-PHOTO"
  },
  "CH01-MON-EV-PHOTO": {
    id: "CH01-MON-EV-PHOTO",
    kind: "cg",
    title: "旧照片",
    cg: prop.oldPhoto,
    text: ["照片背面有一块留白。", "父亲的字迹停在半句疑问上：苏晚不是她的真名？"],
    grants: { evidence: ["EV-D-004"], keywords: ["KW-003"] },
    next: "CH01-MON-DAY-HUB"
  },
  "CH01-MON-PHONE-BOOTH": {
    id: "CH01-MON-PHONE-BOOTH",
    kind: "phone",
    title: "电话亭",
    background: ui.phoneDial,
    phone: { mode: "dial", number: "017", status: "无法接通" },
    text: ["你照着电话簿拨了旧电话局号码。", "拨盘回弹得很慢。", "听筒里传来的不是忙音，而像有人在很远处插拔线路。"],
    choices: [
      {
        label: "记录这个声音",
        next: "CH01-MON-DAY-HUB",
        icon: "notebook"
      }
    ]
  },
  "CH01-MON-NIGHT-001": {
    id: "CH01-MON-NIGHT-001",
    kind: "dialogue",
    title: "半夜铃声",
    background: bg.inn,
    text: ["深夜，雨重新落下。", "你在半梦半醒间听见铃声。", "镇上没有别的电话在响。"],
    next: "CH01-MON-NIGHT-002",
    setPhase: "Mon-Night"
  },
  "CH01-MON-NIGHT-002": {
    id: "CH01-MON-NIGHT-002",
    kind: "dialogue",
    title: "雨夜电话亭",
    background: bg.phoneNight,
    text: ["电话亭在雨里亮着。", "那点暖黄灯光像整个镇子唯一醒着的东西。"],
    next: "CH01-MON-NIGHT-003"
  },
  "CH01-MON-NIGHT-003": {
    id: "CH01-MON-NIGHT-003",
    kind: "phone",
    title: "第一次异常来电",
    background: ui.waveform,
    phone: { mode: "incoming", status: "来电中" },
    text: ["听筒在你手里冰冷。", "电话那端没有人说话，只有规律的电流声。"],
    choices: [
      {
        label: "继续听",
        next: "CH01-MON-NIGHT-004",
        icon: "phone",
        grants: { evidence: ["EV-C-001", "EV-M-001"] }
      }
    ]
  },
  "CH01-MON-NIGHT-004": {
    id: "CH01-MON-NIGHT-004",
    kind: "dialogue",
    title: "现实白光",
    background: bg.phoneNight,
    overlays: [fx.whiteReflection],
    text: ["玻璃里闪过一片冷白。", "你听见有人在很远的地方喊你的名字，却分不清那声音来自电话，还是来自雨里。"],
    next: "CH01-MON-END"
  },
  "CH01-MON-END": {
    id: "CH01-MON-END",
    kind: "ending",
    title: "第一次铃声",
    cg: cg.loop,
    text: ["23:59。", "电话亭里的拨盘静静停住。", "你还不知道这不是结束，只是第一圈回声。"],
    setPhase: "Loop-Notice",
    choices: [
      {
        label: "回到序章（保留记忆）",
        next: "CH00-001",
        icon: "arrow"
      }
    ]
  }
};

export const initialNodeId = "CH00-001";
