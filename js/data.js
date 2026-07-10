const GameData = {
  agency: {
    name: "谜境侦探局",
    slogan: "接取委托、扮演角色、进入现场、用证据还原真相。",
    brief: "本 Demo 采用侦探社平台式结构：玩家先进入案件大厅，再选择委托档案、抽取身份、阅读人物背景，随后进入 2D 场景搜证，并在讨论室里根据线索投出最终判断。",
    features: ["案件委托大厅", "角色身份卡", "现场搜证", "NPC 证词", "语音讨论模拟", "推理白板"]
  },

  pages: [
    { id: "login", label: "登录" },
    { id: "script", label: "剧本" },
    { id: "draw", label: "角色" },
    { id: "story", label: "阅读" },
    { id: "map", label: "搜证" },
    { id: "inventory", label: "背包" },
    { id: "vote", label: "投票" }
  ],

  scripts: [
    {
      id: "midnight_villa",
      title: "午夜别墅",
      tag: "推荐 Demo",
      players: "4 人",
      duration: "30 分钟",
      description: "山间别墅停电后，主人沈墨死在书房。玩家需要比对四名访客的个人时间线、案发现场和 NPC 证词。",
      featured: true
    },
    {
      id: "coming_soon_1",
      title: "樱花祭的谎言",
      tag: "未开放",
      players: "5 人",
      duration: "45 分钟",
      description: "校园祭前夜，社团仓库传来一声尖叫。这个剧本用于后续扩展。"
    },
    {
      id: "coming_soon_2",
      title: "列车第七节",
      tag: "未开放",
      players: "6 人",
      duration: "60 分钟",
      description: "暴雪封锁铁轨，嫌疑人只能在七号车厢里。这个剧本用于后续扩展。"
    }
  ],

  victim: {
    id: "shen_mo",
    name: "沈墨",
    role: "悬疑小说家 / 别墅主人",
    background: "沈墨靠早年的系列小说成名，近年因健康问题长期由私人医生陈屿照料。他准备在案发当晚重立遗嘱，取消陈屿对医疗与版权事务的代理权限，并把一部分版权收益捐给公益基金。",
    crimeScene: "死者倒在书房地毯上，右手压着被撕裂的遗嘱封套，胸前有单处刺伤。书桌上的怀表停在 21:32，窗台没有外人进入的痕迹，说明凶手就在别墅内部。"
  },

  characters: [
    {
      id: "lin_xia",
      name: "林夏",
      role: "插画师",
      avatar: "林",
      publicInfo: "受邀为沈墨的新书绘制封面，案发前一直在客厅整理画稿。",
      background: "林夏三年前因沈墨的小说封面走红，但之后被出版社长期压价。她希望沈墨帮她拿回署名权，因此案发当晚带着画稿来到别墅。",
      motive: "她怨恨沈墨没有替自己争取版税，但沈墨的新遗嘱反而准备补偿她一笔版权收益。",
      secret: "你曾在 21:20 离开客厅，去厨房找一枚遗失的胸针。你听到冰箱门被关上，但没有看清是谁。",
      dayTimeline: [
        { time: "20:40", event: "到达别墅，在客厅展示新书封面草稿。" },
        { time: "21:12", event: "听见沈墨和陈屿在走廊低声争执，内容和“代理权限”有关。" },
        { time: "21:20", event: "离开客厅去厨房找胸针，听见冰箱门声和塑料袋摩擦声。" },
        { time: "21:28", event: "停电后碰倒客厅茶几上的杯子，手指被玻璃划伤。" },
        { time: "21:35", event: "跟随众人赶到书房门口。" }
      ]
    },
    {
      id: "chen_yu",
      name: "陈屿",
      role: "私人医生",
      avatar: "陈",
      publicInfo: "沈墨的私人医生，熟悉别墅结构，也知道沈墨近期身体状况。",
      background: "陈屿照顾沈墨五年，凭借医疗授权处理沈墨的药物、病历与部分版权事务。他长期挪用医疗账户资金，害怕新遗嘱让一切暴露。",
      motive: "沈墨准备取消陈屿的代理权限，并要求他第二天交出账目。陈屿如果失去授权，挪用资金和伪造处方都会被查出。",
      secret: "你知道遗嘱修改的内容。停电前，你把一次性手套和医用酒精藏进厨房垃圾桶，并把凶器冲洗后塞回水槽下方。",
      dayTimeline: [
        { time: "20:35", event: "提前到达别墅，给沈墨送来晚间药物。" },
        { time: "21:05", event: "在书房被沈墨质问医疗账户缺口，双方发生争执。" },
        { time: "21:20", event: "借口查看药箱去厨房，藏起手套和酒精。" },
        { time: "21:29", event: "利用停电从走廊进入书房，逼沈墨交出新版遗嘱。" },
        { time: "21:32", event: "争抢中用水果刀刺伤沈墨，怀表被撞落停住。" },
        { time: "21:34", event: "把刀冲洗后藏回厨房水槽下方，回到客厅假装刚听见动静。" }
      ]
    },
    {
      id: "su_mian",
      name: "苏眠",
      role: "钢琴老师",
      avatar: "苏",
      publicInfo: "沈墨女儿的钢琴老师，性格温和，案发时声称在卧室休息。",
      background: "苏眠曾受沈墨资助完成学业，也因此被外界误会与沈家关系暧昧。她案发当晚来取一份推荐信，准备离开这座城市。",
      motive: "她担心沈墨公开旧事影响自己的新工作，但没有杀害沈墨的直接收益。",
      secret: "你在卧室听见书房争吵，认出了陈屿的声音。你害怕被卷入丑闻，所以把短信写好后又删停在草稿里。",
      dayTimeline: [
        { time: "20:55", event: "进入卧室整理钢琴教材，等待沈墨签推荐信。" },
        { time: "21:18", event: "听见走廊有人快速经过，脚步声不像林夏。" },
        { time: "21:30", event: "听见书房里有人压低声音说“账目明天就会公开”。" },
        { time: "21:31", event: "写下短信准备告诉高衡，但因害怕牵连自己没有发出。" },
        { time: "21:35", event: "听见众人呼喊后离开卧室。" }
      ]
    },
    {
      id: "gao_heng",
      name: "高衡",
      role: "律师",
      avatar: "高",
      publicInfo: "负责保管沈墨旧版遗嘱，案发当晚本应宣布新遗嘱。",
      background: "高衡是沈墨多年的法律顾问，旧遗嘱由他保管。新版遗嘱会让他的代理费减少，但也会让他摆脱沈家的长期纠纷。",
      motive: "他有经济损失，也曾和沈墨争执，但他知道新版遗嘱已经完成公证副本，杀人无法改变法律结果。",
      secret: "你发现新版遗嘱会影响自己的收入，所以隐瞒了公证副本的存在。案发后你怕被怀疑，故意没有主动说明。",
      dayTimeline: [
        { time: "20:50", event: "在卧室旁的小厅核对旧遗嘱和备忘录。" },
        { time: "21:08", event: "与沈墨确认新版遗嘱内容，得知公证副本已寄出。" },
        { time: "21:22", event: "回到客厅，告诉众人沈墨还要再等十分钟。" },
        { time: "21:28", event: "停电时在客厅寻找手机手电。" },
        { time: "21:35", event: "第一个推开书房门，看见沈墨倒地。" }
      ]
    }
  ],

  timeline: [
    { time: "20:35", event: "陈屿提前到达别墅，给沈墨送药。", source: "门厅监控" },
    { time: "20:50", event: "高衡核对遗嘱文件，发现新版遗嘱会减少自己的代理收入。", source: "律师备忘录" },
    { time: "21:05", event: "沈墨在书房质问陈屿医疗账户缺口。", source: "书房录音笔残段" },
    { time: "21:12", event: "林夏听见沈墨与陈屿在走廊争执。", source: "林夏证词" },
    { time: "21:20", event: "有人进入厨房，冰箱门声和塑料袋声同时出现。", source: "多人证词" },
    { time: "21:28", event: "别墅停电，客厅玻璃杯被碰碎。", source: "公开信息" },
    { time: "21:32", event: "书房怀表被撞停，沈墨应在此时遇害。", source: "关键物证" },
    { time: "21:35", event: "众人听见重物倒地声后进入书房，发现沈墨已经死亡。", source: "公开信息" }
  ],

  clues: [
    {
      id: "clue_broken_cup",
      title: "破碎的玻璃杯",
      type: "物证",
      location: "客厅茶几",
      time: "21:28",
      description: "杯口残留镇静剂的苦味，杯底有一圈淡粉色口红印。它解释了客厅停电时的混乱，但不是致命证据。",
      relatedCharacter: "su_mian",
      isKeyClue: false
    },
    {
      id: "clue_sofa_sketch",
      title: "被撕下的速写纸",
      type: "人物线索",
      location: "客厅沙发",
      time: "21:18",
      description: "速写纸背面写着“沈墨说遗嘱今晚必须改完”。林夏知道遗嘱变动，但内容对她并不不利。",
      relatedCharacter: "lin_xia",
      isKeyClue: false
    },
    {
      id: "clue_trash_gloves",
      title: "垃圾桶里的手套",
      type: "关键物证",
      location: "厨房垃圾桶",
      time: "21:20",
      description: "一次性手套内侧有医用酒精味，指尖残留微量血迹。手套尺码与陈屿常用医疗手套一致。",
      relatedCharacter: "chen_yu",
      isKeyClue: true
    },
    {
      id: "clue_knife",
      title: "水槽下的水果刀",
      type: "关键物证",
      location: "厨房水槽下方",
      time: "21:34",
      description: "刀柄被水冲过，但缝隙里仍有血迹。刀身尺寸与沈墨胸前伤口吻合。",
      relatedCharacter: "chen_yu",
      isKeyClue: true
    },
    {
      id: "clue_ticket",
      title: "便利店小票",
      type: "时间线证据",
      location: "冰箱门缝",
      time: "21:20",
      description: "小票显示购买时间为 21:20，购买物包含一次性手套和医用酒精。陈屿声称自己那时一直在客厅。",
      relatedCharacter: "chen_yu",
      isKeyClue: true
    },
    {
      id: "clue_recorder",
      title: "录音笔残段",
      type: "关键证词",
      location: "书房地毯边",
      time: "21:05",
      description: "录音里沈墨说：“明天我会把账目交给高衡，你的代理权限到此为止。”另一人的声音被雨声盖住，但能听见医药箱金属扣响。",
      relatedCharacter: "chen_yu",
      isKeyClue: true
    },
    {
      id: "clue_will",
      title: "新版遗嘱碎片",
      type: "关键文件",
      location: "书房书柜",
      time: "21:10",
      description: "碎片显示沈墨准备取消陈屿的长期医疗代理权限，并追查医疗账户支出。",
      relatedCharacter: "chen_yu",
      isKeyClue: true
    },
    {
      id: "clue_watch",
      title: "停在 21:32 的怀表",
      type: "时间线证据",
      location: "死者身旁",
      time: "21:32",
      description: "怀表指针被撞停，说明书房内的冲突早于众人听见倒地声。21:35 的声响更像是凶手伪造的发现时间。",
      relatedCharacter: "chen_yu",
      isKeyClue: true
    },
    {
      id: "clue_body",
      title: "死者伤口方向",
      type: "案发现场",
      location: "书房地毯",
      time: "21:32",
      description: "伤口从右上向左下，符合右手持刀、从正面贴近刺入。沈墨手心有抓握痕，像是在争夺文件时被熟人靠近。",
      relatedCharacter: "chen_yu",
      isKeyClue: true
    },
    {
      id: "clue_unsent_sms",
      title: "未发出的短信",
      type: "NPC 证词",
      location: "与苏眠对话",
      time: "21:30",
      description: "苏眠承认自己听见书房争吵：“我听见医生和沈先生在说账目，我太怕了，所以没把短信发出去。”",
      relatedCharacter: "su_mian",
      isKeyClue: false
    },
    {
      id: "clue_lin_testimony",
      title: "林夏的厨房证词",
      type: "NPC 证词",
      location: "与林夏对话",
      time: "21:20",
      description: "林夏说自己在厨房找胸针时听见冰箱门关闭，还有塑料袋被揉成团的声音。她没有看到人脸，只看见白色袖口。",
      relatedCharacter: "lin_xia",
      isKeyClue: false
    },
    {
      id: "clue_lawyer_note",
      title: "律师备忘录",
      type: "动机线索",
      location: "与高衡对话",
      time: "20:50",
      description: "高衡承认新版遗嘱会让他损失代理费，但他也说新版遗嘱已有公证副本，杀死沈墨不能让旧遗嘱恢复效力。",
      relatedCharacter: "gao_heng",
      isKeyClue: false
    }
  ],

  clueObjects: [
    { id: "table", name: "茶几", x: 165, y: 190, clueId: "clue_broken_cup", room: "客厅", kind: "object" },
    { id: "sofa", name: "沙发", x: 315, y: 135, clueId: "clue_sofa_sketch", room: "客厅", kind: "object" },
    { id: "lin_npc", name: "林夏", x: 360, y: 225, clueId: "clue_lin_testimony", room: "客厅", kind: "npc" },
    { id: "trash", name: "垃圾桶", x: 545, y: 238, clueId: "clue_trash_gloves", room: "厨房", kind: "object" },
    { id: "sink", name: "水槽", x: 645, y: 175, clueId: "clue_knife", room: "厨房", kind: "object" },
    { id: "fridge", name: "冰箱", x: 760, y: 238, clueId: "clue_ticket", room: "厨房", kind: "object" },
    { id: "body", name: "死者沈墨", x: 165, y: 435, clueId: "clue_body", room: "书房", kind: "body" },
    { id: "bookcase", name: "书柜", x: 270, y: 365, clueId: "clue_will", room: "书房", kind: "object" },
    { id: "desk", name: "书桌", x: 365, y: 435, clueId: "clue_watch", room: "书房", kind: "object" },
    { id: "recorder", name: "录音笔", x: 250, y: 465, clueId: "clue_recorder", room: "书房", kind: "object" },
    { id: "su_npc", name: "苏眠", x: 585, y: 420, clueId: "clue_unsent_sms", room: "卧室", kind: "npc" },
    { id: "gao_npc", name: "高衡", x: 740, y: 415, clueId: "clue_lawyer_note", room: "卧室", kind: "npc" }
  ],

  murdererId: "chen_yu",
  requiredClues: ["clue_trash_gloves", "clue_knife", "clue_ticket", "clue_recorder", "clue_will", "clue_watch", "clue_body"],

  discussionPrompts: [
    { speaker: "林夏", text: "我在厨房只听见冰箱门声，没看见人，但那个人袖口是白色的。" },
    { speaker: "苏眠", text: "书房里那句“账目明天就会公开”，我听得很清楚，是沈先生说的。" },
    { speaker: "高衡", text: "新版遗嘱有公证副本，杀死沈墨不能让旧遗嘱恢复，这一点我没有必要撒谎。" },
    { speaker: "系统提示", text: "把 21:20 的厨房线索和 21:32 的书房现场连起来，凶手的行动路线会更清楚。" }
  ],

  evidenceBoard: [
    { title: "动机", text: "沈墨准备取消陈屿代理权限，并追查医疗账户。", clueIds: ["clue_will", "clue_recorder"] },
    { title: "时间", text: "21:32 怀表停止，死亡时间早于 21:35 的公开发现时间。", clueIds: ["clue_watch", "clue_body"] },
    { title: "凶器", text: "厨房水果刀被冲洗后藏回水槽下方，刀身与伤口吻合。", clueIds: ["clue_knife", "clue_body"] },
    { title: "伪装", text: "手套、医用酒精和小票说明陈屿提前准备处理痕迹。", clueIds: ["clue_trash_gloves", "clue_ticket"] },
    { title: "证词", text: "苏眠听见医生与沈墨争执，林夏听见厨房有人处理塑料袋。", clueIds: ["clue_unsent_sms", "clue_lin_testimony"] }
  ],

  endings: {
    perfect: {
      title: "真凶落网",
      subtitle: "完美结局",
      paragraphs: [
        "你锁定了陈屿，并用关键证据补全了完整故事线。20:35，陈屿提前到达别墅给沈墨送药；21:05，沈墨在书房质问他医疗账户缺口，并决定第二天公开账目、取消代理权限。",
        "21:20，陈屿借口去厨房查看药箱，把一次性手套和医用酒精藏进垃圾桶，又把便利店小票夹进冰箱门缝。21:28 停电后，他趁众人混乱进入书房，逼沈墨交出新版遗嘱。",
        "21:32，两人在书桌前争夺文件，沈墨的怀表被撞停。陈屿用厨房水果刀刺伤沈墨，随后撕走遗嘱关键页，把刀冲洗后藏回水槽下方。21:35 的重物声是他回到客厅前故意制造的延迟假象。",
        "录音笔、遗嘱碎片、死者伤口方向、手套血迹和小票时间相互印证。陈屿无法解释为什么自己的医疗用品会出现在厨房垃圾桶，也无法解释沈墨临死前录下的代理权限争执。警方在雨夜封锁山路前将他逮捕。"
      ]
    },
    partial: {
      title: "真相未明",
      subtitle: "投对凶手，但证据不足",
      paragraphs: [
        "你选择了陈屿，这个判断方向是对的，但证据链还不完整。没有足够证据时，陈屿把争执解释成普通医患矛盾，把厨房痕迹说成自己处理药箱时留下的污染。",
        "沈墨的死亡时间、凶器来源、手套血迹和遗嘱动机没有完全拼上，警方只能暂时扣留陈屿问话。第二天清晨，他的律师要求重新鉴定所有物证，案件进入漫长调查。",
        "后续剧情里，陈屿仍会被列为重点嫌疑人，但玩家没有触发完美结局。返回地图继续调查死者、厨房垃圾桶、录音笔和书房文件，可以补全最后的指控。"
      ]
    },
    fail: {
      title: "凶手逃脱",
      subtitle: "失败结局",
      paragraphs: [
        "你投错了凶手，调查焦点被带向另一个人的动机。真正的陈屿趁众人争论时主动提出照看沈墨遗体，并借机取走了残留在医药箱里的账目单。",
        "天亮后，山路恢复通行。陈屿以“配合尸检”为名离开别墅，随后把医疗账户转移到境外，并把沈墨的死亡包装成遗产纠纷中的冲动杀人。",
        "被你投中的人虽然有秘密，却无法构成完整作案链。几周后，警方找到新的资金流证据，但陈屿已经消失。别墅案件成为未结悬案，沈墨最后写下的新遗嘱也只剩下无法复原的碎片。"
      ]
    }
  }
};
