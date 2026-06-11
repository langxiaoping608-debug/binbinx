const categories = ["全部", "航班", "入境", "交通", "景点", "美食", "休息", "购物"];

const abbreviationMap = [
  ["PETRONAS Twin Towers", "双子塔，马来西亚国家石油公司双塔"],
  ["Observation Deck", "观景台"],
  ["KLIA Ekspres", "吉隆坡机场快线"],
  ["KL Sentral", "吉隆坡中央车站"],
  ["Kelana Jaya Line", "格拉那再也线"],
  ["KLIA Transit", "吉隆坡机场中转线"],
  ["Tun Razak Exchange", "敦拉萨国际贸易中心站"],
  ["Pasar Seni", "中央艺术坊站"],
  ["Masjid Jamek", "占美清真寺站"],
  ["Dang Wangi", "丹绒旺宜站"],
  ["Bukit Nanas", "咖啡山站"],
  ["Bukit Bintang", "武吉免登"],
  ["Batu Caves", "黑风洞"],
  ["Central Market", "中央艺术坊"],
  ["Merdeka Square", "独立广场"],
  ["Putrajaya", "布城"],
  ["KL Tower", "吉隆坡塔"],
  ["Skybridge", "空中桥"],
  ["Sky Deck", "露天观景台"],
  ["Pavilion", "柏威年购物中心"],
  ["Aquaria", "吉隆坡城中城水族馆"],
  ["Avenue K", "KLCC旁购物中心"],
  ["Lake Symphony", "KLCC公园音乐喷泉"],
  ["Madam Kwan", "马来西亚本地餐厅品牌"],
  ["Suria KLCC", "双子塔阳光广场"],
  ["Jalan Alor", "阿罗街美食夜市"],
  ["Changkat", "章卡酒吧街"],
  ["Lot 10", "乐天十号购物中心"],
  ["Bijan", "马来菜餐厅"],
  ["Nobu", "高空日料餐厅"],
  ["Putra Mosque", "粉红清真寺"],
  ["Cyberjaya", "赛城"],
  ["Tamarind Springs", "森林庭院餐厅"],
  ["Jonker Street", "鸡场街"],
  ["Malacca Dutch Square", "马六甲荷兰红屋广场"],
  ["Melaka Sentral", "马六甲中央车站"],
  ["The Exchange", "TRX购物中心"],
  ["Kuala Lumpur", "吉隆坡"],
  ["KTM Komuter", "马来亚铁路通勤线"],
  ["Komuter", "通勤铁路"],
  ["KLCC", "吉隆坡城中城"],
  ["KLIA", "吉隆坡国际机场"],
  ["Grab", "网约车平台"],
  ["MRT", "大众捷运"],
  ["LRT", "轻轨"],
  ["KTM", "马来亚铁路通勤线"],
  ["Monorail", "单轨列车"],
  ["TBS", "南湖镇综合交通总站"],
  ["TRX", "敦拉萨国际贸易中心"],
  ["SPA", "水疗"],
  ["eSIM", "电子电话卡"],
  ["RM", "马来西亚林吉特"],
  ["UTC", "协调世界时"],
  ["T1", "1号航站楼"],
  ["T2", "2号航站楼"],
  ["KL", "吉隆坡"]
];

const attractionImages = {
  klcc: "assets/klcc.png",
  batu: "assets/batu-caves.png",
  tower: "assets/kl-tower.png",
  putrajaya: "assets/putrajaya.png",
  malacca: "assets/malacca.png",
  market: "assets/central-market.png"
};

const spotlights = {
  "0815": [
    ["航班准备", "夜航启程", "把证件、行李和机上睡眠节奏安排好。", "assets/kl-hero.png"]
  ],
  "0816": [
    ["城市初见", "KLCC 公园", "抵达首日用低强度城市地标打开吉隆坡。", attractionImages.klcc],
    ["预约重点", "PETRONAS Twin Towers", "官方参观需按时段，建议提前 15 分钟到入口。", attractionImages.klcc],
    ["室内降温", "Aquaria KLCC", "夜航后适合安排在商圈内的室内景点。", attractionImages.klcc]
  ],
  "0817": [
    ["清晨远郊", "Batu Caves 黑风洞", "上午趁凉完成台阶和主洞参观。", attractionImages.batu],
    ["老城线", "独立广场", "殖民建筑、河流和历史街区连成一条步行线。", attractionImages.market],
    ["市集美食", "Central Market / 茨厂街", "午后转室内和街区购物，降低日晒强度。", attractionImages.market]
  ],
  "0818": [
    ["湖景建筑", "Putrajaya 布城", "清晨看粉红清真寺、桥梁和行政区湖景。", attractionImages.putrajaya],
    ["天际线", "KL Tower", "傍晚登塔，覆盖日景、蓝调和夜景。", attractionImages.tower],
    ["晚餐体验", "高空或庭院餐厅", "把今日收尾做成旅行中段的仪式感。", attractionImages.tower]
  ],
  "0819": [
    ["世界遗产", "Malacca 马六甲", "红屋、圣保罗山、河畔和鸡场街串联。", attractionImages.malacca],
    ["手信采购", "Jonker Street", "把伴手礼采购放在返程前一天更从容。", attractionImages.malacca],
    ["告别夜景", "KLCC 夜景补拍", "天气好时回市区补一组经典夜景。", attractionImages.klcc]
  ],
  "0820": [
    ["返程低风险", "TRX / Pavilion", "上午只做近距离商场补买，不安排远郊。", attractionImages.market],
    ["机场动线", "KLIA", "13:15 左右离开市区，给值机、退税和安检留足时间。", "assets/kl-hero.png"]
  ]
};

const transportPlans = {
  "0815": [
    ["杭州市区 → 萧山机场", "推荐网约车/地铁，20:30 前到航站楼。", "按国际夜航节奏预留 3 小时以上；若住处离地铁远，优先网约车。"],
    ["机场内动线", "值机 → 托运 → 出境 → 安检 → 登机口。", "证件、登机牌和酒店订单截图集中放，避免夜间反复翻包。"]
  ],
  "0816": [
    ["KLIA → 酒店", "推荐 Grab/接机 55-75 分钟，适合夜航后少换乘。", "备选：KLIA Ekspres 到 KL Sentral 约 28 分钟，再 Grab/LRT 到 KLCC 或武吉免登。"],
    ["酒店 → KLCC", "住 KLCC 可步行；住武吉免登建议 Grab 10-20 分钟。", "午后如遇雨，优先走商场连廊和室内通道。"],
    ["KLCC 内移动", "KLCC 公园、Aquaria、双子塔、Suria KLCC 步行串联。", "全部在同一区域，避免首日反复叫车。"]
  ],
  "0817": [
    ["酒店 → Batu Caves", "推荐 Grab/包车 30-45 分钟，早上 08:00 前出发。", "备选：KTM Komuter 到 Batu Caves 站，但换乘和等车时间更不可控。"],
    ["Batu Caves → 独立广场", "推荐 Grab 35-50 分钟，直接落点 Merdeka Square。", "若堵车，压缩咖啡休息，不压午餐和午休。"],
    ["老城步行线", "独立广场 → 生命之河 → Central Market → 茨厂街。", "这一段建议步行，距离短且街区体验更完整。"]
  ],
  "0818": [
    ["酒店 → Putrajaya", "推荐包车/Grab 45-60 分钟，适合湖区多点停靠。", "公共交通需 KLIA Transit 到 Putrajaya & Cyberjaya 后再转车，时间更长。"],
    ["Putrajaya → 市区", "午前返回，预留 60 分钟到 KLCC 或酒店。", "若想拍更多桥梁，建议用包车，不建议临时多次叫车。"],
    ["酒店 → KL Tower", "提前 45 分钟出发，塔下山路可能排车。", "天气差时先确认 Sky Deck 是否开放，再决定是否登塔。"]
  ],
  "0819": [
    ["吉隆坡 → 马六甲", "推荐包车 2-2.5 小时，08:00 出发。", "巴士更省钱但站点换乘占时，不适合 15 分钟精细行程。"],
    ["马六甲城内", "红屋、圣保罗山、鸡场街、河畔以步行为主。", "车停在核心区外围，城内步行更快。"],
    ["马六甲 → 吉隆坡", "15:00 返程，17:15 左右回酒店。", "返程如堵车，取消夜景补拍，保留告别晚餐。"]
  ],
  "0820": [
    ["酒店 → 商场", "只选 10-15 分钟内可达的 TRX、Pavilion 或酒店附近商场。", "返程日不安排黑风洞、布城、马六甲等远线。"],
    ["市区 → KLIA", "推荐 13:15 送机/Grab 出发，预留 75 分钟车程。", "备选：KLIA Ekspres 从 KL Sentral 到 KLIA T1 约 28 分钟，但需先从酒店到 KL Sentral。"],
    ["KLIA 机场内", "14:45 值机托运，15:45 前后完成出境安检。", "若有退税或行李超重，机场内时间不能压缩。"]
  ]
};

const metroPlans = {
  "0815": [
    ["杭州段", "本日不涉及吉隆坡地铁。杭州到机场可按当地地铁/网约车执行。", "重点是 20:30 前到萧山机场，不建议为了省换乘时间压线。"]
  ],
  "0816": [
    ["机场 → 市区", "备选：KLIA Ekspres 到 KL Sentral，再换 LRT Kelana Jaya Line 到 KLCC。", "夜航后带行李更推荐 Grab/接机；机场快线适合担心路面拥堵时使用。"],
    ["KLCC 商圈内", "KLCC 站可直达 Suria KLCC 和双子塔区域，Aquaria KLCC 可从 KLCC 步行穿过商场/连廊。", "当天景点集中，地铁只作为进出 KLCC 的补充，不必频繁乘坐。"],
    ["武吉免登 ↔ KLCC", "可用 MRT 到 Bukit Bintang，再步行/短途接驳；也可用 LRT 到 KLCC 后步行。", "雨天优先选择商场连廊和 Grab，减少暴晒与淋雨。"]
  ],
  "0817": [
    ["酒店 → Batu Caves", "公共交通备选：先到 KL Sentral，再搭 KTM Komuter 到 Batu Caves 站。", "KTM 班次等待不如市区地铁稳定；若要按 15 分钟精细行程，仍推荐 Grab/包车。"],
    ["老城线", "Masjid Jamek 站适合连接独立广场、生命之河；Pasar Seni 站适合去 Central Market 和茨厂街。", "独立广场、Central Market、茨厂街之间距离短，出站后步行最顺。"],
    ["武吉免登夜游", "Bukit Bintang 站适合到 Pavilion、Lot 10、阿罗街一带。", "夜间返酒店若同行较多或购物较重，建议 Grab。"]
  ],
  "0818": [
    ["布城方向", "公共交通备选：KL Sentral 搭 KLIA Transit 到 Putrajaya & Cyberjaya，再转 Grab 到粉红清真寺。", "布城景点分散，轨道只能解决长距离段，湖区内仍需车。"],
    ["KL Tower", "可搭 LRT 到 Dang Wangi 或 Monorail 到 Bukit Nanas，再步行/短驳到 KL Tower。", "KL Tower 上山路段费脚且可能闷热，傍晚建议直接 Grab 到入口。"],
    ["TRX / Pavilion", "TRX 可用 MRT 到 Tun Razak Exchange；Pavilion 可到 Bukit Bintang。", "下午自由购物时，MRT 很适合避开路面拥堵。"]
  ],
  "0819": [
    ["马六甲日", "马六甲不在吉隆坡地铁网络内。", "推荐包车或长途巴士；若搭巴士，通常从 TBS 出发到 Melaka Sentral，再 Grab 进古城。"],
    ["市区替代方案", "若不去马六甲，可用 MRT 到 TRX，LRT 到 KLCC，或到 Pasar Seni 走老城线。", "轻松日可以地铁为主，远线日不建议。"]
  ],
  "0820": [
    ["酒店 → 商场", "若去 TRX，搭 MRT 到 Tun Razak Exchange；若去 Pavilion，搭 MRT/Monorail 到 Bukit Bintang。", "返程日只选离酒店近、站点明确的商场。"],
    ["市区 → KLIA", "轨道备选：先到 KL Sentral，再搭 KLIA Ekspres 到 KLIA T1/T2。", "带大件行李时换乘不如送机轻松；若路面严重拥堵，再考虑机场快线。"],
    ["机场提醒", "KLIA T1/T2 要确认航站楼，机场快线下车后仍需预留值机、退税和安检时间。", "17:30 起飞，建议 14:30 前到机场。"]
  ]
};

const routeMaps = {
  "0815": {
    summary: "出发日以杭州机场动线为主，地图显示从杭州核心区前往萧山国际机场。",
    center: [30.245, 120.32],
    zoom: 10,
    stops: [
      ["杭州市区", "建议 20:00 左右从住处出发，避开夜航压线。", 30.2741, 120.1551],
      ["杭州萧山国际机场", "20:30 前抵达国际出发层。", 30.2360, 120.4324]
    ]
  },
  "0816": {
    summary: "清晨从吉隆坡国际机场进入市区，全天主要集中在 KLCC 商圈。",
    center: [3.06, 101.705],
    zoom: 10,
    stops: [
      ["KLIA", "入境、取行李、换小额现金。", 2.7456, 101.7072],
      ["酒店区域：KLCC / 武吉免登", "寄存行李、早餐、午休。", 3.1530, 101.7130],
      ["Aquaria KLCC", "室内降温景点，适合夜航后参观。", 3.1538, 101.7137],
      ["PETRONAS Twin Towers", "下午预约参观，傍晚拍夜景。", 3.1579, 101.7116]
    ]
  },
  "0817": {
    summary: "上午北上黑风洞，随后回到老城历史区，晚间落在武吉免登和阿罗街。",
    center: [3.17, 101.695],
    zoom: 11,
    stops: [
      ["酒店区域", "07:45 左右上车出发。", 3.1530, 101.7130],
      ["Batu Caves", "上午趁凉完成台阶和主洞参观。", 3.2379, 101.6840],
      ["Merdeka Square", "老城建筑与城市历史线。", 3.1490, 101.6937],
      ["Central Market", "午餐、手作和室内降温。", 3.1459, 101.6955],
      ["Jalan Alor", "晚餐与夜市美食。", 3.1467, 101.7089]
    ]
  },
  "0818": {
    summary: "上午南下布城看湖景建筑，下午回市区，傍晚前往 KL Tower。",
    center: [3.02, 101.71],
    zoom: 10,
    stops: [
      ["酒店区域", "08:15 出发，建议包车或 Grab。", 3.1530, 101.7130],
      ["Putrajaya 粉红清真寺", "湖景、桥梁与行政区建筑。", 2.9356, 101.6914],
      ["酒店 / KLCC 午休", "回市区午餐与休整。", 3.1530, 101.7130],
      ["KL Tower", "傍晚观景，避开闭馆前压线。", 3.1528, 101.7037]
    ]
  },
  "0819": {
    summary: "马六甲为长途一日线，建议包车往返；城内核心景点以步行为主。",
    center: [2.55, 102.0],
    zoom: 8,
    stops: [
      ["吉隆坡酒店", "08:00 包车出发。", 3.1530, 101.7130],
      ["Malacca Dutch Square", "红屋、基督堂、圣保罗山。", 2.1944, 102.2491],
      ["Jonker Street", "午餐、伴手礼和河畔步行。", 2.1965, 102.2460],
      ["吉隆坡酒店", "15:00 返程，傍晚回市区。", 3.1530, 101.7130]
    ]
  },
  "0820": {
    summary: "返程日只做市区近距离商场补买，午后准时前往 KLIA。",
    center: [3.02, 101.705],
    zoom: 10,
    stops: [
      ["酒店区域", "退房、寄存行李。", 3.1530, 101.7130],
      ["TRX / Pavilion", "近距离补买伴手礼。", 3.1420, 101.7182],
      ["酒店取行李", "12:30 后不再新增购物点。", 3.1530, 101.7130],
      ["KLIA", "14:30 抵达机场，17:30 返航。", 2.7456, 101.7072]
    ]
  }
};

let routeMap;
let routeLayer;

const transportDetails = {
  "抵达杭州萧山国际机场": "推荐：杭州市区网约车直达航站楼，控制在 20:30 前抵达。备选：地铁到机场站后步行至国际出发层。若遇晚高峰或暴雨，提前 15-30 分钟。",
  "机场前往酒店": "推荐：KLIA 叫 Grab/预约接机到 KLCC 或 Bukit Bintang，约 55-75 分钟。备选：KLIA Ekspres 到 KL Sentral 约 28 分钟，再转 Grab/LRT；夜航后少换乘更舒适。",
  "前往 KLCC 公园": "推荐：KLCC 酒店步行 5-15 分钟；武吉免登出发 Grab 10-20 分钟。备选：Bukit Bintang 乘 MRT/LRT 转 KLCC，雨天优先商场连廊。",
  "换装前往双子塔": "推荐：提前 30 分钟从酒店或 Suria KLCC 步行到双子塔入口。官方建议提前到达预约入口，晚到可能影响参观时段。",
  "上车前往 Batu Caves": "推荐：Grab/包车直达 Batu Caves，30-45 分钟。备选：KTM Komuter 到 Batu Caves 站；公共交通更便宜但班次等待时间需额外预留。",
  "返程前往独立广场": "推荐：Grab 到 Merdeka Square，35-50 分钟。若堵车，司机可改停 Masjid Jamek 附近，步行进入老城区域。",
  "前往 Central Market": "推荐：从生命之河步行 10-15 分钟到 Central Market。备选：短途 Grab，但市中心短距离叫车常不如步行稳定。",
  "前往 Putrajaya 布城": "推荐：包车或 Grab 45-60 分钟，方便粉红清真寺、桥梁和湖区多点停靠。备选：KLIA Transit 到 Putrajaya & Cyberjaya，再转车。",
  "返回吉隆坡市区": "推荐：包车/Grab 回 KLCC 或酒店，约 45-60 分钟。保留午餐前缓冲，避免下午市区拥堵影响 KL Tower。",
  "前往 KL Tower 周边": "推荐：Grab 到 KL Tower 下方入口，提前 45 分钟。备选：LRT 到 Dang Wangi / Monorail 到 Bukit Nanas 后再步行或短驳。",
  "吉隆坡前往马六甲": "推荐：包车直达马六甲核心区，约 2-2.5 小时。备选：TBS 巴士到 Melaka Sentral，再 Grab 进古城，适合预算优先但时间弹性较低。",
  "马六甲返回吉隆坡": "推荐：15:00 包车返程，约 2-2.5 小时。若遇周末堵车，优先保留晚餐，取消 KLCC 夜景补拍。",
  "前往 TRX / Pavilion": "推荐：选择离酒店最近的商场，步行或 Grab 10-15 分钟。返程日只做低风险近距离移动。",
  "机场出发前缓冲": "推荐：12:30 后不再新增购物点，留 30-45 分钟取行李、洗手间、核对证件和叫车。",
  "Grab / 送机上车": "推荐：13:15 从市区出发到 KLIA，约 60-75 分钟。备选：先到 KL Sentral，再乘 KLIA Ekspres 到机场；适合担心路面拥堵时使用。"
};

const days = [
  {
    id: "0815",
    label: "8月15日",
    day: "DAY 1（第1天）",
    title: "杭州夜航启程",
    summary: "把出发日节奏放慢，预留值机、安检和夜航前休息时间。",
    budget: 220,
    tipTitle: "夜航前不要排满白天",
    tipBody: "建议下午开始减少咖啡因，晚餐清淡。到机场后先完成值机和托运，再安排补水、充电和短休。",
    items: [
      ["20:30", "20:45", "抵达杭州萧山国际机场", "交通", "建议网约车或地铁提前抵达，夜航不压线。", "若有托运行李，预留额外 15 分钟处理排队。"],
      ["20:45", "21:00", "航站楼确认与行李复核", "交通", "确认值机柜台、护照、机票、酒店订单。", "把护照、登机牌、银行卡、现金 RM 放进同一个随身夹。"],
      ["21:00", "21:30", "值机与托运行李", "航班", "完成托运，确认座位与行李直挂信息。", "若航司允许线上值机，现场只需托运行李。"],
      ["21:30", "21:45", "安检前补水与整理", "休息", "购买瓶装水，整理充电宝、电脑、液体袋。", "国际航班登机前常有二次证件检查，证件不要放太深。"],
      ["21:45", "22:15", "出境与安检", "航班", "按国际出发流程完成边检、安检。", "如遇排队，取消免税店闲逛，直接去登机口。"],
      ["22:15", "22:45", "候机区短休", "休息", "确认登机口，手机充电，设置吉隆坡到达提醒。", "马来西亚与中国同属 UTC+8，不需要调时差。"],
      ["22:45", "23:00", "轻食与登机准备", "美食", "选择易消化轻食，避免过量饮酒。", "夜航抵达早，睡眠质量比吃得丰盛更重要。"],
      ["23:00", "23:25", "前往登机口排队", "航班", "准备护照和登机牌，等待登机。", "留意航司广播，晚间航班登机口变更较常见。"],
      ["23:25", "23:40", "登机就座", "航班", "放好随身物品，眼罩、外套、耳塞放在手边。", "起飞前关闭不必要通知，方便落地后恢复行程。"],
      ["23:40", "04:50", "杭州飞往吉隆坡", "航班", "夜航飞行，机上尽量睡眠。", "到达时间按约 5 小时 10 分钟估算，最终以航班实际为准。"]
    ]
  },
  {
    id: "0816",
    label: "8月16日",
    day: "DAY 2（第2天）",
    title: "晨抵吉隆坡与 KLCC 初见",
    summary: "清晨入境后先恢复体力，午后进入 KLCC，傍晚看城市天际线。",
    budget: 520,
    tipTitle: "首日核心是恢复状态",
    tipBody: "夜航后不要立刻安排高强度爬楼或远郊。把 KLCC、Aquaria 和双子塔安排在同一区域，减少移动。",
    items: [
      ["04:50", "05:15", "抵达吉隆坡国际机场 KLIA", "入境", "下机后按指引前往入境大厅。", "如航班提前或延误，后续市区早餐和酒店寄存可顺延。"],
      ["05:15", "05:45", "入境与行李提取", "入境", "完成护照检查，领取行李。", "提前准备电子入境资料、返程机票和酒店订单截图。"],
      ["05:45", "06:00", "换取小额现金与电话卡", "交通", "办理 eSIM 或本地卡，准备 Grab 支付。", "机场汇率通常一般，只换少量现金即可。"],
      ["06:00", "06:15", "Grab 上车点集合", "交通", "确认目的地为 KLCC 或 Bukit Bintang 酒店。", "清晨车程通常 55-75 分钟，遇施工或雨天需增加缓冲。"],
      ["06:15", "07:30", "机场前往酒店", "交通", "车上补眠，导游同步当天安排。", "如选择 KLIA Ekspres，可在 KL Sentral 转车或 Grab 到酒店。"],
      ["07:30", "08:00", "酒店寄存行李", "休息", "寄存行李，洗漱换装。", "申请提前入住；若无法入住，先保留休息时段。"],
      ["08:00", "08:45", "酒店附近早餐", "美食", "推荐椰浆饭、咖椰吐司、拉茶，餐后慢走。", "避免第一餐过油，夜航后更适合少量多次。"],
      ["08:45", "09:30", "酒店休整与补眠", "休息", "短休、补水、整理随身包。", "此段是首日质量关键，不建议取消。"],
      ["09:30", "10:00", "前往 KLCC 公园", "交通", "从酒店步行或短途 Grab 到 KLCC。", "如果住在 KLCC，优先步行，避开市区短途堵车。"],
      ["10:00", "10:45", "KLCC 公园轻松散步", "景点", "拍摄双子塔外景，熟悉商场与公园动线。", "上午光线适合外景照，注意防晒。"],
      ["10:45", "11:00", "进入 Aquaria KLCC", "景点", "按 10:00-20:00 营业时段安排，避开晚间最后入场。", "Aquaria 官方显示最后入场 19:00，今日安排在上午更稳妥。"],
      ["11:00", "12:30", "Aquaria KLCC 海洋馆", "景点", "参观海底隧道与主要展区。", "展馆室内清凉，适合夜航抵达后的第一站。"],
      ["12:30", "13:15", "Suria KLCC 午餐", "美食", "选择 Madam Kwan's 或商场内马来餐。", "午餐后不要立刻冲景点，预留消化和补水。"],
      ["13:15", "14:15", "回酒店办理入住", "休息", "办理入住，淋浴，整理衣物。", "若房间仍未好，可在酒店大堂茶歇区等候。"],
      ["14:15", "15:30", "午休恢复", "休息", "完整补眠 75 分钟。", "设置闹钟，避免睡到傍晚影响夜间节奏。"],
      ["15:30", "16:00", "换装前往双子塔", "交通", "携带预约票、护照复印件和薄外套。", "双子塔官方要求访客提前 15 分钟到入口。"],
      ["16:00", "17:15", "PETRONAS Twin Towers 双子塔参观", "景点", "参观 Skybridge 与 Observation Deck。", "官方营业为周二至周日 9:00-21:00，最后入场 20:30；本时段避开最后入场风险。"],
      ["17:15", "18:00", "KLCC 周边自由拍摄", "景点", "拍摄塔楼日落前外景。", "傍晚人流上升，贵重物品靠前携带。"],
      ["18:00", "18:45", "晚餐：KLCC 或 Avenue K", "美食", "选择轻松餐厅，避免排队太久。", "如果体力不足，可改为酒店附近晚餐。"],
      ["18:45", "19:30", "Lake Symphony 喷泉散步", "景点", "公园夜景、喷泉、双子塔灯光。", "雨天改为商场室内动线。"],
      ["19:30", "20:15", "返回酒店洗漱", "休息", "早睡准备第二天远郊半日。", "首日晚间不要安排酒吧或长距离移动。"],
      ["20:15", "21:00", "导游复盘与次日准备", "休息", "确认 Batu Caves 着装、鞋子和早餐时间。", "石灰岩台阶需要舒适鞋，衣着避免过短。"]
    ]
  },
  {
    id: "0817",
    label: "8月17日",
    day: "DAY 3（第3天）",
    title: "黑风洞、独立广场与市集",
    summary: "上午趁凉前往 Batu Caves，午后回到老城线，晚上体验阿罗街。",
    budget: 450,
    tipTitle: "黑风洞越早越舒服",
    tipBody: "黑风洞没有统一清晰的官方营业页面，旅行资料多建议清晨到访；本方案把爬阶放在上午，避开正午热浪。",
    items: [
      ["07:00", "07:15", "起床补水", "休息", "简单拉伸，准备防晒和轻便背包。", "今日有台阶与户外拍摄，鞋子比造型更重要。"],
      ["07:15", "07:45", "酒店早餐", "美食", "选择蛋白质与水果，避免过饱。", "黑风洞台阶较多，早餐不宜太油。"],
      ["07:45", "08:00", "上车前往 Batu Caves", "交通", "Grab 或包车出发。", "从 KLCC 出发通常 30-45 分钟，早出发更少堵。"],
      ["08:00", "08:45", "抵达黑风洞", "交通", "抵达后先拍外景与金色神像。", "如遇宗教活动，尊重现场动线。"],
      ["08:45", "09:30", "Batu Caves 台阶与主洞", "景点", "参观主洞、石灰岩穹顶与寺庙区域。", "台阶湿滑时放慢速度，拍照不阻挡通道。"],
      ["09:30", "09:45", "补水与短休", "休息", "在出口区域补水，整理照片。", "不要投喂或靠近野生动物。"],
      ["09:45", "10:30", "返程前往独立广场", "交通", "前往 Merdeka Square 一带。", "返程如堵车，压缩后续咖啡时间，不压午餐。"],
      ["10:30", "11:15", "独立广场与苏丹阿都沙末大厦", "景点", "老城地标拍摄，听导游讲解殖民建筑。", "正午前完成户外拍摄，避免高温。"],
      ["11:15", "11:45", "生命之河与清真寺外观", "景点", "沿河步行，拍摄交汇处城市景观。", "如需进入宗教场所，按现场着装要求。"],
      ["11:45", "12:00", "前往 Central Market", "交通", "步行或短途车到中央艺术坊。", "这段路程短，优先步行感受老城。"],
      ["12:00", "13:00", "Central Market 午餐与手作", "美食", "中央艺术坊每日 10:00-22:00，适合午间室内降温。", "可选娘惹小吃、手工艺品、明信片。"],
      ["13:00", "13:45", "茨厂街与关帝庙周边", "购物", "轻逛唐人街，控制购物重量。", "下午日晒较强，尽量走有遮阴的街段。"],
      ["13:45", "14:15", "返回酒店", "交通", "回酒店午休。", "不建议连续户外，吉隆坡午后体感闷热。"],
      ["14:15", "15:30", "酒店午休", "休息", "洗澡、补眠、整理战利品。", "午休后再出门，晚间精神会明显好。"],
      ["15:30", "16:15", "武吉免登咖啡时间", "美食", "前往 Pavilion 或 Lot 10 周边咖啡。", "选择靠近晚餐区域的位置，减少来回移动。"],
      ["16:15", "17:30", "Pavilion Kuala Lumpur 精选购物", "购物", "香化、伴手礼、旅行用品。", "高价值物品留好退税和保修凭证。"],
      ["17:30", "18:00", "前往 Jalan Alor", "交通", "步行前往阿罗街，避开晚高峰车流。", "人多时队伍分散拍照，集合点提前说好。"],
      ["18:00", "19:15", "阿罗街晚餐", "美食", "黄亚华小吃、烤鸡翅、沙爹、榴莲可分批尝试。", "街边餐饮注意少量多点，留胃口给甜品。"],
      ["19:15", "20:00", "Changkat 或 Bukit Bintang 夜游", "景点", "轻松散步，感受市区夜生活。", "若同行有老人小孩，改为 Pavilion 室内。"],
      ["20:00", "20:45", "返回酒店", "交通", "短途 Grab 或步行回酒店。", "晚间注意手机和包，避开拥挤路口停留。"]
    ]
  },
  {
    id: "0818",
    label: "8月18日",
    day: "DAY 4（第4天）",
    title: "布城湖景与 KL Tower 日落",
    summary: "上午去布城看粉红清真寺与湖景，下午回市区，傍晚登 KL Tower。",
    budget: 560,
    tipTitle: "把观景塔留给傍晚",
    tipBody: "KL Tower 官方页面显示每日 10:00-20:00；安排 17:45 前入场，兼顾日景、蓝调时刻与闭馆缓冲。",
    items: [
      ["07:30", "07:45", "起床与防晒准备", "休息", "准备帽子、墨镜、薄外套。", "今日湖边日晒明显，防晒要提前涂。"],
      ["07:45", "08:15", "酒店早餐", "美食", "轻早餐，准备半日外出。", "布城距离较远，车上可补眠。"],
      ["08:15", "09:15", "前往 Putrajaya 布城", "交通", "Grab 或包车前往布城。", "若选择公共交通，需 KLIA Transit 转接，时间更长。"],
      ["09:15", "10:00", "粉红清真寺外观与湖畔", "景点", "参观 Putra Mosque 外观、湖景和广场。", "进入宗教区域按现场着装和开放要求。"],
      ["10:00", "10:45", "布城桥梁与首相署外观", "景点", "车游或轻步行拍摄现代行政区。", "上午光线更干净，适合建筑照。"],
      ["10:45", "11:15", "湖畔咖啡与短休", "休息", "补水、洗手间、整理照片。", "若天气炎热，不建议加长户外停留。"],
      ["11:15", "12:15", "返回吉隆坡市区", "交通", "回到 KLCC 或酒店区域。", "中午车流相对可控，但仍保留 15 分钟弹性。"],
      ["12:15", "13:00", "午餐：Bijan 或商场马来餐", "美食", "安排一顿较正式的马来风味午餐。", "如选择 Bijan，建议提前订位。"],
      ["13:00", "14:00", "酒店午休", "休息", "降温、换装、轻睡。", "傍晚要登塔，午休可以提高观景体验。"],
      ["14:00", "15:00", "自由购物或 SPA", "购物", "Pavilion / TRX / 酒店 SPA 二选一。", "购物当天不要买过多易碎品，返程前还需整理行李。"],
      ["15:00", "15:45", "前往 KL Tower 周边", "交通", "避开晚高峰，提前到达。", "KL Tower 上山路段可能排车，提前出发更稳。"],
      ["15:45", "16:15", "塔下咖啡与取票", "休息", "核对预约票和天气。", "Sky Deck 受天气影响，雷雨时可能关闭户外区。"],
      ["16:15", "17:45", "KL Tower 观景", "景点", "从日景看到蓝调时刻，拍摄城市天际线。", "官方页面显示 10:00-20:00，每日开放；本安排预留闭馆前缓冲。"],
      ["17:45", "18:15", "下塔与前往晚餐", "交通", "下塔后前往餐厅。", "若下塔排队，晚餐可顺延 15 分钟。"],
      ["18:15", "19:30", "晚餐：Tamarind Springs / Nobu 二选一", "美食", "根据预算选择东南亚庭院餐或高空餐厅。", "若选择高端餐厅，提前订位并确认着装。"],
      ["19:30", "20:15", "返回酒店或轻酒吧", "休息", "根据体力选择收尾。", "明日可选马六甲较长途，今晚不建议太晚。"],
      ["20:15", "20:45", "次日路线确认", "休息", "决定是否执行马六甲一日线。", "如不去马六甲，可改成国家清真寺、伊斯兰艺术博物馆和 TRX。"]
    ]
  },
  {
    id: "0819",
    label: "8月19日",
    day: "DAY 5（第5天）",
    title: "马六甲慢游或市区深度",
    summary: "安排马六甲一日线作为高光，也保留市区替代方案，避免疲劳过度。",
    budget: 680,
    tipTitle: "这是全程最长的一天",
    tipBody: "马六甲往返路程较长，适合包车。若同行不想长途，可切换为市区博物馆、TRX 与 The Exchange 轻松日。",
    items: [
      ["07:00", "07:15", "起床与行李整理", "休息", "把返程不需要的物品先归类。", "明天返程，今晚不要把整理行李留到深夜。"],
      ["07:15", "07:45", "酒店早餐", "美食", "吃饱但不过量，准备长途车程。", "携带水、纸巾、晕车药和薄外套。"],
      ["07:45", "08:00", "包车司机集合", "交通", "确认马六甲路线和返程时间。", "建议当天使用包车，比频繁换乘更稳。"],
      ["08:00", "10:15", "吉隆坡前往马六甲", "交通", "高速前往 Malacca。", "正常约 2 小时，周末和雨天可能延长。"],
      ["10:15", "10:45", "荷兰红屋与基督堂", "景点", "参观红色建筑群，拍集体照。", "中午前完成最热闹区域拍摄。"],
      ["10:45", "11:15", "圣保罗山短线", "景点", "登高看海峡方向与古城轮廓。", "台阶较多，走慢一点即可。"],
      ["11:15", "11:45", "鸡场街轻逛", "购物", "看手信、古早味店铺。", "不要急着买太多，下午还有时间回补。"],
      ["11:45", "12:45", "午餐：鸡饭粒或娘惹菜", "美食", "安排马六甲代表性餐食。", "热门店排队时，导游备选同街区餐厅。"],
      ["12:45", "13:15", "河畔咖啡与降温", "休息", "室内休息、补水、整理照片。", "马六甲午后热，休息比赶点更划算。"],
      ["13:15", "14:00", "马六甲河畔步行", "景点", "看壁画、桥梁和河景。", "如遇暴雨，改为室内甜品店和伴手礼店。"],
      ["14:00", "14:45", "伴手礼采购", "购物", "咖椰、榴莲制品、白咖啡、点心。", "液体和膏状物注意托运限制。"],
      ["14:45", "15:00", "洗手间与返程准备", "休息", "返程前最后整理。", "把重要证件和明日返程物品独立放好。"],
      ["15:00", "17:15", "马六甲返回吉隆坡", "交通", "返回市区酒店。", "返程遇堵车时，晚餐顺延，不再加新景点。"],
      ["17:15", "18:00", "酒店休整", "休息", "冲凉、补水、短休。", "长途后不建议马上去拥挤夜市。"],
      ["18:00", "19:15", "告别晚餐", "美食", "选择客人偏好的餐厅：马来菜、娘惹或海鲜。", "作为最后一晚，餐厅比打卡更重要。"],
      ["19:15", "20:00", "KLCC 夜景补拍", "景点", "如天气好，补拍双子塔夜景。", "若前几天已拍满意，可改酒店休息。"],
      ["20:00", "21:00", "整理行李与退税资料", "休息", "分装托运行李和随身行李。", "把充电器、护照、返程机票放进次日随身包。"]
    ]
  },
  {
    id: "0820",
    label: "8月20日",
    day: "DAY 6（第6天）",
    title: "从容返程杭州",
    summary: "上午低强度补买伴手礼，午后准时前往机场，17:30 返航。",
    budget: 360,
    tipTitle: "返程日只做低风险安排",
    tipBody: "17:30 飞杭州，建议 13:15 从市区离开。上午只安排酒店附近或商场，避免远郊和排队项目。",
    items: [
      ["08:00", "08:15", "起床与航班检查", "航班", "确认返程航班状态和行李额度。", "如果航班变动，立即调整退房和前往机场时间。"],
      ["08:15", "08:45", "酒店早餐", "美食", "轻松早餐，避免过量购物前赶时间。", "把护照和登机资料放在随身包最外层。"],
      ["08:45", "09:15", "行李最终整理", "休息", "液体托运、电子产品随身。", "伴手礼按易碎和液体分开包装。"],
      ["09:15", "10:00", "退房与寄存行李", "休息", "办理退房，寄存行李。", "确认押金退款方式与酒店遗留物品。"],
      ["10:00", "10:15", "前往 TRX / Pavilion", "交通", "选择离酒店最近的大型商场。", "返程日不建议去远距离景点。"],
      ["10:15", "11:30", "伴手礼补买", "购物", "白咖啡、巧克力、香料、护肤品。", "保留购物小票，液体类放托运。"],
      ["11:30", "12:00", "简餐或咖啡", "美食", "选择轻食，避免影响飞行。", "机场也可用餐，但市区选择更舒适。"],
      ["12:00", "12:30", "返回酒店取行李", "交通", "回酒店取行李并复核证件。", "手机电量保持 50% 以上。"],
      ["12:30", "13:00", "机场出发前缓冲", "休息", "洗手间、换装、检查退税资料。", "如市区下雨或路况差，提前 15 分钟出发。"],
      ["13:00", "13:15", "Grab / 送机上车", "交通", "目的地设为 KLIA 对应航站楼。", "确认航站楼，避免 KLIA T1/T2 混淆。"],
      ["13:15", "14:30", "市区前往 KLIA", "交通", "车程预留 75 分钟。", "返程日宁可早到，不压机场流程。"],
      ["14:30", "14:45", "抵达机场与航站楼确认", "航班", "确认值机柜台和托运队伍。", "如需退税，先看退税柜台排队情况。"],
      ["14:45", "15:15", "值机与托运行李", "航班", "完成返程托运，确认登机口。", "行李超重时现场调整，预留时间处理。"],
      ["15:15", "15:45", "退税 / 安检前整理", "航班", "按需办理退税，整理液体和电子设备。", "没有退税则直接进入出境流程。"],
      ["15:45", "16:15", "出境与安检", "航班", "完成离境手续。", "高峰时段排队较长，保持证件在手。"],
      ["16:15", "16:45", "登机口候机", "休息", "补水、充电、购买少量零食。", "返程前不要离登机口太远。"],
      ["16:45", "17:15", "登机准备", "航班", "听广播，整理随身物品。", "把杭州落地交通方式提前确认。"],
      ["17:15", "17:30", "登机就座", "航班", "放好行李，准备返航。", "如航班延误，优先更新接机或交通安排。"],
      ["17:30", "22:35", "吉隆坡飞杭州", "航班", "返程飞行，预计夜间抵达杭州。", "到达时间按常见航程估算，最终以航司实际为准。"]
    ]
  }
];

let activeDay = days[0].id;
let activeCategory = "全部";
let query = "";

const dayTabs = document.querySelector("#dayTabs");
const filters = document.querySelector("#filters");
const timeline = document.querySelector("#timeline");
const searchInput = document.querySelector("#searchInput");
const activeDateLabel = document.querySelector("#activeDateLabel");
const activeTitle = document.querySelector("#activeTitle");
const activeSummary = document.querySelector("#activeSummary");
const tipTitle = document.querySelector("#tipTitle");
const tipBody = document.querySelector("#tipBody");
const spotlightsNode = document.querySelector("#spotlights");
const transportPlanNode = document.querySelector("#transportPlan");
const metroPlanNode = document.querySelector("#metroPlan");
const toast = document.querySelector("#toast");

function init() {
  renderDayTabs();
  renderFilters();
  initRouteMap();
  renderDay();
  bindActions();
}

function renderDayTabs() {
  dayTabs.innerHTML = days.map((day) => `
    <button class="day-tab ${day.id === activeDay ? "active" : ""}" type="button" data-day="${day.id}">
      <span>${day.day} · ${day.label}</span>
      <strong>${annotate(day.title)}</strong>
    </button>
  `).join("");
}

function renderFilters() {
  filters.innerHTML = categories.map((category) => `
    <button class="filter-btn ${category === activeCategory ? "active" : ""}" type="button" data-category="${category}">
      ${category}
    </button>
  `).join("");
}

function renderDay() {
  const day = days.find((item) => item.id === activeDay);
  const normalizedQuery = query.trim().toLowerCase();
  const visibleItems = day.items.filter(([start, end, title, category, note, detail]) => {
    const matchesCategory = activeCategory === "全部" || category === activeCategory;
    const joined = [start, end, title, category, note, detail].join(" ").toLowerCase();
    return matchesCategory && joined.includes(normalizedQuery);
  });

  activeDateLabel.textContent = `${day.day} · ${day.label}`;
  activeTitle.innerHTML = annotate(day.title);
  activeSummary.innerHTML = annotate(day.summary);
  tipTitle.innerHTML = annotate(day.tipTitle);
  tipBody.innerHTML = annotate(day.tipBody);
  renderSpotlights(day.id);
  renderTransportPlan(day.id);
  renderMetroPlan(day.id);
  renderRouteMap(day.id);

  timeline.innerHTML = visibleItems.length
    ? visibleItems.map(([start, end, title, category, note, detail], index) => {
      const image = getTimelineImage(title, category);
      const transportCopy = transportDetails[title] || (category === "交通" ? getGeneralTransportDetail(day.id) : "");
      return `
      <section class="timeline-row ${index === 0 ? "open" : ""}">
        <div class="time">${start}<br />${end}</div>
        <div class="row-main">
          <div class="row-content ${image ? "has-image" : ""}">
            ${image ? `<img class="row-image" src="${image}" alt="${title} 配图" loading="lazy" />` : ""}
            <div>
              <div class="row-head">
                <div>
                  <div class="row-title">${annotate(title)}</div>
                  <p class="row-note">${annotate(note)}</p>
                </div>
                <span class="tag">${category}</span>
              </div>
              <button class="expand-btn" type="button" aria-expanded="${index === 0 ? "true" : "false"}">
                ${index === 0 ? "收起导游说明" : "展开导游说明"}
              </button>
              <div class="details">
                ${annotate(detail)}
                ${transportCopy ? `<div class="transport-detail"><strong>详细交通方案</strong>${annotate(transportCopy)}</div>` : ""}
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
    }).join("")
    : `<div class="empty-state">没有找到匹配的安排。可以清空搜索或切换筛选类型。</div>`;

  const transportCount = day.items.filter((item) => item[3] === "交通").length;
  const restCount = day.items.filter((item) => item[3] === "休息").length;
  document.querySelector("#metricItems").textContent = day.items.length;
  document.querySelector("#metricTransport").textContent = transportCount;
  document.querySelector("#metricRest").textContent = restCount;
  document.querySelector("#metricBudget").textContent = `RM ${day.budget}（马币）`;

  bindTimelineButtons();
}

function renderSpotlights(dayId) {
  const cards = spotlights[dayId] || [];
  spotlightsNode.innerHTML = cards.map(([label, title, copy, image]) => `
    <article class="spotlight-card">
      <img src="${image}" alt="${title} 景点配图" loading="lazy" />
      <div>
        <span>${label}</span>
      <strong>${annotate(title)}</strong>
      <p>${annotate(copy)}</p>
      </div>
    </article>
  `).join("");
}

function renderTransportPlan(dayId) {
  const routes = transportPlans[dayId] || [];
  transportPlanNode.innerHTML = routes.map(([title, recommended, backup]) => `
    <section class="route-option">
      <span>Route（交通路线）</span>
      <strong>${annotate(title)}</strong>
      <p>${annotate(recommended)}</p>
      <p>${annotate(backup)}</p>
    </section>
  `).join("");
}

function renderMetroPlan(dayId) {
  if (!metroPlanNode) return;
  const lines = metroPlans[dayId] || [];
  metroPlanNode.innerHTML = lines.map(([title, route, note]) => `
    <section class="metro-line">
      <span>Rail（轨道交通）</span>
      <strong>${annotate(title)}</strong>
      <p>${annotate(route)}</p>
      <p>${annotate(note)}</p>
    </section>
  `).join("");
}

function initRouteMap() {
  const mapNode = document.querySelector("#routeMap");
  if (!mapNode || !window.L) {
    if (mapNode) {
      mapNode.innerHTML = `<div class="map-fallback">地图组件加载中；若网络受限，请查看左侧路线列表。</div>`;
    }
    return;
  }

  routeMap = L.map("routeMap", {
    zoomControl: true,
    scrollWheelZoom: false,
    attributionControl: true
  });

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: "&copy; OpenStreetMap"
  }).addTo(routeMap);

  routeLayer = L.layerGroup().addTo(routeMap);
}

function renderRouteMap(dayId) {
  const route = routeMaps[dayId];
  const mapSummary = document.querySelector("#mapSummary");
  const mapStops = document.querySelector("#mapStops");
  if (!route || !mapSummary || !mapStops) return;

  mapSummary.innerHTML = annotate(route.summary);
  mapStops.innerHTML = route.stops.map(([name, note]) => `
    <li><div><strong>${annotate(name)}</strong><span>${annotate(note)}</span></div></li>
  `).join("");

  if (!routeMap || !routeLayer || !window.L) return;

  routeLayer.clearLayers();
  const coordinates = route.stops.map((stop) => [stop[2], stop[3]]);
  const line = L.polyline(coordinates, {
    color: "#0f4b3a",
    weight: 4,
    opacity: 0.86
  }).addTo(routeLayer);

  route.stops.forEach(([name, note, lat, lng], index) => {
    const marker = L.marker([lat, lng], {
      icon: L.divIcon({
        className: "",
        html: `<div class="map-pin">${index + 1}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      })
    });
    marker.bindPopup(`<strong>${annotate(name)}</strong><br>${annotate(note)}`);
    marker.addTo(routeLayer);
  });

  if (coordinates.length > 1) {
    routeMap.fitBounds(line.getBounds(), { padding: [28, 28] });
  } else {
    routeMap.setView(route.center, route.zoom);
  }

  setTimeout(() => routeMap.invalidateSize(), 80);
}

function getTimelineImage(title, category) {
  if (category !== "景点" && category !== "购物") return "";
  if (title.includes("KLCC") || title.includes("双子塔")) return attractionImages.klcc;
  if (title.includes("Batu") || title.includes("黑风洞")) return attractionImages.batu;
  if (title.includes("KL Tower")) return attractionImages.tower;
  if (title.includes("Putrajaya") || title.includes("布城") || title.includes("粉红清真寺")) return attractionImages.putrajaya;
  if (title.includes("马六甲") || title.includes("荷兰红屋") || title.includes("鸡场街") || title.includes("圣保罗")) return attractionImages.malacca;
  if (title.includes("Central") || title.includes("茨厂街") || title.includes("独立广场") || title.includes("生命之河") || title.includes("Pavilion")) return attractionImages.market;
  return "";
}

function getGeneralTransportDetail(dayId) {
  const routes = transportPlans[dayId] || [];
  if (!routes.length) return "";
  const routeNames = routes.map((route) => route[0]).join("；");
  return `本段按右侧“今日交通方案”执行，重点路线包括：${routeNames}。实际出行时优先选择推荐方案，若遇雨天、堵车或排队，再切换备选方案。`;
}

function annotate(value) {
  const escaped = escapeHtml(String(value));
  const terms = abbreviationMap
    .map(([term]) => term)
    .sort((a, b) => b.length - a.length)
    .map(escapeRegExp)
    .join("|");
  const pattern = new RegExp(`(?<![A-Za-z])(${terms})(?![A-Za-z])`, "g");
  return escaped.replace(pattern, (match) => {
    const entry = abbreviationMap.find(([term]) => term === match);
    return entry ? `<span class="abbr">${match}<small>（${entry[1]}）</small></span>` : match;
  });
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function bindTimelineButtons() {
  document.querySelectorAll(".expand-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const row = button.closest(".timeline-row");
      const isOpen = row.classList.toggle("open");
      button.textContent = isOpen ? "收起导游说明" : "展开导游说明";
      button.setAttribute("aria-expanded", String(isOpen));
    });
  });
}

function bindActions() {
  dayTabs.addEventListener("click", (event) => {
    const button = event.target.closest("[data-day]");
    if (!button) return;
    activeDay = button.dataset.day;
    renderDayTabs();
    renderDay();
  });

  filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    renderFilters();
    renderDay();
  });

  searchInput.addEventListener("input", (event) => {
    query = event.target.value;
    renderDay();
  });

  document.querySelectorAll(".check-btn").forEach((button) => {
    const saved = localStorage.getItem(`kl-trip-${button.dataset.check}`) === "true";
    button.classList.toggle("checked", saved);
    button.addEventListener("click", () => {
      const checked = !button.classList.contains("checked");
      button.classList.toggle("checked", checked);
      localStorage.setItem(`kl-trip-${button.dataset.check}`, String(checked));
    });
  });

  document.querySelector("#printBtn").addEventListener("click", () => window.print());
  document.querySelector("#saveBtn").addEventListener("click", () => {
    localStorage.setItem("kl-trip-saved", "true");
    showToast("已收藏此吉隆坡行程方案。");
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2400);
}

init();

window.klTripDebug = {
  setDay(dayId) {
    activeDay = dayId;
    renderDayTabs();
    renderDay();
  }
};
