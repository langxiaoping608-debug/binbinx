import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const layerDefinitions = [
  ["structure", "建筑结构"],
  ["flows", "国际出发 / 到达轨迹"],
  ["departures", "出发 / 值机"],
  ["arrivals", "到达 / 行李"],
  ["immigration", "安检 / 边检"],
  ["gates", "登机口 / 廊桥"],
  ["transport", "交通 / 轨道"],
  ["retail", "商店 / 餐饮"],
  ["services", "服务 / 医疗"]
];

const colors = {
  structure: 0xe8e3d8,
  departures: 0xd9ad61,
  arrivals: 0x3d7f68,
  immigration: 0x7b8798,
  gates: 0x263f38,
  transport: 0x5278b8,
  retail: 0xc68b5f,
  services: 0xa77db8,
  departureFlow: 0xe2a23b,
  arrivalFlow: 0x1f8f77,
  highlight: 0xf6dfad,
  text: "#14201b"
};

const cssLayerColors = {
  structure: "#e8e3d8",
  departures: "#d9ad61",
  arrivals: "#3d7f68",
  immigration: "#7b8798",
  gates: "#263f38",
  transport: "#5278b8",
  retail: "#c68b5f",
  services: "#a77db8"
};

const terminalData = {
  t1: {
    label: "Terminal 1",
    title: "KLIA T1 主航站楼",
    camera: [12, 13, 14],
    flow: [
      "出发：入口 / KLIA Ekspres → 5层出发大厅 → 值机柜台 → 安检 / 边检 → Contact Pier 或 Satellite A → 登机口。",
      "到达：登机口 → 3层边检 → 3层行李提取 → 到达大厅 → 出租车 / Grab / KLIA Ekspres。",
      "转机：抵达廊桥 → 转机安检 → 卫星楼或主楼登机口；以航司和登机牌指示为准。"
    ],
    items: [
      block("t1-building", "T1 主楼", "structure", 0, [0, 0, 0], [9.5, 0.34, 7.2], "航站楼主体", "多层核心空间，连接出发、到达、交通与登机廊桥。"),
      block("t1-level1", "1层：巴士 / 机场交通", "transport", 1, [-3.2, 0.42, -2.2], [3.0, 0.35, 1.7], "地面交通", "长途巴士、停车、接驳和部分地面交通指引。"),
      block("t1-level2", "2层：服务 / 夹层", "services", 2, [-2.8, 1.0, 1.5], [3.2, 0.38, 1.7], "服务", "休息、问询和部分中转服务；具体服务点以现场导视为准。"),
      block("t1-level3", "3层：到达大厅", "arrivals", 3, [0, 1.62, -1.9], [7.5, 0.38, 2.0], "到达", "官方旅客动线显示国际/国内到达、入境和行李提取集中在 Level 3。"),
      block("t1-baggage", "3层：行李提取区", "arrivals", 3, [2.3, 1.68, -0.3], [3.2, 0.42, 1.6], "行李", "到达后先过边检，再进入 Level 3 行李转盘区。"),
      block("t1-imm-arr", "3层：入境边检", "immigration", 3, [-1.4, 1.68, -0.25], [2.0, 0.45, 1.3], "边检", "国际到达旅客在 Level 3 完成护照检查与入境资料核验。"),
      block("t1-level4", "4层：出境 / 商店餐饮", "retail", 4, [1.7, 2.2, 1.35], [4.4, 0.38, 1.85], "商店餐饮", "国际出发旅客完成 Level 5 初始安检后，按官方动线进入 Level 4 出境/海关与候机商业区。"),
      block("t1-imm-dep", "4层：出境边检 / 海关", "immigration", 4, [-1.9, 2.28, 1.3], [2.1, 0.42, 1.3], "出境", "马航 T1 动线显示国际出发的 Immigration / Customs 位于 Level 4 主航站楼。"),
      block("t1-level5", "5层：出发大厅", "departures", 5, [0, 2.82, 0], [8.2, 0.42, 2.4], "出发", "航空公司值机柜台、自助值机、托运和出发入口。"),
      block("t1-checkin", "值机柜台 A-M", "departures", 5, [-2.2, 3.08, 0.35], [3.8, 0.34, 0.9], "值机", "T1 常见值机岛以字母区分，具体柜台以航司通知为准。"),
      block("t1-security", "5层：初始安检", "immigration", 5, [2.2, 3.12, 0.35], [2.3, 0.38, 0.95], "安检", "托运行李后先在 Level 5 完成初始安检，再按国际/国内流程前往后续区域。"),
      block("t1-contact", "Contact Pier：A/B/G/H 登机口", "gates", 5, [0, 2.78, 5.2], [8.2, 0.38, 2.0], "登机口", "主楼连接廊桥区域，常见国内/国际登机口。"),
      block("t1-satellite", "Satellite A：卫星楼国际登机口", "gates", 5, [0, 2.78, 10.2], [7.0, 0.42, 2.5], "卫星楼", "国际航班常用候机与登机区域，需按机场指引换乘。"),
      block("t1-aerotrain", "Aerotrain / 接驳通道", "transport", 5, [0, 2.62, 7.7], [1.2, 0.28, 3.1], "接驳", "连接主航站楼与卫星楼的旅客移动通道；现场以机场运营提示为准。"),
      block("t1-kliaekspres", "KLIA Ekspres 机场快线", "transport", 1, [3.2, 0.48, -3.35], [2.6, 0.42, 0.9], "轨道交通", "前往 KL Sentral 的机场快线/机场中转线入口区域。")
    ],
    flows: {
      departure: {
        name: "T1 国际出发轨迹",
        color: colors.departureFlow,
        points: [
          [3.2, 0.95, -3.35],
          [0, 3.45, -0.9],
          [-2.2, 3.45, 0.35],
          [2.2, 3.55, 0.35],
          [-1.9, 2.7, 1.3],
          [0, 3.15, 5.2],
          [0, 3.15, 10.2]
        ],
        labels: ["交通入口", "5层出发大厅", "值机", "初始安检", "4层出境/海关", "登机廊", "卫星楼登机口"]
      },
      arrival: {
        name: "T1 国际到达轨迹",
        color: colors.arrivalFlow,
        points: [
          [0, 3.15, 10.2],
          [0, 3.15, 5.2],
          [-1.4, 2.1, -0.25],
          [2.3, 2.08, -0.3],
          [0, 2.0, -1.9],
          [3.2, 0.95, -3.35]
        ],
        labels: ["国际登机口", "登机廊", "3层入境边检", "3层行李提取", "到达大厅", "交通出口"]
      }
    }
  },
  t2: {
    label: "Terminal 2",
    title: "KLIA T2 低成本航站楼",
    camera: [13, 12, 15],
    flow: [
      "出发：Gateway@klia2 / 交通层 → 值机 S-Z → 安检 → J/K/L/P/Q 登机廊 → 登机口。",
      "到达：登机廊 → 入境或国内到达 → 行李提取 → Gateway@klia2 → 巴士 / 快线 / Grab。",
      "购物：Gateway@klia2 与主楼商业区连接紧密，但赶飞机时不要在商业区停留过久。"
    ],
    items: [
      block("t2-main", "T2 主楼", "structure", 0, [0, 0, 0], [9.8, 0.34, 6.6], "航站楼主体", "低成本航司常用航站楼，连接 Gateway@klia2 商业与交通中心。"),
      block("t2-gateway", "Gateway@klia2 商业 / 交通中心", "retail", 1, [-3.5, 0.62, -3.2], [4.3, 0.58, 1.8], "商业交通", "商店、餐饮、酒店、巴士、出租车和机场快线衔接区域。"),
      block("t2-transport", "巴士 / 出租车 / KLIA Ekspres", "transport", 1, [2.4, 0.62, -3.25], [3.4, 0.5, 1.6], "交通", "到市区或其他城市的交通衔接点。"),
      block("t2-arrival", "到达与行李提取", "arrivals", 2, [0, 1.2, -1.45], [6.8, 0.45, 1.8], "到达", "到达旅客完成入境/国内到达后进入行李区。"),
      block("t2-checkin", "值机 S-Z", "departures", 3, [-1.6, 2.05, 0.25], [5.6, 0.48, 1.7], "值机", "T2 值机柜台常以 S-Z 行标识，具体以航司显示屏为准。"),
      block("t2-security", "安检 / 出境", "immigration", 3, [2.8, 2.15, 0.3], [2.1, 0.5, 1.35], "安检", "值机托运后进入安全检查与国际出境流程。"),
      block("t2-pier-jk", "J / K 国内登机廊", "gates", 3, [-4.4, 2.08, 4.2], [2.2, 0.45, 4.2], "国内登机口", "国内航班常见登机廊，实际登机口以登机牌为准。"),
      block("t2-pier-l", "L 登机廊", "gates", 3, [0, 2.1, 4.5], [2.2, 0.45, 4.8], "登机口", "T2 主楼连接登机廊之一。"),
      block("t2-pier-pq", "P / Q 国际登机廊", "gates", 3, [4.2, 2.08, 4.25], [2.4, 0.45, 4.6], "国际登机口", "部分国际低成本航班登机廊，步行距离可能较长。"),
      block("t2-skybridge", "Skybridge 天桥", "transport", 3, [1.6, 2.28, 6.9], [4.8, 0.3, 0.8], "天桥", "连接主楼与部分登机廊的高架步行通道。"),
      block("t2-services", "服务 / 祈祷室 / 医疗", "services", 2, [3.5, 1.34, 1.75], [2.2, 0.45, 1.3], "服务", "问询、祈祷室、医疗和旅客协助区域。")
    ],
    flows: {
      departure: {
        name: "T2 国际出发轨迹",
        color: colors.departureFlow,
        points: [
          [2.4, 1.05, -3.25],
          [-3.5, 1.05, -3.2],
          [-1.6, 2.55, 0.25],
          [2.8, 2.7, 0.3],
          [1.6, 2.85, 6.9],
          [4.2, 2.75, 4.25]
        ],
        labels: ["交通层", "Gateway 商业/交通", "值机 S-Z", "安检/出境", "Skybridge 天桥", "P/Q 国际登机廊"]
      },
      arrival: {
        name: "T2 国际到达轨迹",
        color: colors.arrivalFlow,
        points: [
          [4.2, 2.75, 4.25],
          [1.6, 2.85, 6.9],
          [0, 1.65, -1.45],
          [-3.5, 1.05, -3.2],
          [2.4, 1.05, -3.25]
        ],
        labels: ["国际登机廊", "Skybridge / 步行通道", "到达与行李提取", "Gateway 出口", "交通出口"]
      }
    }
  }
};

const schematicLayouts = {
  t1: {
    5: {
      title: "T1 5层 出发 / 登机平面",
      note: "主航站楼出发大厅连接 Contact Pier 与 Satellite A，适合看值机、安检、登机方向。",
      zones: [
        area("t1-level5", 170, 150, 520, 110, "5层 出发大厅", "hall"),
        area("t1-checkin", 205, 175, 230, 55, "值机柜台 A-M"),
        area("t1-security", 470, 175, 145, 55, "初始安检"),
        area("t1-contact", 270, 300, 420, 64, "Contact Pier A/B/G/H"),
        area("t1-aerotrain", 705, 190, 95, 125, "Aerotrain 接驳"),
        area("t1-satellite", 820, 145, 130, 170, "Satellite A 国际登机口", "satellite")
      ],
      routes: [
        route([[70, 205], [170, 205], [205, 205], [470, 205], [542, 205], [480, 332], [705, 252], [820, 230]], "departure")
      ]
    },
    4: {
      title: "T1 4层 出境 / 商业平面",
      note: "国际出发完成初始安检后，下到 4层经过出境边检与海关，再进入商业候机区。",
      zones: [
        area("t1-imm-dep", 230, 175, 220, 70, "出境边检 / 海关"),
        area("t1-level4", 520, 155, 285, 110, "商店餐饮 / 候机商业区", "wide")
      ],
      routes: [
        route([[110, 210], [230, 210], [450, 210], [520, 210], [805, 210]], "departure")
      ]
    },
    3: {
      title: "T1 3层 到达 / 行李平面",
      note: "到达旅客从登机廊进入 3层，依次经过入境边检、行李提取和到达大厅。",
      zones: [
        area("t1-imm-arr", 210, 170, 170, 70, "入境边检"),
        area("t1-baggage", 420, 150, 210, 110, "行李提取区"),
        area("t1-level3", 670, 145, 230, 120, "到达大厅", "wide")
      ],
      routes: [
        route([[80, 205], [210, 205], [380, 205], [420, 205], [630, 205], [670, 205], [900, 205]], "arrival")
      ]
    },
    2: {
      title: "T1 2层 服务 / 夹层平面",
      note: "夹层以问询、休息、中转辅助服务为主，具体柜台以现场导视为准。",
      zones: [
        area("t1-level2", 315, 150, 330, 120, "服务 / 夹层 / 中转辅助", "wide")
      ],
      routes: []
    },
    1: {
      title: "T1 1层 地面交通平面",
      note: "地面交通层连接巴士、停车、接驳与 KLIA Ekspres 机场快线入口。",
      zones: [
        area("t1-level1", 185, 155, 265, 105, "巴士 / 机场交通"),
        area("t1-kliaekspres", 635, 155, 225, 105, "KLIA Ekspres 机场快线")
      ],
      routes: [
        route([[70, 208], [185, 208], [450, 208], [635, 208], [860, 208]], "transport")
      ]
    }
  },
  t2: {
    3: {
      title: "T2 3层 出发 / 登机廊平面",
      note: "低成本航站楼出发层包含值机 S-Z、安检出境、J/K/L/P/Q 登机廊与 Skybridge。",
      zones: [
        area("t2-checkin", 145, 150, 250, 95, "值机 S-Z"),
        area("t2-security", 430, 165, 145, 65, "安检 / 出境"),
        area("t2-pier-jk", 120, 300, 170, 70, "J / K 国内登机廊"),
        area("t2-pier-l", 405, 300, 170, 70, "L 登机廊"),
        area("t2-skybridge", 610, 225, 210, 45, "Skybridge 天桥"),
        area("t2-pier-pq", 745, 300, 185, 70, "P / Q 国际登机廊")
      ],
      routes: [
        route([[75, 198], [145, 198], [395, 198], [430, 198], [575, 198], [715, 248], [835, 300]], "departure")
      ]
    },
    2: {
      title: "T2 2层 到达 / 服务平面",
      note: "到达层集中行李提取、到达通道以及旅客服务点。",
      zones: [
        area("t2-arrival", 210, 150, 360, 110, "到达与行李提取", "wide"),
        area("t2-services", 650, 165, 170, 80, "服务 / 医疗 / 祈祷室")
      ],
      routes: [
        route([[75, 205], [210, 205], [570, 205], [650, 205], [880, 205]], "arrival")
      ]
    },
    1: {
      title: "T2 1层 Gateway / 交通平面",
      note: "Gateway@klia2 是商业与交通衔接区，可换乘巴士、出租车、Grab 与 KLIA Ekspres。",
      zones: [
        area("t2-gateway", 170, 150, 310, 110, "Gateway@klia2 商业 / 交通中心", "wide"),
        area("t2-transport", 585, 155, 250, 100, "巴士 / 出租车 / KLIA Ekspres")
      ],
      routes: [
        route([[80, 205], [170, 205], [480, 205], [585, 205], [835, 205]], "transport")
      ]
    }
  }
};

function area(id, x, y, width, height, label, variant = "standard") {
  return { id, x, y, width, height, label, variant };
}

function route(points, type) {
  return { points, type };
}

function block(id, name, layer, floor, position, size, type, description) {
  return { id, name, layer, floor, position, size, type, description };
}

const state = {
  terminal: "t1",
  view: "3d",
  floor: 0,
  visibleLayers: new Set(layerDefinitions.map(([id]) => id)),
  selectedId: null
};

const container = document.querySelector("#airportCanvas");
const layerDiagram = document.querySelector("#layerDiagram");
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf7f8f4);

const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.target.set(0, 1.8, 2.5);
controls.maxDistance = 38;
controls.minDistance = 7;

const world = new THREE.Group();
const labelGroup = new THREE.Group();
const flowGroup = new THREE.Group();
scene.add(world, flowGroup, labelGroup);

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const interactables = [];

const ambient = new THREE.HemisphereLight(0xffffff, 0xb8c8bd, 2.5);
scene.add(ambient);

const sun = new THREE.DirectionalLight(0xffffff, 3.2);
sun.position.set(9, 14, 8);
sun.castShadow = true;
scene.add(sun);

const grid = new THREE.GridHelper(22, 22, 0xd1d8d2, 0xe5e9e5);
grid.position.y = -0.02;
scene.add(grid);

initControls();
renderTerminal();
resize();
animate();

function initControls() {
  document.querySelectorAll("[data-terminal]").forEach((button) => {
    button.addEventListener("click", () => {
      state.terminal = button.dataset.terminal;
      state.floor = 0;
      document.querySelector("#floorRange").value = "0";
      document.querySelectorAll("[data-terminal]").forEach((item) => item.classList.toggle("active", item === button));
      renderTerminal();
    });
  });

  document.querySelector("#resetView").addEventListener("click", resetCamera);

  document.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => {
      state.view = button.dataset.view;
      document.querySelectorAll("[data-view]").forEach((item) => item.classList.toggle("active", item === button));
      container.classList.toggle("hidden", state.view !== "3d");
      layerDiagram.classList.toggle("hidden", state.view !== "2d");
      if (state.view === "3d") resize();
      renderLayerDiagram();
    });
  });

  document.querySelector("#floorRange").addEventListener("input", (event) => {
    state.floor = Number(event.target.value);
    updateVisibility();
  });

  const layerToggles = document.querySelector("#layerToggles");
  layerToggles.innerHTML = layerDefinitions.map(([id, label]) => `
    <button class="layer-toggle active" type="button" data-layer="${id}">
      <span>${label}</span><i class="fa-solid fa-eye"></i>
    </button>
  `).join("");

  layerToggles.addEventListener("click", (event) => {
    const button = event.target.closest("[data-layer]");
    if (!button) return;
    const layer = button.dataset.layer;
    if (state.visibleLayers.has(layer)) state.visibleLayers.delete(layer);
    else state.visibleLayers.add(layer);
    button.classList.toggle("active", state.visibleLayers.has(layer));
    button.querySelector("i").className = state.visibleLayers.has(layer) ? "fa-solid fa-eye" : "fa-solid fa-eye-slash";
    updateVisibility();
  });

  document.querySelector("#mapSearch").addEventListener("input", renderSearch);
  renderer.domElement.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("resize", resize);
}

function renderTerminal() {
  clearGroup(world);
  clearGroup(flowGroup);
  clearGroup(labelGroup);
  interactables.length = 0;
  state.selectedId = null;

  const terminal = terminalData[state.terminal];
  document.querySelector("#activeTerminalLabel").textContent = terminal.label;
  document.querySelector("#activeTerminalTitle").textContent = terminal.title;
  document.querySelector("#flowList").innerHTML = terminal.flow.map((item) => `<li>${item}</li>`).join("");
  document.querySelector("#floorLabel").textContent = "全部楼层";

  terminal.items.forEach((item) => addBlock(item));
  addFlows(terminal.flows);
  addVerticalCores();
  resetCamera();
  updateVisibility();
  renderLayerDiagram();
  selectItem(null);
  renderSearch();
}

function addBlock(item) {
  const geometry = new THREE.BoxGeometry(item.size[0], item.size[1], item.size[2]);
  const material = new THREE.MeshStandardMaterial({
    color: colors[item.layer] || colors.structure,
    roughness: 0.58,
    metalness: 0.04,
    transparent: true,
    opacity: item.layer === "structure" ? 0.58 : 0.9
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...item.position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.userData = item;
  world.add(mesh);
  interactables.push(mesh);

  const edge = new THREE.LineSegments(
    new THREE.EdgesGeometry(geometry),
    new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.56 })
  );
  edge.position.copy(mesh.position);
  edge.userData.parentId = item.id;
  world.add(edge);

  const label = makeLabel(item.name);
  label.position.set(item.position[0], item.position[1] + item.size[1] / 2 + 0.28, item.position[2]);
  label.userData = { layer: item.layer, floor: item.floor, parentId: item.id };
  labelGroup.add(label);
}

function addFlows(flows) {
  addFlowLine(flows.departure, "国际出发");
  addFlowLine(flows.arrival, "国际到达");
}

function addFlowLine(flow, labelPrefix) {
  const points = flow.points.map((point) => new THREE.Vector3(...point));
  const material = new THREE.LineBasicMaterial({
    color: flow.color,
    linewidth: 4,
    transparent: true,
    opacity: 0.95
  });
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), material);
  line.userData = { layer: "flows", floor: 0, flow: true };
  flowGroup.add(line);

  points.forEach((point, index) => {
    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(index === 0 || index === points.length - 1 ? 0.18 : 0.13, 20, 20),
      new THREE.MeshStandardMaterial({ color: flow.color, roughness: 0.35 })
    );
    dot.position.copy(point);
    dot.userData = { layer: "flows", floor: 0, flow: true };
    flowGroup.add(dot);

    if (index < points.length - 1) addArrow(points[index], points[index + 1], flow.color);

    const label = makeLabel(`${labelPrefix} ${index + 1}. ${flow.labels[index]}`);
    label.position.set(point.x, point.y + 0.55, point.z);
    label.scale.set(2.5, 0.52, 1);
    label.userData = { layer: "flows", floor: 0, flow: true };
    labelGroup.add(label);
  });
}

function addArrow(from, to, color) {
  const direction = new THREE.Vector3().subVectors(to, from);
  const length = direction.length();
  if (length < 0.4) return;
  const position = new THREE.Vector3().copy(from).add(direction.multiplyScalar(0.72));
  const arrowDirection = new THREE.Vector3().subVectors(to, from).normalize();
  const arrow = new THREE.ArrowHelper(arrowDirection, position, 0.72, color, 0.28, 0.18);
  arrow.userData = { layer: "flows", floor: 0, flow: true };
  flowGroup.add(arrow);
}

function addVerticalCores() {
  const coreMaterial = new THREE.MeshStandardMaterial({ color: 0x174f45, roughness: 0.42, metalness: 0.08 });
  [[-4.7, 1.55, -2.9], [4.7, 1.55, -2.9], [-4.7, 1.55, 3.2], [4.7, 1.55, 3.2]].forEach((position) => {
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 3.1, 18), coreMaterial);
    core.position.set(...position);
    core.castShadow = true;
    world.add(core);
  });
}

function makeLabel(text) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  const ratio = 2;
  canvas.width = 420 * ratio;
  canvas.height = 88 * ratio;
  context.scale(ratio, ratio);
  context.fillStyle = "rgba(255,255,255,0.92)";
  roundRect(context, 8, 10, 404, 58, 8);
  context.fill();
  context.strokeStyle = "rgba(189,149,85,0.72)";
  context.lineWidth = 1;
  context.stroke();
  context.fillStyle = colors.text;
  context.font = "700 23px Microsoft YaHei, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(text, 210, 39, 370);
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true }));
  sprite.scale.set(2.8, 0.58, 1);
  return sprite;
}

function roundRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.arcTo(x + width, y, x + width, y + height, radius);
  context.arcTo(x + width, y + height, x, y + height, radius);
  context.arcTo(x, y + height, x, y, radius);
  context.arcTo(x, y, x + width, y, radius);
  context.closePath();
}

function updateVisibility() {
  const floorLabel = document.querySelector("#floorLabel");
  floorLabel.textContent = state.floor === 0 ? "全部楼层" : `${state.floor}层`;

  [...world.children, ...flowGroup.children, ...labelGroup.children].forEach((object) => {
    const data = object.userData || {};
    const item = data.layer ? data : terminalData[state.terminal].items.find((entry) => entry.id === data.parentId);
    if (!item) return;
    const layerVisible = state.visibleLayers.has(item.layer);
    const floorVisible = state.floor === 0 || item.floor === 0 || item.floor === state.floor;
    object.visible = layerVisible && floorVisible;
  });

  renderLayerDiagram();
}

function resetCamera() {
  const terminal = terminalData[state.terminal];
  camera.position.set(...terminal.camera);
  controls.target.set(0, 1.8, 2.8);
  controls.update();
}

function selectItem(item) {
  terminalData[state.terminal].items.forEach((entry) => {
    const mesh = interactables.find((candidate) => candidate.userData.id === entry.id);
    if (!mesh) return;
    mesh.material.emissive = new THREE.Color(entry.id === item?.id ? 0x5a421d : 0x000000);
    mesh.material.emissiveIntensity = entry.id === item?.id ? 0.28 : 0;
  });

  const title = document.querySelector("#selectedTitle");
  const description = document.querySelector("#selectedDescription");
  const meta = document.querySelector("#selectedMeta");
  if (!item) {
    title.textContent = "选择一个区域";
    description.textContent = "点击 3D 地图上的区域，可查看该区域的中文说明、所在楼层和出行提醒。";
    meta.innerHTML = "";
    state.selectedId = null;
    renderLayerDiagram();
    return;
  }

  state.selectedId = item.id;
  title.textContent = item.name;
  description.textContent = item.description;
  meta.innerHTML = `
    <div><dt>类型</dt><dd>${item.type}</dd></div>
    <div><dt>楼层</dt><dd>${item.floor === 0 ? "多层 / 结构" : `${item.floor}层`}</dd></div>
    <div><dt>图层</dt><dd>${layerDefinitions.find(([id]) => id === item.layer)?.[1] || item.layer}</dd></div>
  `;
  renderLayerDiagram();
}

function renderLayerDiagram() {
  if (!layerDiagram) return;
  const terminal = terminalData[state.terminal];
  const layout = schematicLayouts[state.terminal];
  const floors = Object.keys(layout)
    .map(Number)
    .filter((floor) => state.floor === 0 || floor === state.floor)
    .sort((a, b) => b - a);
  const departureColor = `#${colors.departureFlow.toString(16).padStart(6, "0")}`;
  const arrivalColor = `#${colors.arrivalFlow.toString(16).padStart(6, "0")}`;

  layerDiagram.innerHTML = `
    <div class="diagram-board">
      <div class="diagram-note">
        <span><strong>${terminal.title}</strong> 2D机场地图：按楼层显示航站楼轮廓、主厅、登机廊、交通入口和旅客动线。</span>
        <span>${state.floor === 0 ? "当前：全部楼层" : `当前：仅看${state.floor}层`}</span>
      </div>
      <div class="diagram-flow">
        <span class="flow-chip" style="color:${departureColor}">橙色动线：国际出发</span>
        <span class="flow-chip" style="color:${arrivalColor}">绿色动线：国际到达</span>
      </div>
      ${floors.length ? floors.map((floor) => renderFloorMap(floor, layout[floor], terminal)).join("") : `
        <div class="diagram-note"><strong>暂无可显示区域</strong><span>请打开左侧图层开关，或把楼层滑块调回“全部楼层”。</span></div>
      `}
    </div>
  `;

  layerDiagram.querySelectorAll("[data-diagram-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = terminal.items.find((entry) => entry.id === button.dataset.diagramId);
      if (item) selectItem(item);
    });
  });
}

function renderFloorMap(floor, floorLayout, terminal) {
  const zones = floorLayout.zones
    .map((zone) => ({ ...zone, item: terminal.items.find((item) => item.id === zone.id) }))
    .filter((zone) => zone.item && state.visibleLayers.has(zone.item.layer));
  return `
    <section class="floor-map-card" aria-label="${floor}层机场地图">
      <div class="floor-map-header">
        <div class="floor-badge"><strong>${floor}F</strong><span>${floor}层</span></div>
        <div>
          <h3>${floorLayout.title}</h3>
          <p>${floorLayout.note}</p>
        </div>
      </div>
      <div class="airport-plan-wrap">
        ${renderAirportPlanSvg(floorLayout, zones)}
      </div>
    </section>
  `;
}

function renderAirportPlanSvg(floorLayout, zones) {
  return `
    <svg class="airport-plan" viewBox="0 0 1000 430" role="img" aria-label="${floorLayout.title}">
      <defs>
        <marker id="arrow-departure" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
          <path d="M0,0 L8,3 L0,6 Z" fill="#e2a23b"></path>
        </marker>
        <marker id="arrow-arrival" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
          <path d="M0,0 L8,3 L0,6 Z" fill="#1f8f77"></path>
        </marker>
        <marker id="arrow-transport" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
          <path d="M0,0 L8,3 L0,6 Z" fill="#5278b8"></path>
        </marker>
      </defs>
      <rect class="plan-site" x="35" y="55" width="930" height="325" rx="34"></rect>
      <path class="plan-curb" d="M60 385 H940"></path>
      <path class="plan-corridor" d="M95 215 H910"></path>
      ${floorLayout.routes.map(renderPlanRoute).join("")}
      ${zones.map(renderPlanZone).join("")}
      <text class="plan-label-small" x="72" y="405">入口 / 出口 / 交通衔接</text>
      <text class="plan-label-small" x="835" y="405">登机廊 / 到达方向</text>
    </svg>
  `;
}

function renderPlanRoute(item) {
  const colorClass = item.type === "arrival" ? "arrival" : item.type === "transport" ? "transport" : "departure";
  const marker = item.type === "arrival" ? "arrow-arrival" : item.type === "transport" ? "arrow-transport" : "arrow-departure";
  const points = item.points.map((point) => point.join(",")).join(" ");
  return `<polyline class="plan-route ${colorClass}" points="${points}" marker-end="url(#${marker})"></polyline>`;
}

function renderPlanZone(zone) {
  const color = cssLayerColors[zone.item.layer] || cssLayerColors.structure;
  const textClass = ["gates", "transport"].includes(zone.item.layer) ? " light" : "";
  const active = zone.item.id === state.selectedId ? " active" : "";
  const labelLines = splitLabel(zone.label);
  return `
    <g class="plan-zone${active}" data-diagram-id="${zone.id}" tabindex="0" role="button" aria-label="${zone.label}">
      <rect x="${zone.x}" y="${zone.y}" width="${zone.width}" height="${zone.height}" rx="${zone.variant === "satellite" ? 26 : 12}" fill="${color}"></rect>
      <text class="plan-zone-text${textClass}" x="${zone.x + zone.width / 2}" y="${zone.y + zone.height / 2 - (labelLines.length - 1) * 9}">
        ${labelLines.map((line, index) => `<tspan x="${zone.x + zone.width / 2}" dy="${index === 0 ? 0 : 20}">${line}</tspan>`).join("")}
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

function renderSearch() {
  const query = document.querySelector("#mapSearch").value.trim().toLowerCase();
  const results = terminalData[state.terminal].items
    .filter((item) => !query || `${item.name} ${item.type} ${item.description}`.toLowerCase().includes(query))
    .slice(0, query ? 6 : 4);

  document.querySelector("#searchResults").innerHTML = results.map((item) => `
    <button class="result-btn" type="button" data-id="${item.id}">
      <strong>${item.name}</strong>
      ${item.floor === 0 ? "多层" : `${item.floor}层`} · ${item.type}
    </button>
  `).join("");

  document.querySelectorAll("[data-id]").forEach((button) => {
    button.addEventListener("click", () => focusItem(button.dataset.id));
  });
}

function focusItem(id) {
  const mesh = interactables.find((item) => item.userData.id === id);
  if (!mesh) return;
  const item = mesh.userData;
  state.floor = 0;
  document.querySelector("#floorRange").value = "0";
  updateVisibility();
  selectItem(item);
  controls.target.copy(mesh.position);
  camera.position.set(mesh.position.x + 6, mesh.position.y + 5, mesh.position.z + 7);
  controls.update();
}

function onPointerDown(event) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hit = raycaster.intersectObjects(interactables.filter((item) => item.visible), false)[0];
  if (hit) selectItem(hit.object.userData);
}

function resize() {
  const { clientWidth, clientHeight } = container;
  renderer.setSize(clientWidth, clientHeight);
  camera.aspect = clientWidth / clientHeight;
  camera.updateProjectionMatrix();
}

function animate() {
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

function clearGroup(group) {
  while (group.children.length) {
    const object = group.children.pop();
    object.geometry?.dispose();
    object.material?.map?.dispose();
    object.material?.dispose();
  }
}
