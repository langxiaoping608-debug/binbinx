const layers = [
  ["departures", "出发 / 值机"],
  ["arrivals", "到达 / 行李"],
  ["immigration", "安检 / 边检"],
  ["gates", "登机口 / 廊桥"],
  ["transport", "交通 / 轨道"],
  ["retail", "商店 / 餐饮"],
  ["services", "服务 / 医疗"]
];

const layerColors = {
  departures: "#d9ad61",
  arrivals: "#3d7f68",
  immigration: "#7b8798",
  gates: "#263f38",
  transport: "#5278b8",
  retail: "#c68b5f",
  services: "#a77db8"
};

const terminals = {
  t1: {
    label: "Terminal 1",
    title: "KLIA T1 主航站楼",
    flow: [
      "出发：交通入口 → 5层出发大厅 → 值机柜台 → 初始安检 → 4层出境边检/海关 → Contact Pier 或 Satellite A → 登机口。",
      "到达：登机口 → 3层入境边检 → 3层行李提取 → 到达大厅 → 出租车 / Grab / KLIA Ekspres。",
      "转机：抵达廊桥 → 转机安检 → 卫星楼或主楼登机口；以航司和登机牌指示为准。"
    ],
    floors: {
      5: {
        title: "T1 5层 出发 / 登机平面",
        note: "主航站楼出发大厅连接 Contact Pier 与 Satellite A，适合看值机、安检、登机方向。",
        zones: [
          zone("t1-level5", "5层：出发大厅", "departures", "出发大厅", "航空公司值机柜台、自助值机、托运和出发入口。", 170, 150, 520, 110),
          zone("t1-checkin", "值机柜台 A-M", "departures", "值机", "具体柜台以航司通知和机场显示屏为准。", 205, 175, 230, 55),
          zone("t1-security", "5层：初始安检", "immigration", "安检", "托运行李后先完成初始安检，再前往后续区域。", 470, 175, 145, 55),
          zone("t1-contact", "Contact Pier A/B/G/H", "gates", "登机口", "主楼连接廊桥区域，常见国内/国际登机口。", 270, 300, 420, 64),
          zone("t1-aerotrain", "Aerotrain 接驳通道", "transport", "接驳", "连接主航站楼与卫星楼的旅客移动通道。", 705, 190, 95, 125),
          zone("t1-satellite", "Satellite A 国际登机口", "gates", "卫星楼", "国际航班常用候机与登机区域。", 820, 145, 130, 170)
        ],
        routes: [route([[70, 205], [170, 205], [470, 205], [542, 205], [480, 332], [705, 252], [820, 230]], "departure")]
      },
      4: {
        title: "T1 4层 出境 / 商业平面",
        note: "国际出发旅客完成初始安检后，到 4层经过出境边检与海关，再进入候机商业区。",
        zones: [
          zone("t1-imm-dep", "4层：出境边检 / 海关", "immigration", "出境", "国际出发的护照检查和海关流程区域。", 230, 175, 220, 70),
          zone("t1-level4", "4层：商店餐饮", "retail", "商店餐饮", "出境后的候机商业与餐饮区域。", 520, 155, 285, 110)
        ],
        routes: [route([[110, 210], [230, 210], [450, 210], [520, 210], [805, 210]], "departure")]
      },
      3: {
        title: "T1 3层 到达 / 行李平面",
        note: "到达旅客从登机廊进入 3层，依次经过入境边检、行李提取和到达大厅。",
        zones: [
          zone("t1-imm-arr", "3层：入境边检", "immigration", "边检", "国际到达旅客在此完成护照检查与入境资料核验。", 210, 170, 170, 70),
          zone("t1-baggage", "3层：行李提取区", "arrivals", "行李", "到达后先过边检，再进入行李转盘区。", 420, 150, 210, 110),
          zone("t1-level3", "3层：到达大厅", "arrivals", "到达", "到达、入境和行李提取集中在 Level 3。", 670, 145, 230, 120)
        ],
        routes: [route([[80, 205], [210, 205], [380, 205], [420, 205], [630, 205], [670, 205], [900, 205]], "arrival")]
      },
      2: {
        title: "T1 2层 服务 / 夹层平面",
        note: "夹层以问询、休息、中转辅助服务为主。",
        zones: [zone("t1-level2", "2层：服务 / 夹层", "services", "服务", "休息、问询和部分中转服务，具体服务点以现场导视为准。", 315, 150, 330, 120)],
        routes: []
      },
      1: {
        title: "T1 1层 地面交通平面",
        note: "地面交通层连接巴士、停车、接驳与 KLIA Ekspres 机场快线入口。",
        zones: [
          zone("t1-level1", "1层：巴士 / 机场交通", "transport", "地面交通", "长途巴士、停车、接驳和部分地面交通指引。", 185, 155, 265, 105),
          zone("t1-kliaekspres", "KLIA Ekspres 机场快线", "transport", "轨道交通", "前往 KL Sentral 的机场快线入口区域。", 635, 155, 225, 105)
        ],
        routes: [route([[70, 208], [185, 208], [450, 208], [635, 208], [860, 208]], "transport")]
      }
    }
  },
  t2: {
    label: "Terminal 2",
    title: "KLIA T2 低成本航站楼",
    flow: [
      "出发：Gateway@klia2 / 交通层 → 值机 S-Z → 安检 → J/K/L/P/Q 登机廊 → 登机口。",
      "到达：登机廊 → 入境或国内到达 → 行李提取 → Gateway@klia2 → 巴士 / 快线 / Grab。",
      "购物：Gateway@klia2 与主楼商业区连接紧密，但赶飞机时不要在商业区停留过久。"
    ],
    floors: {
      3: {
        title: "T2 3层 出发 / 登机廊平面",
        note: "低成本航站楼出发层包含值机 S-Z、安检出境、J/K/L/P/Q 登机廊与 Skybridge。",
        zones: [
          zone("t2-checkin", "值机 S-Z", "departures", "值机", "T2 值机柜台常以 S-Z 排标识，具体以航司显示屏为准。", 145, 150, 250, 95),
          zone("t2-security", "安检 / 出境", "immigration", "安检", "值机托运后进入安全检查与国际出境流程。", 430, 165, 145, 65),
          zone("t2-pier-jk", "J / K 国内登机廊", "gates", "国内登机口", "国内航班常见登机廊。", 120, 300, 170, 70),
          zone("t2-pier-l", "L 登机廊", "gates", "登机口", "T2 主楼连接登机廊之一。", 405, 300, 170, 70),
          zone("t2-skybridge", "Skybridge 天桥", "transport", "天桥", "连接主楼与部分登机廊的高架步行通道。", 610, 225, 210, 45),
          zone("t2-pier-pq", "P / Q 国际登机廊", "gates", "国际登机口", "部分国际低成本航班登机廊，步行距离可能较长。", 745, 300, 185, 70)
        ],
        routes: [route([[75, 198], [145, 198], [395, 198], [430, 198], [575, 198], [715, 248], [835, 300]], "departure")]
      },
      2: {
        title: "T2 2层 到达 / 服务平面",
        note: "到达层集中行李提取、到达通道以及旅客服务点。",
        zones: [
          zone("t2-arrival", "到达与行李提取", "arrivals", "到达", "到达旅客完成入境/国内到达后进入行李区。", 210, 150, 360, 110),
          zone("t2-services", "服务 / 医疗 / 祈祷室", "services", "服务", "问询、祈祷室、医疗和旅客协助区域。", 650, 165, 170, 80)
        ],
        routes: [route([[75, 205], [210, 205], [570, 205], [650, 205], [880, 205]], "arrival")]
      },
      1: {
        title: "T2 1层 Gateway / 交通平面",
        note: "Gateway@klia2 是商业与交通衔接区，可换乘巴士、出租车、Grab 与 KLIA Ekspres。",
        zones: [
          zone("t2-gateway", "Gateway@klia2 商业 / 交通中心", "retail", "商业交通", "商店、餐饮、酒店、巴士、出租车和机场快线衔接区域。", 170, 150, 310, 110),
          zone("t2-transport", "巴士 / 出租车 / KLIA Ekspres", "transport", "交通", "到市区或其他城市的交通衔接点。", 585, 155, 250, 100)
        ],
        routes: [route([[80, 205], [170, 205], [480, 205], [585, 205], [835, 205]], "transport")]
      }
    }
  }
};

const state = {
  terminal: "t1",
  floor: 0,
  visibleLayers: new Set(layers.map(([id]) => id)),
  selectedId: null
};

function zone(id, name, layer, type, description, x, y, width, height) {
  return { id, name, layer, type, description, x, y, width, height };
}

function route(points, type) {
  return { points, type };
}

function render() {
  const terminal = terminals[state.terminal];
  document.querySelector("#activeTerminalLabel").textContent = terminal.label;
  document.querySelector("#activeTerminalTitle").textContent = `${terminal.title}（离线2D版）`;
  document.querySelector("#flowList").innerHTML = terminal.flow.map((item) => `<li>${item}</li>`).join("");
  document.querySelector("#floorLabel").textContent = state.floor === 0 ? "全部楼层" : `${state.floor}层`;
  renderMaps();
  renderSearch();
  selectZone(null);
}

function renderMaps() {
  const terminal = terminals[state.terminal];
  const floors = Object.keys(terminal.floors).map(Number).filter((floor) => state.floor === 0 || floor === state.floor).sort((a, b) => b - a);
  const layerDiagram = document.querySelector("#layerDiagram");
  document.querySelector("#airportCanvas").classList.add("hidden");
  layerDiagram.classList.remove("hidden");
  layerDiagram.innerHTML = `
    <div class="diagram-board">
      <div class="diagram-note">
        <span><strong>${terminal.title}</strong> 手机离线2D机场地图：不依赖网络、不加载3D。</span>
        <span>${state.floor === 0 ? "当前：全部楼层" : `当前：仅看${state.floor}层`}</span>
      </div>
      <div class="diagram-flow">
        <span class="flow-chip" style="color:#e2a23b">橙色动线：国际出发</span>
        <span class="flow-chip" style="color:#1f8f77">绿色动线：国际到达</span>
        <span class="flow-chip" style="color:#5278b8">蓝色动线：交通衔接</span>
      </div>
      ${floors.map((floor) => renderFloor(floor, terminal.floors[floor])).join("")}
    </div>
  `;
  layerDiagram.querySelectorAll("[data-zone]").forEach((item) => {
    item.addEventListener("click", () => {
      const zone = findZone(item.dataset.zone);
      if (zone) selectZone(zone);
    });
  });
}

function renderFloor(floor, data) {
  const zones = data.zones.filter((item) => state.visibleLayers.has(item.layer));
  return `
    <section class="floor-map-card">
      <div class="floor-map-header">
        <div class="floor-badge"><strong>${floor}F</strong><span>${floor}层</span></div>
        <div><h3>${data.title}</h3><p>${data.note}</p></div>
      </div>
      <div class="airport-plan-wrap">${renderSvg(data, zones)}</div>
    </section>
  `;
}

function renderSvg(data, zones) {
  return `
    <svg class="airport-plan" viewBox="0 0 1000 430" role="img" aria-label="${data.title}">
      <defs>
        <marker id="off-arrow-departure" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 Z" fill="#e2a23b"></path></marker>
        <marker id="off-arrow-arrival" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 Z" fill="#1f8f77"></path></marker>
        <marker id="off-arrow-transport" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 Z" fill="#5278b8"></path></marker>
      </defs>
      <rect class="plan-site" x="35" y="55" width="930" height="325" rx="34"></rect>
      <path class="plan-curb" d="M60 385 H940"></path>
      <path class="plan-corridor" d="M95 215 H910"></path>
      ${data.routes.map(renderRoute).join("")}
      ${zones.map(renderZone).join("")}
      <text class="plan-label-small" x="72" y="405">入口 / 出口 / 交通衔接</text>
      <text class="plan-label-small" x="835" y="405">登机廊 / 到达方向</text>
    </svg>
  `;
}

function renderRoute(item) {
  const cls = item.type === "arrival" ? "arrival" : item.type === "transport" ? "transport" : "departure";
  return `<polyline class="plan-route ${cls}" points="${item.points.map((p) => p.join(",")).join(" ")}" marker-end="url(#off-arrow-${cls})"></polyline>`;
}

function renderZone(item) {
  const labelLines = splitLabel(item.name);
  const light = ["gates", "transport"].includes(item.layer) ? " light" : "";
  const active = item.id === state.selectedId ? " active" : "";
  return `
    <g class="plan-zone${active}" data-zone="${item.id}" role="button" tabindex="0" aria-label="${item.name}">
      <rect x="${item.x}" y="${item.y}" width="${item.width}" height="${item.height}" rx="12" fill="${layerColors[item.layer]}"></rect>
      <text class="plan-zone-text${light}" x="${item.x + item.width / 2}" y="${item.y + item.height / 2 - (labelLines.length - 1) * 9}">
        ${labelLines.map((line, index) => `<tspan x="${item.x + item.width / 2}" dy="${index === 0 ? 0 : 20}">${line}</tspan>`).join("")}
      </text>
    </g>
  `;
}

function splitLabel(label) {
  if (label.length <= 12) return [label];
  const parts = label.split(/[\s/]+/).filter(Boolean);
  if (parts.length > 1) {
    const midpoint = Math.ceil(parts.length / 2);
    return [parts.slice(0, midpoint).join(" / "), parts.slice(midpoint).join(" / ")];
  }
  return [label.slice(0, 12), label.slice(12)];
}

function findZone(id) {
  const terminal = terminals[state.terminal];
  return Object.values(terminal.floors).flatMap((floor) => floor.zones).find((item) => item.id === id);
}

function selectZone(item) {
  state.selectedId = item?.id || null;
  document.querySelectorAll(".plan-zone").forEach((zoneNode) => zoneNode.classList.toggle("active", zoneNode.dataset.zone === state.selectedId));
  const title = document.querySelector("#selectedTitle");
  const description = document.querySelector("#selectedDescription");
  const meta = document.querySelector("#selectedMeta");
  if (!item) {
    title.textContent = "选择一个区域";
    description.textContent = "点击2D机场地图上的区域，可查看中文说明、所在图层和出行提醒。";
    meta.innerHTML = "";
    return;
  }
  title.textContent = item.name;
  description.textContent = item.description;
  meta.innerHTML = `
    <div><dt>类型</dt><dd>${item.type}</dd></div>
    <div><dt>图层</dt><dd>${layers.find(([id]) => id === item.layer)?.[1] || item.layer}</dd></div>
  `;
}

function renderSearch() {
  const terminal = terminals[state.terminal];
  const query = document.querySelector("#mapSearch").value.trim().toLowerCase();
  const items = Object.values(terminal.floors).flatMap((floor) => floor.zones);
  const results = items.filter((item) => !query || `${item.name} ${item.type} ${item.description}`.toLowerCase().includes(query)).slice(0, query ? 8 : 5);
  document.querySelector("#searchResults").innerHTML = results.map((item) => `
    <button class="result-btn" type="button" data-result="${item.id}">
      <strong>${item.name}</strong>${item.type}
    </button>
  `).join("");
  document.querySelectorAll("[data-result]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = findZone(button.dataset.result);
      if (item) selectZone(item);
    });
  });
}

function initControls() {
  document.querySelectorAll("[data-terminal]").forEach((button) => {
    button.addEventListener("click", () => {
      state.terminal = button.dataset.terminal;
      state.floor = 0;
      document.querySelector("#floorRange").value = "0";
      document.querySelectorAll("[data-terminal]").forEach((item) => item.classList.toggle("active", item === button));
      render();
    });
  });

  document.querySelectorAll("[data-view]").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === "2d");
    button.addEventListener("click", () => renderMaps());
  });

  document.querySelector("#resetView")?.addEventListener("click", renderMaps);
  document.querySelector("#floorRange").addEventListener("input", (event) => {
    state.floor = Number(event.target.value);
    renderMaps();
    document.querySelector("#floorLabel").textContent = state.floor === 0 ? "全部楼层" : `${state.floor}层`;
  });

  document.querySelector("#layerToggles").innerHTML = layers.map(([id, label]) => `
    <button class="layer-toggle active" type="button" data-layer="${id}">
      <span>${label}</span><span>显示</span>
    </button>
  `).join("");

  document.querySelector("#layerToggles").addEventListener("click", (event) => {
    const button = event.target.closest("[data-layer]");
    if (!button) return;
    const layer = button.dataset.layer;
    if (state.visibleLayers.has(layer)) state.visibleLayers.delete(layer);
    else state.visibleLayers.add(layer);
    button.classList.toggle("active", state.visibleLayers.has(layer));
    button.querySelector("span:last-child").textContent = state.visibleLayers.has(layer) ? "显示" : "隐藏";
    renderMaps();
  });

  document.querySelector("#mapSearch").addEventListener("input", renderSearch);
}

initControls();
render();
