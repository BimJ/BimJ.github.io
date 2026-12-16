
// ==================== DATA MODEL ====================
const CABLE_PRESETS = [
  { label: 'FQ 3G1,5', area: 1.5, cores: 3 },
  { label: 'FQ 3G2,5', area: 2.5, cores: 3 },
  { label: 'EQLQ 3G1,5', area: 1.5, cores: 3 },
  { label: 'EQLQ 3G2,5', area: 2.5, cores: 3 },
  { label: 'EQLQ 5G1,5', area: 1.5, cores: 5 },
  { label: 'EQLQ 5G2,5', area: 2.5, cores: 5 },
  { label: 'N1XV 5G4', area: 4.0, cores: 5 },
  { label: 'N1XV 5G6', area: 6.0, cores: 5 },
  { label: 'N1XV 5G10', area: 10.0, cores: 5 }
];

const DATA_CABLE_PRESETS = [
  { id: 'cat5', label: 'Cat 5', speed: '100 Mbit/s', bandwidth: '100 MHz', use: 'Föråldrad standard, används sällan idag', warningLimitM: 100 },
  { id: 'cat5e', label: 'Cat 5e', speed: '1 Gbit/s', bandwidth: '100 MHz', use: 'Äldre hemnätverk, normalt surfande', warningLimitM: 100 },
  { id: 'cat6', label: 'Cat 6', speed: '1 Gbit/s (10 Gbit/s upp till 55 m)', bandwidth: '250 MHz', use: 'Standard i moderna hem och kontor', warningLimitM: 55 },
  { id: 'cat6a', label: 'Cat 6a', speed: '10 Gbit/s upp till 100 m', bandwidth: '500 MHz', use: 'Framtidssäkrade hemnätverk, kontor och spelriggar', warningLimitM: 100 },
  { id: 'cat7', label: 'Cat 7', speed: '10 Gbit/s upp till 100 m', bandwidth: '600 MHz', use: 'Datacenter och miljöer med mycket störningar', warningLimitM: 100 },
  { id: 'cat8', label: 'Cat 8', speed: '25–40 Gbit/s upp till 30 m', bandwidth: '2000 MHz', use: 'Serverhallar och korta avstånd mellan switchar', warningLimitM: 30 }
];

const FLOORPLAN_LOAD_DEFAULTS = {
  socket1: { value: 1000 },
  socket2: { value: 1500 },
  socket_protected: { value: 1000 },
  perilex: { value: 11000, phase: '3-fas' },
  outdoor_socket: { value: 1000 },
  stove: { value: 11000, phase: '3-fas' },
  washing_machine: { value: 2300 },
  tumble_dryer: { value: 2500 },
  dishwasher: { value: 1800 },
  light: { value: 50 },
  ceiling_light: { value: 30 },
  spotlight: { value: 10 },
  wall_light: { value: 15 },
  emergency_light: { value: 10 },
  heat: { value: 1000 },
  thermostat: { value: 2 },
  motion_sensor: { value: 2 },
  twilight_relay: { value: 2 },
  smoke: { value: 1 }
};

const ELECTRICAL_GROUP_TYPES = new Set(['MCB1', 'MCB3', 'RCBO']);
const RCD_CHILD_TYPES = ELECTRICAL_GROUP_TYPES;
const FLOORPLAN_PHASES = ['L1', 'L2', 'L3', '3-fas'];
const GRID_PX = 20;
const HALF_GRID_PX = 10;
const FLOORPLAN_SYMBOL_SCALE = 0.5;
const FLOORPLAN_LARGE_SYMBOLS = new Set([
  'door', 'sliding_door', 'garage_door', 'patio_door', 'window', 'stair',
  'washing_machine', 'tumble_dryer', 'dishwasher', 'stove',
  'ceiling_light', 'spotlight', 'wall_light', 'emergency_light',
  'smoke', 'thermostat', 'motion_sensor', 'twilight_relay',
  'data', 'data_double', 'fiber', 'tv', 'patchpanel',
  'network_switch', 'router', 'wifi_ap', 'rack'
]);
function getFloorplanSymbolScale(sym) {
  return FLOORPLAN_LARGE_SYMBOLS.has(sym) ? 0.75 : FLOORPLAN_SYMBOL_SCALE;
}
const FLOORPLAN_SYMBOL_HIT_RADII = { door: 56, patio_door: 39, stair: 26 };
const LOAD_WARNING_LIST_EXPANDED = {
  balanceLoadWarnings: false,
  floorplanLoadWarnings: false
};
const documentView = { zoom: 1, offsetX: 0, offsetY: 0 };
let documentPan = null;
const documentPointers = new Map();
let documentPinch = null;

// Symbols that magnetically snap flush against the inside face of walls
const WALL_MOUNTED_SYMS = new Set([
  'board', 'socket1', 'socket2', 'socket_protected', 'perilex',
  'switch1', 'switch_crown', 'switch_stair', 'switch_double_stair',
  'switch_cross', 'dimmer', 'data', 'fiber', 'patchpanel',
  'outdoor_socket', 'stove', 'washing_machine', 'tumble_dryer', 'dishwasher', 'wall_light', 'motion_sensor',
  'twilight_relay', 'thermostat', 'sub_board', 'main_switch', 'rcd',
  'data_double', 'tv', 'network_switch', 'router', 'wifi_ap', 'rack'
]);
const WALL_ALIGNED_SYMS = new Set([
  'board', 'data', 'patchpanel', 'data_double', 'tv',
  'network_switch', 'router', 'wifi_ap', 'rack'
]);
// Socket glyphs use the opposite local axis from the other wall-mounted symbols.
const WALL_SOCKET_SYMS = new Set([
  'socket1', 'socket2', 'socket_protected', 'perilex', 'fiber',
  'outdoor_socket', 'stove', 'washing_machine', 'tumble_dryer', 'dishwasher', 'data_double', 'tv'
]);
const POE_CAPABLE_SYMS = new Set(['network_switch', 'router', 'wifi_ap', 'rack']);
const DOOR_SYMS = new Set(['door', 'sliding_door', 'garage_door', 'patio_door']);
const BUILDING_SYMS = new Set([...DOOR_SYMS, 'window', 'stair']);
const TELE_DATA_SYMS = new Set([
  'data', 'data_double', 'fiber', 'patchpanel', 'tv',
  'network_switch', 'router', 'wifi_ap', 'rack'
]);

const FLOORPLAN_LAYER_DEFINITIONS = [
  {
    id: 'building',
    label: 'Bygg',
    tools: [
      { id: 'wall', label: 'Vägg/stomme' },
      { id: 'sym:door', label: '🚪 Dörr' },
      { id: 'sym:sliding_door', label: 'Skjutdörr' },
      { id: 'sym:garage_door', label: 'Garageport' },
      { id: 'sym:patio_door', label: 'Altandörr' },
      { id: 'sym:window', label: '🪟 Fönster' },
      { id: 'sym:stair', label: 'Trappa' },
      { id: 'freehand', label: '✎ Frihand' },
      { id: 'text', label: 'T Text' }
    ]
  },
  {
    id: 'power',
    label: 'Elkraft',
    tools: [
      { id: 'wire', label: '〰 Kraftkabel (Grupp)' },
      { id: 'sym:board', label: 'Elcentral' },
      { id: 'sym:socket1', label: 'Jordat uttag' },
      { id: 'sym:socket2', label: 'Jordat multipelt uttag (två)' },
      { id: 'sym:socket_protected', label: 'Jordat och petskyddat uttag' },
      { id: 'sym:perilex', label: '3-fas/Perilex' },
      { id: 'sym:outdoor_socket', label: 'Utomhusuttag IP44' },
      { id: 'sym:stove', label: 'Spis-/ugnanslutning' },
      { id: 'sym:washing_machine', label: 'Tvättmaskin' },
      { id: 'sym:tumble_dryer', label: 'Torktumlare' },
      { id: 'sym:dishwasher', label: 'Diskmaskin' },
      { id: 'sym:switch1', label: 'Enpolig strömställare' },
      { id: 'sym:switch_crown', label: 'Kronströmställare' },
      { id: 'sym:switch_stair', label: 'Trappomkopplare' },
      { id: 'sym:switch_double_stair', label: 'Dubbel trappomkopplare' },
      { id: 'sym:switch_cross', label: 'Korsomkopplare' },
      { id: 'sym:dimmer', label: 'Dimmer' },
      { id: 'sym:light', label: 'Lamputtag' },
      { id: 'sym:ceiling_light', label: 'Takarmatur / plafond' },
      { id: 'sym:spotlight', label: 'Spotlight / downlight' },
      { id: 'sym:wall_light', label: 'Väggarmatur' },
      { id: 'sym:emergency_light', label: 'Nödbelysning' },
      { id: 'sym:heat', label: 'Golvvärme' },
      { id: 'sym:thermostat', label: 'Termostat' },
      { id: 'sym:motion_sensor', label: 'Rörelse-/närvarogivare' },
      { id: 'sym:twilight_relay', label: 'Skymningsrelä' },
      { id: 'sym:sub_board', label: 'Undercentral' },
      { id: 'sym:main_switch', label: 'Huvudbrytare' },
      { id: 'sym:rcd', label: 'Jordfelsbrytare' },
      { id: 'sym:smoke', label: 'Brandvarnare' }
    ]
  },
  {
    id: 'tele-data',
    label: 'Tele & Data',
    tools: [
      { id: 'data-wire', label: '〰 Datakabel' },
      { id: 'sym:data', label: 'Nätverksuttag' },
      { id: 'sym:data_double', label: 'Dubbelt nätverksuttag (RJ45)' },
      { id: 'sym:fiber', label: 'Fiberuttag' },
      { id: 'sym:tv', label: 'TV-/antennuttag (koax)' },
      { id: 'sym:patchpanel', label: 'Patchpanel' },
      { id: 'sym:network_switch', label: 'Switch' },
      { id: 'sym:router', label: 'Router / brandvägg' },
      { id: 'sym:wifi_ap', label: 'WiFi-accesspunkt (AP)' },
      { id: 'sym:rack', label: 'Dataskåp / rack' }
    ]
  }
];

function createFloorplanLayers() {
  return FLOORPLAN_LAYER_DEFINITIONS.map(layer => ({
    id: layer.id,
    label: layer.label,
    visible: true,
    tools: layer.tools.map(tool => ({ ...tool }))
  }));
}

let state = {
  activeView: 'singleline',
  meta: {
    projName: 'Nytt projekt',
    boardName: 'C1 — Elcentral',
    companyName: '',
    authorName: '',
    sysVolt: 230,
    mainFuse: 20,
    zPre: 280, // mOhm
    ik3: 0.82, // kA
    ik3AutoSync: true
  },
  modules: [
    { id: 'm1', type: 'MAIN', nr: 'Q0', rating: 40, char: '-', phase: '3-fas', cable: '-', area: 6, length: 0, autoLen: false, install: 'C', power: 0, desc: 'Huvudbrytare' }
  ],
  floorplan: {
    tool: 'hand',
    activeLayerId: 'building',
    layers: createFloorplanLayers(),
    activeGroup: '1',
    showWallDimensions: true,
    dataCableName: 'Datakabel 1',
    dataCableType: 'cat6',
    dataCablePoe: false,
    networkDevicePoe: false,
    globalCoincidenceFactor: 0.6,
    loadWarningsEnabled: true,
    loadWarningThreshold: 80,
    metersPerGrid: 0.5,
    view: { zoom: 1, offsetX: 0, offsetY: 0 },
    wallSnap: true,
    background: null,
    items: []
  }
};

let savedProjectSnapshot = '';

function serializeProjectState() {
  return JSON.stringify(state, null, 2);
}

function hasUnsavedProjectChanges() {
  return Boolean(savedProjectSnapshot) && serializeProjectState() !== savedProjectSnapshot;
}

function getFloorplanLayer(layerId) {
  return state.floorplan.layers.find(layer => layer.id === layerId) || null;
}

function getDataCablePreset(typeId) {
  return DATA_CABLE_PRESETS.find(preset => preset.id === typeId) || DATA_CABLE_PRESETS.find(preset => preset.id === 'cat6');
}

function getElectricalGroups() {
  return (Array.isArray(state.modules) ? state.modules : [])
    .filter(module => ELECTRICAL_GROUP_TYPES.has(module.type));
}

function getElectricalGroup(groupId) {
  return getElectricalGroups().find(module => String(module.nr) === String(groupId)) || null;
}

function getActiveElectricalGroup() {
  return getElectricalGroup(state.floorplan.activeGroup);
}

function getRcdModules() {
  return (Array.isArray(state.modules) ? state.modules : []).filter(module => module.type === 'RCD');
}

function getModuleChildren(moduleId) {
  return (Array.isArray(state.modules) ? state.modules : [])
    .filter(module => String(module.parentId || '') === String(moduleId));
}

function canAssignModuleToRcd(module, parent) {
  return Boolean(module && parent && RCD_CHILD_TYPES.has(module.type) && parent.type === 'RCD' && module.id !== parent.id);
}

function normalizeCoincidenceSettings() {
  state.modules.forEach(module => {
    if (!ELECTRICAL_GROUP_TYPES.has(module.type)) return;
    if (module.coincidenceFactor === null || module.coincidenceFactor === undefined || module.coincidenceFactor === '') {
      module.coincidenceFactor = null;
      return;
    }
    const factor = Number(module.coincidenceFactor);
    module.coincidenceFactor = Number.isFinite(factor) && factor >= 0.1 && factor <= 1 ? factor : null;
  });
}

function getGroupCoincidenceFactor(module) {
  const factor = module && module.coincidenceFactor !== null && module.coincidenceFactor !== undefined
    ? Number(module.coincidenceFactor)
    : NaN;
  return Number.isFinite(factor) && factor >= 0.1 && factor <= 1
    ? factor
    : state.floorplan.globalCoincidenceFactor;
}

function normalizeModuleHierarchy() {
  if (!Array.isArray(state.modules)) state.modules = [];
  const usedIds = new Set();
  state.modules.forEach((module, index) => {
    let id = String(module.id || '');
    if (!id || usedIds.has(id)) {
      id = `module-${index + 1}`;
      while (usedIds.has(id)) id += '-';
      module.id = id;
    }
    usedIds.add(id);
    if (module.type === 'RCD' && typeof module.collapsed !== 'boolean') module.collapsed = false;
  });

  const modulesById = new Map(state.modules.map(module => [String(module.id), module]));
  state.modules.forEach(module => {
    const parent = modulesById.get(String(module.parentId || ''));
    if (!canAssignModuleToRcd(module, parent)) module.parentId = null;
  });
}

function getModuleTotalLoadWatts(module) {
  return Math.max(0, Number(module.power) || 0);
}

function getFloorplanGroupLoadSummary(groupId) {
  const items = state.floorplan.items.filter(item =>
    item.kind === 'sym'
    && getFloorplanItemLayerId(item) === 'power'
    && String(item.group) === String(groupId)
  );
  return {
    watts: items.reduce((total, item) => total + getFloorplanLoadWatts(item), 0),
    symbolCount: items.length
  };
}

function getRcdHierarchySummary(module) {
  const children = getModuleChildren(module.id);
  const totalWatts = children.reduce((total, child) => total + getModuleTotalLoadWatts(child), 0);
  const floorplanWatts = children.reduce((total, child) =>
    total + getFloorplanGroupLoadSummary(child.nr).watts, 0
  );
  const countLabel = `${children.length} ${children.length === 1 ? 'grupp' : 'grupper'}`;
  const loadLabel = totalWatts > 0 ? `Effekt ${Math.round(totalWatts)} W` : 'ingen angiven effekt';
  return `${countLabel} · ${loadLabel} · Ritning ${Math.round(floorplanWatts)} W`;
}

function updateFloorplanGroupLoadDisplays() {
  document.querySelectorAll('[data-floorplan-group-load]').forEach(element => {
    const module = state.modules[Number(element.getAttribute('data-floorplan-group-load'))];
    if (!module) return;
    const summary = getFloorplanGroupLoadSummary(module.nr);
    const watts = Math.round(summary.watts).toLocaleString('sv-SE');
    const symbolLabel = `${summary.symbolCount} ${summary.symbolCount === 1 ? 'symbol' : 'symboler'}`;
    element.textContent = `Ritningssumma: ${watts} W · ${symbolLabel} (endast info)`;
    const button = element.parentElement.querySelector('[data-floorplan-group-load-use]');
    if (button) button.disabled = summary.watts <= 0;
  });
}

function updateRcdHierarchySummaries() {
  const modulesById = new Map(getRcdModules().map(module => [String(module.id), module]));
  document.querySelectorAll('[data-rcd-summary]').forEach(element => {
    const module = modulesById.get(element.getAttribute('data-rcd-summary'));
    if (module) element.textContent = getRcdHierarchySummary(module);
  });
}

function getFloorplanLoadVoltage(phase) {
  return phase === '3-fas' ? Math.sqrt(3) * 400 : 230;
}

function getFloorplanLoadWatts(item) {
  const value = Math.max(0, Number(item.loadValue) || 0);
  return item.loadUnit === 'A' ? value * getFloorplanLoadVoltage(item.phase) : value;
}

function getFloorplanLoadAmps(item) {
  const value = Math.max(0, Number(item.loadValue) || 0);
  return item.loadUnit === 'A' ? value : value / getFloorplanLoadVoltage(item.phase);
}

function normalizeFloorplanLoad(item) {
  if (item.kind !== 'sym' || getFloorplanItemLayerId(item) !== 'power') return;

  const defaults = FLOORPLAN_LOAD_DEFAULTS[item.sym] || { value: 0 };
  const group = getElectricalGroup(item.group);
  if (!FLOORPLAN_PHASES.includes(item.phase)) {
    item.phase = defaults.phase || (group && group.phase !== '3-fas' ? group.phase : 'L1');
  }
  if (item.loadUnit !== 'A' && item.loadUnit !== 'W') item.loadUnit = 'W';
  if (!Number.isFinite(Number(item.loadValue))) item.loadValue = defaults.value;
  item.loadValue = Math.max(0, Number(item.loadValue) || 0);
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

function getFloorplanItemLayerId(item) {
  if (getFloorplanLayer(item.layerId)) return item.layerId;
  if (item.kind === 'wire') return 'power';
  if (item.kind === 'sym') {
    if (BUILDING_SYMS.has(item.sym)) return 'building';
    if (TELE_DATA_SYMS.has(item.sym)) return 'tele-data';
    return 'power';
  }
  return 'building';
}

function isFloorplanLayerVisible(layerId) {
  const layer = getFloorplanLayer(layerId);
  return !layer || layer.visible !== false;
}

function normalizeFloorplanLayers() {
  if (!state.floorplan || typeof state.floorplan !== 'object') state.floorplan = {};
  const savedLayers = Array.isArray(state.floorplan.layers) ? state.floorplan.layers : [];
  state.floorplan.layers = FLOORPLAN_LAYER_DEFINITIONS.map(definition => {
    const savedLayer = savedLayers.find(layer => layer.id === definition.id);
    return {
      id: definition.id,
      label: definition.label,
      visible: !savedLayer || savedLayer.visible !== false,
      tools: definition.tools.map(tool => ({ ...tool }))
    };
  });
  if (!getFloorplanLayer(state.floorplan.activeLayerId)) state.floorplan.activeLayerId = 'building';
  if (!Array.isArray(state.floorplan.items)) state.floorplan.items = [];
  state.floorplan.dataCableName = typeof state.floorplan.dataCableName === 'string'
    ? state.floorplan.dataCableName.slice(0, 60)
    : 'Datakabel 1';
  state.floorplan.dataCableType = getDataCablePreset(state.floorplan.dataCableType).id;
  state.floorplan.dataCablePoe = state.floorplan.dataCablePoe === true;
  state.floorplan.networkDevicePoe = state.floorplan.networkDevicePoe === true;
  state.floorplan.loadWarningsEnabled = state.floorplan.loadWarningsEnabled !== false;
  state.floorplan.showWallDimensions = state.floorplan.showWallDimensions !== false;
  const globalCoincidenceFactor = Number(state.floorplan.globalCoincidenceFactor);
  state.floorplan.globalCoincidenceFactor = Number.isFinite(globalCoincidenceFactor)
    && globalCoincidenceFactor >= 0.1
    && globalCoincidenceFactor <= 1
    ? globalCoincidenceFactor
    : 0.6;
  const warningThreshold = Number(state.floorplan.loadWarningThreshold);
  state.floorplan.loadWarningThreshold = [70, 80, 90].includes(warningThreshold) ? warningThreshold : 80;
  if (!getElectricalGroup(state.floorplan.activeGroup)) {
    const firstGroup = getElectricalGroups()[0];
    state.floorplan.activeGroup = firstGroup ? String(firstGroup.nr) : '';
  }
  state.floorplan.items.forEach(item => {
    item.layerId = getFloorplanItemLayerId(item);
    normalizeFloorplanLoad(item);
    if (item.kind === 'wire' && item.layerId === 'tele-data') {
      item.dataCableName = typeof item.dataCableName === 'string' && item.dataCableName.trim()
        ? item.dataCableName.slice(0, 60)
        : 'Datakabel';
      item.dataCableType = getDataCablePreset(item.dataCableType).id;
      item.dataCablePoe = item.dataCablePoe === true;
    }
    if (item.kind === 'sym' && POE_CAPABLE_SYMS.has(item.sym)) {
      item.poe = item.poe === true;
    }
  });
  if (state.floorplan.tool === 'pan') state.floorplan.tool = 'hand';
  if (!['hand', 'pan'].includes(state.floorplan.tool)) {
    const toolLayerId = getFloorplanToolLayerId(state.floorplan.tool);
    const toolLayer = getFloorplanLayer(toolLayerId);
    if (toolLayer && toolLayer.visible) state.floorplan.activeLayerId = toolLayerId;
    else state.floorplan.tool = 'hand';
  }
}

function getFloorplanToolLayerId(toolId) {
  const layer = state.floorplan.layers.find(candidate =>
    candidate.tools.some(tool => tool.id === toolId)
  );
  return layer ? layer.id : null;
}

function isWireTool(toolId) {
  return toolId === 'wire' || toolId === 'data-wire';
}

// ==================== SYNC FLOORPLAN WIRES -> GROUP CABLE LENGTHS ====================
function syncCableLengthsFromFloorplan() {
  const mpg = state.floorplan.metersPerGrid || 0.5;
  const groupLengths = {};

  state.floorplan.items.forEach(item => {
    if (item.kind === 'wire' && getFloorplanItemLayerId(item) === 'power' && item.group) {
      const lenPx = Math.hypot(item.x2 - item.x1, item.y2 - item.y1);
      const meters = (lenPx / GRID_PX) * mpg;
      groupLengths[item.group] = (groupLengths[item.group] || 0) + meters;
    }
  });

  state.modules.forEach(m => {
    if (groupLengths[m.nr] !== undefined) {
      m.length = Math.ceil(groupLengths[m.nr]);
      m.autoLen = true;
    } else if (m.autoLen) {
      m.length = 0;
      m.autoLen = false;
    }
  });
}

// ==================== ELECTRICAL CALCULATIONS (SS 436 40 00) ====================
function calcCableMetrics(m) {
  if (m.type === 'MAIN' || m.type === 'RCD' || m.type === 'CONT') return null;

  const is3Phase = m.phase === '3-fas';
  const U = is3Phase ? 400 : 230;
  const rho = 0.0225;
  const area = parseFloat(m.area) || 1.5;
  const L = parseFloat(m.length) || 0;
  const In = parseFloat(m.rating) || 10;

  const power = parseFloat(m.power) || 0;
  const Ib = power > 0 ? (is3Phase ? power / (Math.sqrt(3) * 400) : power / 230) : In;

  const factor = is3Phase ? Math.sqrt(3) : 2;
  const dU = (factor * L * Ib * rho) / area;
  const dUPct = (dU / U) * 100;

  const zPreOhm = (parseFloat(state.meta.zPre) || 280) / 1000;
  const zCable = (2 * L * rho) / area;
  const zLoop = zPreOhm + zCable;

  const ikMin = (0.95 * 230) / zLoop;

  const mult = m.char === 'C' ? 10 : (m.char === 'D' ? 20 : 5);
  const iaReq = In * mult;
  const tripOk = ikMin >= iaReq;
  const dropOk = dUPct <= 4.0;

  const maxZLoop = (0.95 * 230) / iaReq;
  const maxLengthTrip = Math.max(0, Math.floor(((maxZLoop - zPreOhm) * area) / (2 * rho)));

  const ampTable = {
    'A1': { 1.5: 14.5, 2.5: 19.5, 4: 26, 6: 34, 10: 46 },
    'C':  { 1.5: 19.5, 2.5: 27,   4: 36, 6: 46, 10: 63 },
    'E':  { 1.5: 22,   2.5: 30,   4: 40, 6: 51, 10: 70 }
  };
  const iz = (ampTable[m.install || 'A1'] || ampTable['A1'])[area] || 16;
  const loadOk = In <= iz;

  return {
    Ib: Ib.toFixed(1),
    dU: dU.toFixed(2),
    dUPct: dUPct.toFixed(2),
    zLoop: (zLoop * 1000).toFixed(0),
    ikMin: ikMin.toFixed(0),
    iaReq,
    maxLengthTrip,
    iz,
    tripOk,
    dropOk,
    loadOk,
    allOk: tripOk && dropOk && loadOk
  };
}

// ==================== SIDEBAR RENDERING ====================
function renderModuleCard(module, idx, options = {}) {
  const phaseClass = module.phase === 'L1' ? 'phase-L1' : module.phase === 'L2' ? 'phase-L2' : module.phase === 'L3' ? 'phase-L3' : 'phase-3F';
  const floorplanLoad = getFloorplanGroupLoadSummary(module.nr);
  const cableOptions = CABLE_PRESETS.map(c =>
    `<option value="${c.label}" ${module.cable === c.label ? 'selected' : ''}>${c.label}</option>`
  ).join('');
  const parentOptions = getRcdModules().map(parent =>
    `<option value="${escapeHtml(parent.id)}" ${String(module.parentId || '') === String(parent.id) ? 'selected' : ''}>${escapeHtml(parent.nr)} — ${escapeHtml(parent.desc || getTypeLabel(parent.type))}</option>`
  ).join('');
  const autoBadge = module.autoLen ? '<span class="auto-len-tag" title="Längden hämtas automatiskt från ritade ledningar på planritningen">RITNING</span>' : '';
  const showCharacteristic = ['RCD', 'MCB1', 'MCB3', 'RCBO'].includes(module.type);
  const showCircuitFields = ['MCB1', 'MCB3', 'RCBO'].includes(module.type);
  const characteristicOptions = module.type === 'RCD' ? ['30mA'] : ['B', 'C', 'D', '30mA', '-'];
  const canChooseParent = RCD_CHILD_TYPES.has(module.type);
  const coincidencePercent = module.coincidenceFactor == null
    ? ''
    : Math.round(module.coincidenceFactor * 100);
  const inheritedCoincidencePercent = Math.round(state.floorplan.globalCoincidenceFactor * 100);
  const groupSummary = options.summary
    ? `<div class="hierarchy-summary" data-rcd-summary="${escapeHtml(module.id)}">${escapeHtml(options.summary)}</div>`
    : '';
  const collapseButton = module.type === 'RCD'
    ? `<button class="btn btn-sm hierarchy-collapse-button" type="button" aria-expanded="${!module.collapsed}" aria-label="${module.collapsed ? 'Fäll ut' : 'Fäll ihop'} ${escapeHtml(module.nr)}" title="${module.collapsed ? 'Fäll ut undergrupper' : 'Fäll ihop undergrupper'}" onclick="toggleRcdCollapse(${idx})">${module.collapsed ? '▸' : '▾'}</button>`
    : '';

  return `
    <div class="group-card">
      <div class="group-header">
        <div class="group-badge">
          <span>#${escapeHtml(module.nr)}</span>
          <span style="color:#cbd5e1;font-weight:500;">${getTypeLabel(module.type)}</span>
          <span class="phase-pill ${phaseClass}">${escapeHtml(module.phase)}</span>
          ${autoBadge}
        </div>
        <div style="display:flex;gap:3px;">
          ${collapseButton}
          <button class="btn btn-sm" title="Flytta upp" onclick="moveModule(${idx}, -1)">↑</button>
          <button class="btn btn-sm" title="Flytta ner" onclick="moveModule(${idx}, 1)">↓</button>
          <button class="btn btn-sm btn-danger" title="Ta bort" onclick="removeModule(${idx})">✕</button>
        </div>
      </div>
      ${groupSummary}

      <div class="form-grid">
        <div class="field"><label>Gruppnr</label><input value="${escapeHtml(module.nr)}" oninput="updateMod(${idx}, 'nr', this.value)" /></div>
        <div class="field"><label>Märkström</label>
          <select onchange="updateMod(${idx}, 'rating', Number(this.value))">
            ${[6,10,13,16,20,25,32,40,63].map(a => `<option value="${a}" ${module.rating==a?'selected':''}>${a} A</option>`).join('')}
          </select>
        </div>
        <div class="field"><label>Fas</label>
          <select onchange="updateMod(${idx}, 'phase', this.value)">
            ${['L1','L2','L3','3-fas'].map(p => `<option value="${p}" ${module.phase===p?'selected':''}>${p}</option>`).join('')}
          </select>
        </div>
      </div>

      ${(showCharacteristic || showCircuitFields) ? `
        <div class="form-grid">
          ${showCharacteristic ? `
            <div class="field"><label>${module.type === 'RCD' ? 'Jordfelsutlösning' : 'Karakt.'}</label>
              <select onchange="updateMod(${idx}, 'char', this.value)">
                ${characteristicOptions.map(c => `<option value="${c}" ${module.char===c?'selected':''}>${c}</option>`).join('')}
              </select>
            </div>
          ` : ''}
          ${showCircuitFields ? `
            <div class="field"><label>Kabel</label>
              <select onchange="updateCablePreset(${idx}, this.value)">
                <option value="-">-</option>
                ${cableOptions}
              </select>
            </div>
            <div class="field">
              <label for="module-power-${idx}">Effekt (W)</label>
              <input id="module-power-${idx}" type="number" step="1" value="${module.power}" oninput="updateMod(${idx}, 'power', Number(this.value))" />
              <small data-floorplan-group-load="${idx}">Ritningssumma: ${Math.round(floorplanLoad.watts).toLocaleString('sv-SE')} W · ${floorplanLoad.symbolCount} ${floorplanLoad.symbolCount === 1 ? 'symbol' : 'symboler'} (endast info)</small>
              <button type="button" class="btn btn-sm group-load-use-button" data-floorplan-group-load-use onclick="useFloorplanGroupLoad(${idx})" ${floorplanLoad.watts > 0 ? '' : 'disabled'}>Använd ritningssumma</button>
            </div>
          ` : ''}
        </div>
      ` : ''}

      ${canChooseParent ? `
        <div class="form-grid-2 hierarchy-link-grid">
          <div class="field"><label>Jordfelsbrytare</label>
            <select aria-label="Jordfelsbrytare för grupp ${escapeHtml(module.nr)}" onchange="setModuleParent(${idx}, this.value)">
              <option value="">Ingen — toppnivå</option>
              ${parentOptions}
            </select>
          </div>
        </div>
      ` : ''}

      ${showCircuitFields ? `
        <div class="form-grid-2 coincidence-group-setting">
          <div class="field">
            <label for="coincidence-${idx}">Samtidighetsfaktor (%)</label>
            <input id="coincidence-${idx}" type="number" min="10" max="100" step="1" value="${coincidencePercent}" placeholder="${inheritedCoincidencePercent} (global)" data-global-coincidence-factor-input aria-label="Samtidighetsfaktor för grupp ${escapeHtml(module.nr)}" onchange="updateModuleCoincidenceFactor(${idx}, this)" />
            <small data-global-coincidence-hint>Tomt fält använder den övergripande faktorn (${inheritedCoincidencePercent} %).</small>
          </div>
        </div>
      ` : ''}

      <div class="${showCircuitFields ? 'form-grid-2' : 'form-grid'}">
        <div class="field"><label>Gruppbeskrivning</label><input value="${escapeHtml(module.desc)}" oninput="updateMod(${idx}, 'desc', this.value)" /></div>
        ${showCircuitFields ? `
          <div class="field"><label>Kabellängd (m) ${module.autoLen ? '(Auto)' : ''}</label><input type="number" value="${module.length}" min="0" max="500" oninput="updateMod(${idx}, 'length', Number(this.value))" /></div>
        ` : ''}
      </div>
    </div>
  `;
}

function renderRcdHierarchy(module, idx) {
  const children = getModuleChildren(module.id);
  const summary = getRcdHierarchySummary(module);
  const childCards = children.length
    ? children.map(child => renderModuleCard(child, state.modules.indexOf(child))).join('')
    : '<p class="hierarchy-empty">Inga grupper kopplade. Välj denna jordfelsbrytare i en grupps fält för att koppla den.</p>';

  return `
    <section class="rcd-hierarchy">
      ${renderModuleCard(module, idx, { summary })}
      ${module.collapsed ? '' : `<div class="hierarchy-children">${childCards}</div>`}
    </section>
  `;
}

function renderSidebar() {
  const list = document.getElementById('groupList');
  document.getElementById('groupCount').textContent = state.modules.length;
  const rootModules = state.modules.filter(module => !module.parentId);
  const centralModules = rootModules.filter(module => module.type === 'MAIN');
  const otherModules = rootModules.filter(module => module.type !== 'MAIN');
  const renderRootModule = module => {
    const idx = state.modules.indexOf(module);
    return module.type === 'RCD' ? renderRcdHierarchy(module, idx) : renderModuleCard(module, idx);
  };

  list.innerHTML = `
    ${centralModules.length ? `<div class="hierarchy-section-label">Central / huvudnivå</div>${centralModules.map(renderRootModule).join('')}` : ''}
    ${otherModules.length ? `<div class="hierarchy-section-label">Grupper och fristående komponenter</div>${otherModules.map(renderRootModule).join('')}` : ''}
  `;
  updateBalancePanel();
}

function getTypeLabel(t) {
  return { MCB1: 'Dvärg 1P', MCB3: 'Dvärg 3P', RCBO: 'PSA 1P+N', RCD: 'JFB 4P', MAIN: 'Huvudbr.', CONT: 'Kontaktor' }[t] || t;
}

// ==================== PHASE BALANCING ====================
function getFloorplanSymbolLabel(sym) {
  const tool = FLOORPLAN_LAYER_DEFINITIONS
    .flatMap(layer => layer.tools)
    .find(candidate => candidate.id === `sym:${sym}`);
  return tool ? tool.label.replace(/^[^A-Za-zÅÄÖåäö]+/, '') : sym;
}

function calculateElectricalLoadStatus() {
  const installedPhaseWatts = { L1: 0, L2: 0, L3: 0 };
  const phaseWatts = { L1: 0, L2: 0, L3: 0 };
  const phaseAmps = { L1: 0, L2: 0, L3: 0 };
  const groups = new Map(getElectricalGroups().map(module => [String(module.nr), {
    module,
    phaseAmps: { L1: 0, L2: 0, L3: 0 },
    planItems: []
  }]));
  const unassignedItems = [];

  const addLoad = (watts, amps, phase, groupId) => {
    const group = groups.get(String(groupId));
    const coincidenceFactor = group
      ? getGroupCoincidenceFactor(group.module)
      : state.floorplan.globalCoincidenceFactor;
    const phases = phase === '3-fas' ? ['L1', 'L2', 'L3'] : [phase];
    phases.forEach(phaseId => {
      if (!Object.prototype.hasOwnProperty.call(installedPhaseWatts, phaseId)) return;
      const phaseWattsPart = phase === '3-fas' ? watts / 3 : watts;
      installedPhaseWatts[phaseId] += phaseWattsPart;
      phaseWatts[phaseId] += phaseWattsPart * coincidenceFactor;
      phaseAmps[phaseId] += amps * coincidenceFactor;
      if (group) group.phaseAmps[phaseId] += amps;
    });
  };

  getElectricalGroups().forEach(module => {
    const watts = Math.max(0, Number(module.power) || 0);
    if (!watts) return;
    const amps = watts / getFloorplanLoadVoltage(module.phase);
    addLoad(watts, amps, module.phase, module.nr);
  });

  state.floorplan.items.forEach(item => {
    if (item.kind !== 'sym' || getFloorplanItemLayerId(item) !== 'power') return;
    const watts = getFloorplanLoadWatts(item);
    if (!watts) return;
    const group = groups.get(String(item.group));
    if (group) group.planItems.push(item);
    else unassignedItems.push(item);
  });

  const threshold = state.floorplan.loadWarningThreshold / 100;
  const warnings = [];

  groups.forEach(group => {
    const { module } = group;
    const maxCurrent = Math.max(...Object.values(group.phaseAmps));
    const metrics = calcCableMetrics(module);
    const limits = [
      { label: `säkring ${module.rating} A`, value: Number(module.rating) || 0 },
      { label: `kabelkapacitet ${metrics ? metrics.iz : 0} A`, value: metrics ? metrics.iz : 0 }
    ];
    limits.forEach(limit => {
      if (!limit.value || maxCurrent < limit.value * threshold) return;
      const over = maxCurrent > limit.value;
      warnings.push({
        status: over ? 'error' : 'warning',
        text: `Grupp ${module.nr}: ${maxCurrent.toFixed(1)} A av ${limit.label} vid 100 % belastning${over ? ' – över gränsen' : ' – nära gränsen'}.`
      });
    });

    group.planItems.forEach(item => {
      if (module.phase !== '3-fas' && item.phase !== module.phase) {
        warnings.push({
          status: 'warning',
          text: `${getFloorplanSymbolLabel(item.sym)} i grupp ${module.nr} är tilldelat ${item.phase}, men gruppen är ${module.phase}.`
        });
      }
    });
  });

  if (unassignedItems.length) {
    warnings.push({
      status: 'warning',
      text: `${unassignedItems.length} belastningsobjekt saknar grupp/säkring; deras effekt räknas inte in automatiskt.`
    });
  }

  const mainRating = Number(state.meta.mainFuse) || 20;
  Object.keys(phaseAmps).forEach(phase => {
    if (phaseAmps[phase] > mainRating) {
      warnings.push({
        status: 'error',
        text: `Beräknad belastning fas ${phase}: ${phaseAmps[phase].toFixed(1)} A av huvudsäkringens ${mainRating} A (installerat ${Math.round(installedPhaseWatts[phase])} W, beräknat ${Math.round(phaseWatts[phase])} W) – över gränsen.`
      });
    } else if (phaseAmps[phase] >= mainRating * threshold) {
      warnings.push({
        status: 'warning',
        text: `Beräknad belastning fas ${phase}: ${phaseAmps[phase].toFixed(1)} A av huvudsäkringens ${mainRating} A (installerat ${Math.round(installedPhaseWatts[phase])} W, beräknat ${Math.round(phaseWatts[phase])} W) – nära gränsen.`
      });
    }
  });

  return { installedPhaseWatts, phaseWatts, phaseAmps, warnings };
}

function renderLoadWarnings(container, summary) {
  if (!container) return;
  if (!state.floorplan.loadWarningsEnabled) {
    container.innerHTML = '<div class="load-check-summary load-check-muted">Belastningsvarningar är avstängda.</div>';
    return;
  }
  if (!summary.warnings.length) {
    container.innerHTML = '<div class="load-check-summary load-check-ok">Inga varningar vid aktuell belastning.</div>';
    return;
  }
  const riskCount = summary.warnings.filter(warning => warning.status === 'error').length;
  const expanded = LOAD_WARNING_LIST_EXPANDED[container.id] === true;
  const countText = `${summary.warnings.length} ${summary.warnings.length === 1 ? 'varning' : 'varningar'}`;
  const summaryText = riskCount
    ? `${riskCount} ${riskCount === 1 ? 'risk' : 'risker'} · ${countText} totalt`
    : countText;
  const messageId = `${container.id}Messages`;
  container.innerHTML = `
    <div class="load-check-summary load-check-${riskCount ? 'error' : 'warning'}">
      <span>${summaryText}</span>
      <button type="button" class="load-check-toggle" aria-expanded="${expanded}" aria-controls="${messageId}"
        onclick="toggleLoadWarnings('${container.id}')">${expanded ? 'Fäll ihop' : 'Visa varningar'}</button>
    </div>
    <div id="${messageId}" class="load-check-messages"${expanded ? '' : ' hidden'}>
      ${summary.warnings.map(warning =>
        `<div class="load-check-${warning.status}">${escapeHtml(warning.text)}</div>`
      ).join('')}
    </div>`;
}

function toggleLoadWarnings(containerId) {
  if (!Object.prototype.hasOwnProperty.call(LOAD_WARNING_LIST_EXPANDED, containerId)) return;
  const container = document.getElementById(containerId);
  if (!container) return;
  LOAD_WARNING_LIST_EXPANDED[containerId] = !LOAD_WARNING_LIST_EXPANDED[containerId];
  renderLoadWarnings(container, calculateElectricalLoadStatus());
}

function updateLoadWarningSettings(enabled, threshold = state.floorplan.loadWarningThreshold) {
  state.floorplan.loadWarningsEnabled = enabled === true;
  state.floorplan.loadWarningThreshold = [70, 80, 90].includes(Number(threshold)) ? Number(threshold) : 80;
  updateBalancePanel();
}

function updateGlobalCoincidenceFactor(value) {
  const percent = Number(value);
  if (!Number.isFinite(percent) || percent < 10 || percent > 100) return;
  state.floorplan.globalCoincidenceFactor = percent / 100;
  updateBalancePanel();
}

function updateModuleCoincidenceFactor(idx, input) {
  const module = state.modules[idx];
  if (!module || !ELECTRICAL_GROUP_TYPES.has(module.type)) return;
  if (input.value === '') {
    module.coincidenceFactor = null;
    input.setCustomValidity('');
    updateBalancePanel();
    return;
  }
  const percent = Number(input.value);
  if (!Number.isFinite(percent) || percent < 10 || percent > 100) {
    input.setCustomValidity('Ange ett värde mellan 10 och 100 procent, eller lämna fältet tomt.');
    input.reportValidity();
    return;
  }
  input.setCustomValidity('');
  module.coincidenceFactor = percent / 100;
  updateBalancePanel();
}

function syncCoincidenceFactorControl() {
  const input = document.getElementById('globalCoincidenceFactor');
  const output = document.getElementById('globalCoincidenceFactorValue');
  const percent = Math.round(state.floorplan.globalCoincidenceFactor * 100);
  if (input) input.value = String(percent);
  if (output) output.textContent = `${percent} %`;
  document.querySelectorAll('[data-global-coincidence-factor-input]').forEach(groupInput => {
    groupInput.placeholder = `${percent} (global)`;
  });
  document.querySelectorAll('[data-global-coincidence-hint]').forEach(hint => {
    hint.textContent = `Tomt fält använder den övergripande faktorn (${percent} %).`;
  });
}

function updatePrintLoadWarnings(summary) {
  const printContainer = document.getElementById('printLoadWarnings');
  if (!printContainer) return;
  if (!state.floorplan.loadWarningsEnabled) {
    printContainer.textContent = 'Belastningskontroll: Varningar avstängda.';
    return;
  }
  if (!summary.warnings.length) {
    printContainer.textContent = 'Belastningskontroll: Inga belastningsvarningar.';
    return;
  }
  const groupedWarnings = summary.warnings.map(warning => warning.text).join(' · ');
  printContainer.textContent = `Belastningskontroll – ${summary.warnings.length} ${summary.warnings.length === 1 ? 'varning' : 'varningar'}: ${groupedWarnings}`;
}

function updateBalancePanel() {
  syncCoincidenceFactorControl();
  updateFloorplanGroupLoadDisplays();
  updateRcdHierarchySummaries();
  const summary = calculateElectricalLoadStatus();
  const mainA = Number(state.meta.mainFuse) || 20;
  const threshold = state.floorplan.loadWarningThreshold;

  ['L1', 'L2', 'L3'].forEach(phase => {
    const watts = Math.round(summary.phaseWatts[phase]);
    const installedWatts = Math.round(summary.installedPhaseWatts[phase]);
    const amps = summary.phaseAmps[phase];
    const pct = Math.min(100, Math.round((amps / mainA) * 100));
    const id = phase.toLowerCase();
    const stats = document.getElementById(`${id}Stats`);
    const bar = document.getElementById(`${id}Bar`);
    const installed = document.getElementById(`${id}Installed`);
    if (stats) stats.textContent = `${amps.toFixed(1)} A / ${watts} W beräknat (${pct}%)`;
    if (installed) installed.textContent = `Installerat: ${installedWatts} W (100 %)`;
    if (bar) {
      bar.style.width = `${pct}%`;
      bar.style.background = !state.floorplan.loadWarningsEnabled
        ? '#64748b'
        : amps > mainA ? 'var(--err)' : amps >= mainA * threshold / 100 ? 'var(--warn)' : 'var(--ok)';
    }
  });

  const phaseLoads = Object.values(summary.phaseWatts);
  const diff = Math.round(Math.max(...phaseLoads) - Math.min(...phaseLoads));
  const alertBox = document.getElementById('balanceAlert');
  if (alertBox) {
    if (!state.floorplan.loadWarningsEnabled) {
      alertBox.textContent = 'Belastningsvarningar är avstängda. Ritning och beräkningar fortsätter som vanligt.';
    } else if (summary.warnings.some(warning => warning.status === 'error')) {
      alertBox.innerHTML = '<span style="color:#fca5a5;font-weight:700;">Överbelastningsrisk:</span> Se varningslistan nedan för grupp, fas eller kabel.';
    } else if (summary.warnings.length) {
      alertBox.innerHTML = '<span style="color:#fde68a;font-weight:700;">Kontrollera belastningen:</span> Se varningslistan nedan för grupper nära gränsen eller fasavvikelser.';
    } else if (diff > 1500) {
      alertBox.innerHTML = `<span style="color:#fde68a;font-weight:700;">Snedbelastning:</span> Skillnad mellan högsta och lägsta fas är ${diff} W.`;
    } else {
      alertBox.innerHTML = '<span style="color:#86efac;font-weight:700;">Belastningskontroll:</span> Inga överbelastningsvarningar.';
    }
  }
  renderLoadWarnings(document.getElementById('balanceLoadWarnings'), summary);
  renderLoadWarnings(document.getElementById('floorplanLoadWarnings'), summary);
  updatePrintLoadWarnings(summary);
}

function updateFloorplanItemProperty(property, value) {
  const item = fpState.selectedItem;
  if (!item || !state.floorplan.items.includes(item)) return;

  if (property === 'group') {
    const groupId = String(value || '');
    if (item.kind === 'wire' && item.routeId) {
      state.floorplan.items.forEach(candidate => {
        if (candidate.kind === 'wire' && candidate.routeId === item.routeId) candidate.group = groupId;
      });
    } else {
      item.group = groupId;
    }
  } else if (property === 'phase' && FLOORPLAN_PHASES.includes(value)) {
    item.phase = value;
  } else if (property === 'loadUnit' && (value === 'W' || value === 'A')) {
    const watts = getFloorplanLoadWatts(item);
    const amps = getFloorplanLoadAmps(item);
    item.loadUnit = value;
    item.loadValue = value === 'W' ? watts : amps;
  } else if (property === 'loadValue') {
    const parsed = Number(value);
    if (!Number.isFinite(parsed) || parsed < 0) return;
    item.loadValue = parsed;
  } else {
    return;
  }

  if (property === 'group' && item.kind === 'wire') {
    syncCableLengthsFromFloorplan();
    renderSidebar();
  } else {
    updateBalancePanel();
  }
  drawFloorplan();
  updateFloorplanInspector();
}

function renderCircuitCableDetail(groupId) {
  const group = getElectricalGroup(groupId);
  if (!group) {
    return '<p class="load-inspector-note">Tilldela en grupp i enlinjeschemat för att kontrollera säkring och kabel.</p>';
  }
  const metrics = calcCableMetrics(group);
  const cableLabel = group.cable && group.cable !== '-' ? group.cable : `${group.area} mm²`;
  return `<p class="load-inspector-note">Gruppens kabel: ${escapeHtml(cableLabel)}, ${escapeHtml(group.area)} mm² · säkring ${escapeHtml(group.rating)} A · kabelkapacitet ${metrics ? metrics.iz : '—'} A.</p>`;
}

function updateFloorplanInspector() {
  const panel = document.getElementById('floorplanInspector');
  if (!panel) return;
  const item = fpState.selectedItem;
  if (!item || !state.floorplan.items.includes(item) || !isFloorplanLayerVisible(getFloorplanItemLayerId(item))) {
    panel.innerHTML = '';
    panel.style.display = 'none';
    return;
  }

  const isPowerWire = item.kind === 'wire' && getFloorplanItemLayerId(item) === 'power';
  const isPowerSymbol = item.kind === 'sym' && getFloorplanItemLayerId(item) === 'power';
  if (!isPowerWire && !isPowerSymbol) {
    panel.innerHTML = '';
    panel.style.display = 'none';
    return;
  }

  panel.style.display = 'block';
  const groups = getElectricalGroups();
  const currentGroup = String(item.group || '');
  const groupOptions = [
    `<option value="" ${currentGroup ? '' : 'selected'}>Ingen grupp</option>`,
    ...groups.map(group =>
      `<option value="${escapeHtml(group.nr)}" ${currentGroup === String(group.nr) ? 'selected' : ''}>Grupp ${escapeHtml(group.nr)} · ${escapeHtml(group.rating)} A</option>`
    )
  ].join('');
  const groupField = `
    <label class="load-inspector-field">
      <span>Grupp / säkring</span>
      <select aria-label="Belastningsgrupp" onchange="updateFloorplanItemProperty('group', this.value)">${groupOptions}</select>
    </label>
    ${renderCircuitCableDetail(currentGroup)}
  `;

  if (isPowerWire) {
    panel.innerHTML = `
      <div class="load-inspector-header">
        <div class="load-inspector-heading">Kraftkabel</div>
        <button type="button" class="load-inspector-close" aria-label="Stäng belastningsruta" onclick="closeFloorplanInspector()">×</button>
      </div>
      ${groupField}
    `;
    positionFloorplanInspector();
    return;
  }

  const watts = getFloorplanLoadWatts(item);
  const amps = getFloorplanLoadAmps(item);
  const value = Number(item.loadValue) || 0;
  panel.innerHTML = `
    <div class="load-inspector-header">
      <div class="load-inspector-heading">${escapeHtml(getFloorplanSymbolLabel(item.sym))}</div>
      <button type="button" class="load-inspector-close" aria-label="Stäng belastningsruta" onclick="closeFloorplanInspector()">×</button>
    </div>
    ${groupField}
    <label class="load-inspector-field">
      <span>Fas</span>
      <select aria-label="Belastningsfas" onchange="updateFloorplanItemProperty('phase', this.value)">
        ${FLOORPLAN_PHASES.map(phase => `<option value="${phase}" ${item.phase === phase ? 'selected' : ''}>${phase}</option>`).join('')}
      </select>
    </label>
    <div class="load-inspector-field">
      <span>Schablon / belastning</span>
      <div class="load-inspector-input-row">
        <input aria-label="Belastning" type="number" min="0" step="1" value="${value}" onchange="updateFloorplanItemProperty('loadValue', this.value)">
        <select aria-label="Belastningsenhet" onchange="updateFloorplanItemProperty('loadUnit', this.value)">
          <option value="W" ${item.loadUnit === 'W' ? 'selected' : ''}>W</option>
          <option value="A" ${item.loadUnit === 'A' ? 'selected' : ''}>A</option>
        </select>
      </div>
      <small>Motsvarar ${Math.round(watts)} W / ${amps.toFixed(2)} A (cos φ = 1, 230/400 V).</small>
    </div>
    <p class="load-inspector-note">Schablonvärdet används i ritningssumman, men räknas inte in automatiskt. Ange gruppens Effekt (W) själv eller välj Använd ritningssumma i gruppen.</p>
  `;
  positionFloorplanInspector();
}

function positionFloorplanInspector() {
  const panel = document.getElementById('floorplanInspector');
  const canvas = document.getElementById('planCanvas');
  const item = fpState.selectedItem;
  const parent = panel && panel.parentElement;
  if (!panel || !canvas || !parent || panel.style.display === 'none' || !item) return;

  const canvasRect = canvas.getBoundingClientRect();
  const parentRect = parent.getBoundingClientRect();
  const view = getFloorplanView();
  let worldX;
  let worldY;
  if (item.kind === 'sym') {
    worldX = item.x;
    worldY = item.y;
  } else if (item.kind === 'wire') {
    worldX = (item.x1 + item.x2) / 2;
    worldY = (item.y1 + item.y2) / 2;
  } else {
    panel.style.display = 'none';
    return;
  }

  const anchorX = canvasRect.left - parentRect.left + worldX * view.zoom + view.offsetX;
  const anchorY = canvasRect.top - parentRect.top + worldY * view.zoom + view.offsetY;
  const gap = 14;
  const availableRight = parent.clientWidth - anchorX - gap - 8;
  const availableLeft = anchorX - gap - 8;
  const openRight = availableRight >= availableLeft;
  const availableSide = Math.max(120, openRight ? availableRight : availableLeft);
  panel.style.width = `${Math.min(280, availableSide)}px`;
  const panelWidth = panel.offsetWidth;
  const panelHeight = panel.offsetHeight;
  const maxLeft = Math.max(8, parent.clientWidth - panelWidth - 8);
  const maxTop = Math.max(8, parent.clientHeight - panelHeight - 8);
  let left = openRight ? anchorX + gap : anchorX - panelWidth - gap;
  let top = anchorY - panelHeight / 2;
  left = Math.max(8, Math.min(left, maxLeft));
  top = Math.max(8, Math.min(top, maxTop));
  panel.style.left = `${left}px`;
  panel.style.top = `${top}px`;
}

function closeFloorplanInspector() {
  fpState.selectedItem = null;
  fpState.dragging = false;
  drawFloorplan();
  updateFloorplanInspector();
}

function autoBalancePhases() {
  const loadSummary = calculateElectricalLoadStatus();
  const totals = { ...loadSummary.phaseAmps };
  const singleGroups = getElectricalGroups()
    .filter(module => ['L1', 'L2', 'L3'].includes(module.phase))
    .map(module => {
      const movableItems = state.floorplan.items.filter(item =>
        item.kind === 'sym'
        && getFloorplanItemLayerId(item) === 'power'
        && String(item.group) === String(module.nr)
        && item.phase === module.phase
      );
      const watts = Math.max(0, Number(module.power) || 0);
      const factor = getGroupCoincidenceFactor(module);
      return {
        module,
        movableItems,
        currentAmps: watts * factor / 230,
        balancingAmps: (watts > 0 ? watts : 500) * factor / 230
      };
    })
    .sort((a, b) => b.balancingAmps - a.balancingAmps);

  singleGroups.forEach(group => {
    const currentPhase = group.module.phase;
    totals[currentPhase] = Math.max(0, totals[currentPhase] - group.currentAmps);
    const minPhase = Object.keys(totals).reduce((a, b) => totals[a] <= totals[b] ? a : b);
    group.module.phase = minPhase;
    group.movableItems.forEach(item => { item.phase = minPhase; });
    totals[minPhase] += group.balancingAmps;
  });

  renderAll();
}

// ==================== MAIN DOCUMENT VIEWS ====================
function renderView() {
  const container = document.getElementById('viewContent');
  const viewport = document.querySelector('main.viewport');
  const isFloorplan = state.activeView === 'floorplan';
  const isSchematic = state.activeView === 'schematic';
  viewport.classList.toggle('floorplan-mode', isFloorplan || isSchematic);
  viewport.classList.toggle('schematic-mode', isSchematic);
  viewport.classList.toggle('document-navigation-mode', !isFloorplan && !isSchematic);
  if (!isSchematic) SchematicEditor.cancel();
  if (state.activeView !== 'floorplan' && planCanvasResizeObserver) {
    planCanvasResizeObserver.disconnect();
  }
  if (state.activeView !== 'floorplan' && (fpState.wireRoute || fpState.wireDragging)) {
    cancelWireRoute();
  }
  const docTypeLabel = {
    singleline: 'Enlinjeschema',
    schedule: 'Gruppförteckning',
    cablecalc: 'Kabeldimensionering & Materiallista',
    floorplan: 'Installationsritning',
    schematic: `Kopplingsschema – ${SchematicEditor.active(state.schematics).name}`
  }[state.activeView];
  document.getElementById('tbDocType').textContent = docTypeLabel;

  const sheet = document.getElementById('sheetContainer');
  if (isFloorplan || isSchematic) {
    sheet.style.transform = '';
    sheet.style.zoom = '';
    sheet.style.width = '';
    sheet.style.maxWidth = '';
    sheet.style.top = '';
  }

  if (state.activeView === 'singleline') renderSingleLine(container);
  else if (state.activeView === 'schedule') renderSchedule(container);
  else if (state.activeView === 'cablecalc') renderCableCalc(container);
  else if (state.activeView === 'floorplan') renderFloorplan(container);
  else if (isSchematic) SchematicEditor.render(container, state.schematics);

  if (!isFloorplan && !isSchematic) updateDocumentView();
}

// 1. SINGLE LINE DIAGRAM (SVG)
function getSingleLineWidth() {
  const modWidth = 92;
  const startX = 70;
  return Math.max(960, startX + state.modules.length * modWidth + 60);
}

function renderSingleLine(container) {
  const modWidth = 92;
  const startX = 70;
  const totalW = getSingleLineWidth();
  const busY = 110;
  const buildSvg = (modules, rowOffset = 0, printMode = false) => {
    const rowWidth = printMode
      ? Math.max(960, startX + modules.length * modWidth + 60)
      : totalW;
    let svg = `<svg width="${printMode ? '100%' : rowWidth}" height="470" viewBox="0 0 ${rowWidth} 470" xmlns="http://www.w3.org/2000/svg" style="display:block;font-family:Arial,sans-serif;">`;

    svg += `
      <text x="20" y="32" font-size="13" font-weight="bold" fill="#0f172a">INKOMMANDE MATNING: 400/230V 3N~ TN-S (${state.meta.mainFuse}A)</text>
      <line x1="40" y1="50" x2="40" y2="${busY}" stroke="#0f172a" stroke-width="2.5"/>
      <line x1="33" y1="72" x2="47" y2="82" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="33" y1="78" x2="47" y2="88" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="33" y1="84" x2="47" y2="94" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="40" y1="${busY}" x2="${rowWidth - 30}" y2="${busY}" stroke="#0f172a" stroke-width="3.5"/>
    `;

    modules.forEach((m, i) => {
      const x = startX + i * modWidth + 30;
      svg += `<line x1="${x}" y1="${busY}" x2="${x}" y2="165" stroke="#0f172a" stroke-width="1.8"/>`;
      svg += `<circle cx="${x}" cy="${busY}" r="3.5" fill="#0f172a"/>`;
      svg += `<line x1="${x}" y1="165" x2="${x - 10}" y2="195" stroke="#0f172a" stroke-width="2"/>`;
      if (m.type === 'MAIN') {
        svg += `<circle cx="${x}" cy="165" r="3" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>`;
      } else if (m.type === 'RCD' || m.type === 'RCBO') {
        svg += `<rect x="${x - 14}" y="172" width="10" height="14" fill="none" stroke="#0f172a" stroke-width="1.2"/>`;
        svg += `<text x="${x - 12}" y="182" font-size="8" font-weight="bold">ΔI</text>`;
      } else {
        svg += `<path d="M${x-6},175 L${x-2},175 L${x-2},183 L${x-6},183" fill="none" stroke="#0f172a" stroke-width="1.2"/>`;
      }
      svg += `<line x1="${x}" y1="195" x2="${x}" y2="285" stroke="#0f172a" stroke-width="1.8"/>`;
      if (m.phase === '3-fas') {
        svg += `<line x1="${x-6}" y1="225" x2="${x+6}" y2="233" stroke="#0f172a" stroke-width="1.3"/>`;
        svg += `<line x1="${x-6}" y1="230" x2="${x+6}" y2="238" stroke="#0f172a" stroke-width="1.3"/>`;
        svg += `<line x1="${x-6}" y1="235" x2="${x+6}" y2="243" stroke="#0f172a" stroke-width="1.3"/>`;
      } else {
        svg += `<line x1="${x-6}" y1="230" x2="${x+6}" y2="238" stroke="#0f172a" stroke-width="1.3"/>`;
      }
      svg += `<text x="${x + 8}" y="178" font-size="11" font-weight="bold" fill="#0f172a">${m.nr}</text>`;
      svg += `<text x="${x + 8}" y="191" font-size="10" fill="#334155">${m.rating}A ${m.char !== '-' ? m.char : ''}</text>`;
      svg += `<text x="${x + 8}" y="204" font-size="9" font-weight="bold" fill="#0284c7">${m.phase}</text>`;
      svg += `<g transform="translate(${x - 4}, 295) rotate(90)"><text x="0" y="0" font-size="10" fill="#475569">${m.cable}</text></g>`;
      svg += `<g transform="translate(${x + 10}, 295) rotate(90)"><text x="0" y="0" font-size="10" font-weight="bold" fill="#0f172a">${m.desc.slice(0, 26)}</text></g>`;
    });
    svg += `</svg>`;
    return svg;
  };

  const printRows = [];
  const printModulesPerRow = 8;
  for (let i = 0; i < state.modules.length; i += printModulesPerRow) {
    printRows.push(buildSvg(state.modules.slice(i, i + printModulesPerRow), i, true));
  }

  container.innerHTML = `
    <div class="single-line-screen">${buildSvg(state.modules, 0, false)}</div>
    <div class="single-line-print">${printRows.map(row => `<div class="single-line-print-row">${row}</div>`).join('')}</div>
  `;
}

// 2. GROUP SCHEDULE (GRUPPFÖRTECKNING)
function renderSchedule(container) {
  let rows = state.modules.map(m => `
    <tr>
      <td><strong>${m.nr}</strong></td>
      <td>${getTypeLabel(m.type)}</td>
      <td>${m.rating} A ${m.char !== '-' ? '(' + m.char + ')' : ''}</td>
      <td>${m.phase}</td>
      <td>${m.cable}</td>
      <td>${m.length > 0 ? m.length + ' m' : '-'}</td>
      <td>${m.power > 0 ? m.power + ' W' : '-'}</td>
      <td>${m.desc}</td>
    </tr>
  `).join('');

  container.innerHTML = `
    <div>
      <h2 style="margin:0 0 12px 0;font-size:18px;border-bottom:2px solid #0f172a;padding-bottom:6px;">
        GRUPPFÖRTECKNING — ${state.meta.boardName}
      </h2>
      <table class="doc-table">
        <thead>
          <tr>
            <th style="width:65px;">Grupp</th>
            <th style="width:105px;">Apparat</th>
            <th style="width:95px;">Märkdata</th>
            <th style="width:65px;">Fas</th>
            <th style="width:110px;">Kabel</th>
            <th style="width:70px;">Längd</th>
            <th style="width:80px;">Effekt</th>
            <th>Omfattning / Gruppbeskrivning</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

// 3. CABLE CALCULATION & MATERIAL SHOPPING LIST (SS 436 40 00)
function renderCableCalc(container) {
  const cableTotals = {};
  const dataCableNamesByType = {};

  let rows = state.modules.map(m => {
    if (m.cable && m.cable !== '-' && m.length > 0) {
      cableTotals[m.cable] = (cableTotals[m.cable] || 0) + Number(m.length);
    }

    const c = calcCableMetrics(m);
    if (!c) return '';
    const statusBadge = c.allOk
      ? `<span class="status-pill st-ok">GODKÄND</span>`
      : `<span class="status-pill st-err">ÅTGÄRD KRÄVS</span>`;
    const sourceBadge = m.autoLen
      ? `<span style="font-size:10px;background:#e0f2fe;color:#0369a1;padding:1px 5px;border-radius:3px;font-weight:700;margin-left:4px;">Ritning</span>`
      : '';

    return `
      <tr>
        <td><strong>${m.nr}</strong> (${m.desc})</td>
        <td>${m.rating}A ${m.char}</td>
        <td>${m.cable} — <strong>${m.length} m</strong>${sourceBadge}</td>
        <td>${c.Ib} A / ${c.iz} A</td>
        <td style="color:${c.dropOk ? '#166534' : '#991b1b'};font-weight:700;">${c.dU} V (${c.dUPct}%)</td>
        <td>${c.zLoop} mΩ</td>
        <td style="color:${c.tripOk ? '#166534' : '#991b1b'};font-weight:700;">${c.ikMin} A (krav ${c.iaReq} A)</td>
        <td>${c.maxLengthTrip} m</td>
        <td>${statusBadge}</td>
      </tr>
    `;
  }).join('');

  const dataCableRoutes = getDataCableRoutes();
  dataCableRoutes.forEach(route => {
    const cableType = getDataCableMaterialLabel(route);
    cableTotals[cableType] = (cableTotals[cableType] || 0) + route.lengthMeters;
    if (!dataCableNamesByType[cableType]) dataCableNamesByType[cableType] = [];
    if (!dataCableNamesByType[cableType].includes(route.name)) {
      dataCableNamesByType[cableType].push(route.name);
    }
  });
  const dataCableWarnings = getDataCableWarnings();
  const warningsByType = {};
  dataCableWarnings.forEach(warning => {
    const cableType = getDataCableMaterialLabel(warning);
    if (!warningsByType[cableType]) warningsByType[cableType] = [];
    warningsByType[cableType].push(warning.warningText);
  });

  const bomRows = Object.entries(cableTotals).map(([cableName, netMeters]) => {
    const orderMeters = Math.ceil(netMeters * 1.15);
    const cableNames = dataCableNamesByType[cableName] || [];
    const cableWarnings = warningsByType[cableName] || [];
    const netLength = cableNames.length
      ? formatDataCableMeters(netMeters)
      : `${netMeters} m`;
    return `
      <tr>
        <td>
          <strong>${escapeHtml(cableName)}</strong>
          ${cableNames.length ? `<br><span style="font-size:11px;color:#475569;">${cableNames.map(escapeHtml).join(', ')}</span>` : ''}
          ${cableWarnings.map(warning => `<br><span style="font-size:11px;color:#b91c1c;font-weight:700;">${escapeHtml(warning)}</span>`).join('')}
        </td>
        <td>${netLength}</td>
        <td><strong>${orderMeters} m</strong> <span style="color:#64748b;font-size:11px;">(inkl. 15% kapspill)</span></td>
      </tr>
    `;
  }).join('');

  container.innerHTML = `
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #0f172a;padding-bottom:6px;margin-bottom:12px;">
        <h2 style="margin:0;font-size:18px;">KABELBERÄKNING & UTLÖSNINGSVILLKOR (SS 436 40 00)</h2>
        <span style="font-size:12px;font-weight:700;">Zför = ${Number(state.meta.zPre).toFixed(1)} mΩ | Max ΔU = 4,0% | Utlösning ≤ 0,4 s</span>
      </div>
      <table class="doc-table">
        <thead>
          <tr>
            <th>Grupp</th>
            <th>Skydd</th>
            <th>Kabel & Längd</th>
            <th>Ib / Iz</th>
            <th>Spänningsfall ΔU</th>
            <th>Slingimp. Zs</th>
            <th>Ik,min (0,4s)</th>
            <th>Max längd</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>${rows || '<tr><td colspan="9">Inga avgående grupper tillagda ännu.</td></tr>'}</tbody>
      </table>

      <h3 style="margin:20px 0 8px 0;font-size:15px;border-bottom:1.5px solid #0f172a;padding-bottom:4px;">
        MATERIALLISTA / INKÖPSUNDERLAG KABEL (SYNKAD MED PLANRITNING)
      </h3>
      <table class="doc-table" style="max-width:560px;">
        <thead>
          <tr>
            <th>Kabeltyp</th>
            <th>Beräknad nettosträng</th>
            <th>Rekommenderat inköp</th>
          </tr>
        </thead>
        <tbody>${bomRows || '<tr><td colspan="3">Inga kabellängder angivna ännu.</td></tr>'}</tbody>
      </table>

      <p style="font-size:11px;color:#475569;margin-top:10px;">
        Beräkning enligt SS 436 40 00 vid ledartemperatur 70 °C (ρ = 0,0225 Ω·mm²/m) och spänningsfaktor c = 0,95. Grupper märkta <em>Ritning</em> beräknas automatiskt från den sammanlagda längden på dragna ledningar i planritningen.
      </p>
    </div>
  `;
}

// 4. 2D FLOORPLAN, MAGNETIC WALL ALIGNMENT & IEC SYMBOLS
let fpState = {
  dragging: false,
  panning: false,
  wireRoute: null,
  wirePreviewPoint: null,
  wireDragging: false,
  wireDragMoved: false,
  wireDragStart: null,
  wireDragGroup: null,
  wireDragLayerId: null,
  wireDragStartScreenX: 0,
  wireDragStartScreenY: 0,
  ignoreNextWireClick: false,
  panStartX: 0,
  panStartY: 0,
  panOffsetX: 0,
  panOffsetY: 0,
  startX: 0,
  startY: 0,
  currentFreehand: null,
  selectedItem: null,
  hoveredItem: null,
  dragOffsetX: 0,
  dragOffsetY: 0,
  dragWallMode: null,
  origWireRoute: null,
  previewSym: null,
  backgroundImage: null,
  backgroundSrc: null
};
let wireRouteSequence = 0;
let floorplanDocumentMoveHandler = null;

function getFloorplanView() {
  if (!state.floorplan.view || typeof state.floorplan.view !== 'object') {
    state.floorplan.view = { zoom: 1, offsetX: 0, offsetY: 0 };
  }
  const view = state.floorplan.view;
  view.zoom = Number.isFinite(view.zoom) ? Math.min(4, Math.max(0.25, view.zoom)) : 1;
  view.offsetX = Number.isFinite(view.offsetX) ? view.offsetX : 0;
  view.offsetY = Number.isFinite(view.offsetY) ? view.offsetY : 0;
  return view;
}

function updateFloorplanZoomDisplay() {
  const zoomLevel = document.getElementById('zoomLevel');
  if (zoomLevel) zoomLevel.textContent = `${Math.round(getFloorplanView().zoom * 100)}%`;
}

function getFloorplanWorldCenter() {
  const canvas = document.getElementById('planCanvas');
  if (!canvas) return { x: 490, y: 225 };
  const rect = canvas.getBoundingClientRect();
  const view = getFloorplanView();
  return {
    x: (rect.width / 2 - view.offsetX) / view.zoom,
    y: (rect.height / 2 - view.offsetY) / view.zoom
  };
}

function zoomFloorplan(factor, anchorX, anchorY) {
  const canvas = document.getElementById('planCanvas');
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const view = getFloorplanView();
  const x = Number.isFinite(anchorX) ? anchorX : rect.width / 2;
  const y = Number.isFinite(anchorY) ? anchorY : rect.height / 2;
  const nextZoom = Math.min(4, Math.max(0.25, view.zoom * factor));
  const worldX = (x - view.offsetX) / view.zoom;
  const worldY = (y - view.offsetY) / view.zoom;
  view.zoom = nextZoom;
  view.offsetX = x - worldX * nextZoom;
  view.offsetY = y - worldY * nextZoom;
  updateFloorplanZoomDisplay();
  drawFloorplan();
}

function resetFloorplanView() {
  state.floorplan.view = { zoom: 1, offsetX: 0, offsetY: 0 };
  updateFloorplanZoomDisplay();
  drawFloorplan();
}

function updateDocumentView() {
  if (state.activeView === 'floorplan' || state.activeView === 'schematic') return;
  const stage = document.getElementById('documentStage');
  const sheet = document.getElementById('sheetContainer');
  const zoomLevel = document.getElementById('documentZoomLevel');
  if (!stage || !sheet || !zoomLevel) return;
  const baseWidth = Math.max(1, Math.min(1060, stage.clientWidth - 40));
  const sheetWidth = state.activeView === 'singleline'
    ? Math.max(baseWidth, getSingleLineWidth() + 48)
    : baseWidth;
  sheet.style.width = `${sheetWidth}px`;
  sheet.style.maxWidth = state.activeView === 'singleline' ? 'none' : '1060px';
  sheet.style.zoom = String(documentView.zoom);
  sheet.style.top = `${20 / documentView.zoom}px`;
  sheet.style.transform = `translate(calc(-50% + ${documentView.offsetX / documentView.zoom}px), ${documentView.offsetY / documentView.zoom}px)`;
  zoomLevel.textContent = `${Math.round(documentView.zoom * 100)}%`;
}

function zoomDocumentView(factor, anchorX, anchorY) {
  const stage = document.getElementById('documentStage');
  if (!stage || state.activeView === 'floorplan' || state.activeView === 'schematic') return;
  const rect = stage.getBoundingClientRect();
  const originX = rect.width / 2;
  const originY = 20;
  const x = Number.isFinite(anchorX) ? anchorX : originX;
  const y = Number.isFinite(anchorY) ? anchorY : rect.height / 2;
  const nextZoom = Math.min(4, Math.max(0.25, documentView.zoom * factor));
  const worldX = (x - originX - documentView.offsetX) / documentView.zoom;
  const worldY = (y - originY - documentView.offsetY) / documentView.zoom;
  documentView.zoom = nextZoom;
  documentView.offsetX = x - originX - worldX * nextZoom;
  documentView.offsetY = y - originY - worldY * nextZoom;
  updateDocumentView();
}

function resetDocumentView() {
  documentView.zoom = 1;
  documentView.offsetX = 0;
  documentView.offsetY = 0;
  updateDocumentView();
}

function formatWallMeters(pxLength) {
  const m = (pxLength / GRID_PX) * (state.floorplan.metersPerGrid || 0.5);
  return m.toFixed(1).replace('.', ',') + ' m';
}

function formatDataCableMeters(meters) {
  return `${meters.toFixed(1).replace('.', ',')} m`;
}

function createWireRoute(group, layerId, points) {
  const route = { group, layerId, points };
  if (layerId === 'tele-data') {
    const name = String(state.floorplan.dataCableName || '').trim().slice(0, 60);
    route.dataCableName = name || 'Datakabel 1';
    route.dataCableType = getDataCablePreset(state.floorplan.dataCableType).id;
    route.dataCablePoe = state.floorplan.dataCablePoe === true;
  }
  return route;
}

function getDataCableRoutes() {
  const routes = new Map();
  const metersPerGrid = state.floorplan.metersPerGrid || 0.5;

  state.floorplan.items.forEach(item => {
    if (item.kind !== 'wire' || getFloorplanItemLayerId(item) !== 'tele-data') return;
    const routeKey = item.routeId || item;
    let route = routes.get(routeKey);
    if (!route) {
      route = {
        name: item.dataCableName || 'Datakabel',
        preset: getDataCablePreset(item.dataCableType),
        poe: item.dataCablePoe === true,
        lengthPx: 0,
        items: []
      };
      routes.set(routeKey, route);
    }
    route.lengthPx += Math.hypot(item.x2 - item.x1, item.y2 - item.y1);
    route.items.push(item);
  });

  return Array.from(routes.values()).map(route => ({
    ...route,
    lengthMeters: (route.lengthPx / GRID_PX) * metersPerGrid
  }));
}

function getDataCableMaterialLabel(route) {
  return `${route.preset.label}${route.poe ? ' (PoE)' : ''}`;
}

function getDataCableWarningText(route) {
  const length = formatDataCableMeters(route.lengthMeters);
  const name = route.name;
  if (route.preset.id === 'cat6') {
    const supportedLength = route.lengthMeters <= 100
      ? 'Cat 6 stöder 10 Gbit/s upp till 55 m (1 Gbit/s upp till 100 m).'
      : 'Cat 6 överskrider även 100 m, vilket är riktvärdet för 1 Gbit/s.';
    return `Varning: ${name} (${route.preset.label}) är ${length}. ${supportedLength}`;
  }
  return `Varning: ${name} (${route.preset.label}) är ${length}, över angiven maxlängd ${route.preset.warningLimitM} m.`;
}

function getDataCableWarnings() {
  return getDataCableRoutes()
    .filter(route => route.lengthMeters > route.preset.warningLimitM)
    .map(route => ({ ...route, warningText: getDataCableWarningText(route) }));
}

function getAlignedSymbolPlacement(sym, rawX, rawY) {
  const snapFull = v => Math.round(v / GRID_PX) * GRID_PX;
  const snapHalf = v => Math.round(v / HALF_GRID_PX) * HALF_GRID_PX;
  const screenToWorld = 1 / getFloorplanView().zoom;

  if (DOOR_SYMS.has(sym) || sym === 'window') {
    if (state.floorplan.wallSnap === false) {
      return { x: rawX, y: rawY, rot: 0, snappedToWall: false };
    }
    let bestWall = null;
    let bestDist = 24 * screenToWorld;
    let projX = rawX;
    let projY = rawY;

    state.floorplan.items.forEach(it => {
      if (it.kind !== 'wall' || !isFloorplanLayerVisible(getFloorplanItemLayerId(it))) return;
      const d = distToSegment(rawX, rawY, it.x1, it.y1, it.x2, it.y2);
      if (d < bestDist) {
        bestDist = d;
        bestWall = it;
        const l2 = (it.x2 - it.x1) ** 2 + (it.y2 - it.y1) ** 2 || 1;
        let t = ((rawX - it.x1) * (it.x2 - it.x1) + (rawY - it.y1) * (it.y2 - it.y1)) / l2;
        t = Math.max(0.05, Math.min(0.95, t));
        projX = it.x1 + t * (it.x2 - it.x1);
        projY = it.y1 + t * (it.y2 - it.y1);
      }
    });

    if (bestWall) {
      const isHorizontal = Math.abs(bestWall.x2 - bestWall.x1) >= Math.abs(bestWall.y2 - bestWall.y1);
      const rot = sym === 'window' ? (isHorizontal ? 0 : 90) : (isHorizontal ? 90 : 0);
      return { x: projX, y: projY, rot, snappedToWall: true };
    }
    return { x: snapFull(rawX), y: snapFull(rawY), rot: 0, snappedToWall: false };
  }

  if (WALL_MOUNTED_SYMS.has(sym) && state.floorplan.wallSnap !== false) {
    let bestWall = null;
    let bestDist = 30 * screenToWorld;
    let closestPt = null;

    state.floorplan.items.forEach(it => {
      if (it.kind !== 'wall' || !isFloorplanLayerVisible(getFloorplanItemLayerId(it))) return;
      const l2 = (it.x2 - it.x1) ** 2 + (it.y2 - it.y1) ** 2;
      if (l2 === 0) return;
      let t = ((rawX - it.x1) * (it.x2 - it.x1) + (rawY - it.y1) * (it.y2 - it.y1)) / l2;
      t = Math.max(0.02, Math.min(0.98, t));
      const cx = it.x1 + t * (it.x2 - it.x1);
      const cy = it.y1 + t * (it.y2 - it.y1);
      const d = Math.hypot(rawX - cx, rawY - cy);
      if (d < bestDist) {
        bestDist = d;
        bestWall = it;
        closestPt = { cx, cy };
      }
    });

    if (bestWall && closestPt) {
      const dx = bestWall.x2 - bestWall.x1;
      const dy = bestWall.y2 - bestWall.y1;
      const len = Math.hypot(dx, dy) || 1;
      let nx = -dy / len;
      let ny = dx / len;
      const side = (rawX - closestPt.cx) * nx + (rawY - closestPt.cy) * ny;
      if (side < -0.01 || (Math.abs(side) <= 0.01 && (nx > 0.01 || (Math.abs(nx) <= 0.01 && ny > 0)))) {
        nx = -nx;
        ny = -ny;
      }

      const wallOffset = (sym === 'board' ? 11 : 12) * getFloorplanSymbolScale(sym);
      const x = Math.round(closestPt.cx + nx * wallOffset);
      const y = Math.round(closestPt.cy + ny * wallOffset);
      let rot;
      if (WALL_ALIGNED_SYMS.has(sym)) {
        rot = (Math.atan2(dy, dx) * 180) / Math.PI;
        if (rot > 90) rot -= 180;
        if (rot <= -90) rot += 180;
      } else {
        const normalAngle = (Math.atan2(ny, nx) * 180) / Math.PI;
        const facingOffset = WALL_SOCKET_SYMS.has(sym) ? -90 : 90;
        rot = (normalAngle + facingOffset + 360) % 360;
      }

      return { x, y, rot, snappedToWall: true };
    }
  }

  return { x: rawX, y: rawY, rot: 0, snappedToWall: false };
}

function renderFloorplan(container) {
  getFloorplanView();
  const layers = state.floorplan.layers;
  const activeLayer = getFloorplanLayer(state.floorplan.activeLayerId);
  const activeTools = activeLayer && activeLayer.visible ? activeLayer.tools : [];
  const toolbarTools = activeTools.filter(tool => !tool.id.startsWith('sym:'));
  const symbolTools = activeTools.filter(tool => tool.id.startsWith('sym:'));

  const electricalGroups = getElectricalGroups();
  const groupOpts = [
    `<option value="" ${state.floorplan.activeGroup ? '' : 'selected'}>Ingen grupp</option>`,
    ...electricalGroups.map(group =>
      `<option value="${escapeHtml(group.nr)}" ${String(state.floorplan.activeGroup) === String(group.nr) ? 'selected' : ''}>Gr. ${escapeHtml(group.nr)} (${escapeHtml(String(group.desc || '').slice(0, 18))})</option>`
    )
  ].join('');

  const mpg = state.floorplan.metersPerGrid || 0.5;
  const scaleText = mpg === 0.25 ? 'Skala 1:25 (1 ruta = 0,25 m)' : mpg === 1.0 ? 'Skala 1:100 (1 ruta = 1,0 m)' : 'Skala 1:50 (1 ruta = 0,5 m)';
  const wallSnapOn = state.floorplan.wallSnap !== false;
  const interactionHint = isWireTool(state.floorplan.tool)
    ? 'Dra mellan hörn eller klicka för punkter • dubbelklicka eller klicka på senaste punkten för att avsluta • Esc avbryter'
    : 'Med Flytta / panorera: dra ett objekt för att flytta det, eller dra på tom yta för att panorera • Rulla för zoom';

  container.innerHTML = `
    <div class="floorplan-editor">
      <div class="plan-toolbar no-print">
        <div class="plan-toolbar-row">
          <span class="tool-group-label">Navigering:</span>
          <button class="tool-btn ${['hand', 'pan'].includes(state.floorplan.tool) ? 'active' : ''}" onclick="setPlanTool('hand')">🖐 Flytta / panorera</button>
          <button class="tool-btn ${state.floorplan.showWallDimensions !== false ? 'active' : ''}" onclick="toggleWallDimensions()" title="Visa eller dölj mått för väggar och stomme">📏 Väggmått: ${state.floorplan.showWallDimensions !== false ? 'Visa' : 'Dölj'}</button>
          <button class="tool-btn" onclick="rotateSelected()" title="Rotera markerad dörr, fönster eller symbol 90° (Tangent R)">↻ Rotera 90°</button>
          <button class="tool-btn" onclick="mirrorSelectedDoor()" title="Spegla markerad dörr åt andra hållet (Tangent M)">↔ Spegla dörr</button>
          <button class="tool-btn" onclick="deleteSelected()" title="Ta bort markerat objekt (Delete)">🗑 Ta bort</button>
          <button class="tool-btn" onclick="undoPlan()">↶ Ångra</button>
        </div>
        <div class="plan-toolbar-row" style="border-top:1px solid #334155;padding-top:5px;">
          <span class="tool-group-label">${activeLayer ? activeLayer.label : 'Lager'}:</span>
          ${toolbarTools.map(tool => `<button class="tool-btn ${state.floorplan.tool===tool.id?'active':''}" onclick="setPlanTool('${tool.id}')">${tool.label}</button>`).join('')}
          ${activeLayer && activeLayer.id === 'tele-data' ? `
            <label style="display:flex;align-items:center;gap:4px;font-size:11px;color:#cbd5e1;">
              Kabelnamn
              <input aria-label="Namn på datakabel" value="${escapeHtml(state.floorplan.dataCableName)}" maxlength="60" oninput="updateDataCableName(this.value)" style="width:145px;background:#1e293b;color:#fff;border:1px solid #475569;padding:3px 6px;border-radius:4px;">
            </label>
            <label style="display:flex;align-items:center;gap:4px;font-size:11px;color:#cbd5e1;">
              Modell
              <select aria-label="Datakabelmodell" title="${getDataCablePreset(state.floorplan.dataCableType).use}" onchange="updateDataCableType(this.value)" style="background:#1e293b;color:#fff;border:1px solid #475569;padding:3px 6px;border-radius:4px;">
                ${DATA_CABLE_PRESETS.map(preset => `<option value="${preset.id}" title="${preset.use}" ${state.floorplan.dataCableType===preset.id?'selected':''}>${preset.label} — ${preset.speed} · ${preset.bandwidth}</option>`).join('')}
              </select>
            </label>
            <label style="display:flex;align-items:center;gap:4px;font-size:11px;color:#cbd5e1;">
              <input type="checkbox" ${state.floorplan.dataCablePoe ? 'checked' : ''} onchange="updateDataCablePoe(this.checked)">
              PoE-kabel
            </label>
            <label style="display:flex;align-items:center;gap:4px;font-size:11px;color:#cbd5e1;">
              <input type="checkbox" ${state.floorplan.networkDevicePoe ? 'checked' : ''} onchange="updateNetworkDevicePoe(this.checked)">
              Enhet PoE-driven
            </label>
          ` : ''}
          ${activeLayer && !activeLayer.visible ? '<span class="tool-group-label">Lagret är dolt. Markera Visa för att rita i det.</span>' : ''}
          ${activeLayer && activeLayer.visible && activeLayer.id === 'power' ? `
            <span class="tool-group-label">Aktiv grupp:</span>
            <select aria-label="Aktiv grupp för nya elobjekt och kraftkablar" onchange="state.floorplan.activeGroup=this.value" style="background:#1e293b;color:#fff;border:1px solid #475569;padding:3px 6px;border-radius:4px;">
              ${groupOpts}
            </select>
          ` : ''}
          <label style="display:flex;align-items:center;gap:4px;font-size:11px;color:#cbd5e1;" title="Styr endast varningsvisningen, inte ritning eller beräkning.">
            <input type="checkbox" ${state.floorplan.loadWarningsEnabled ? 'checked' : ''} onchange="updateLoadWarningSettings(this.checked)">
            Belastningsvarningar
          </label>
          <label style="display:flex;align-items:center;gap:4px;font-size:11px;color:#cbd5e1;">
            Varning vid
            <select aria-label="Gräns för varning nära maxbelastning" onchange="updateLoadWarningSettings(state.floorplan.loadWarningsEnabled, Number(this.value))" style="background:#1e293b;color:#fff;border:1px solid #475569;padding:3px 6px;border-radius:4px;">
              ${[70, 80, 90].map(percent => `<option value="${percent}" ${state.floorplan.loadWarningThreshold === percent ? 'selected' : ''}>${percent}%</option>`).join('')}
            </select>
          </label>
          <button class="tool-btn ${wallSnapOn ? 'active' : ''}" onclick="toggleWallSnap()"           title="Snäpper enbart väggmonterade symboler mot väggens insida. Vägg, kabel och övriga symboler läggs fritt.">
            🧲 Väggmagnet: ${wallSnapOn ? 'PÅ' : 'AV'}
          </button>
          <select onchange="setPlanScale(Number(this.value))" style="background:#1e293b;color:#38bdf8;border:1px solid #475569;padding:3px 6px;border-radius:4px;font-weight:600;">
            <option value="0.25" ${mpg===0.25?'selected':''}>1 ruta = 0,25 m</option>
            <option value="0.5" ${mpg===0.5?'selected':''}>1 ruta = 0,5 m</option>
            <option value="1" ${mpg===1?'selected':''}>1 ruta = 1,0 m</option>
          </select>
          <span class="tool-group-label">Zoom:</span>
          <button type="button" class="tool-btn" onclick="zoomFloorplan(0.8)" title="Zooma ut">−</button>
          <span id="zoomLevel" style="min-width:42px;text-align:center;font-size:11px;">${Math.round(getFloorplanView().zoom * 100)}%</span>
          <button type="button" class="tool-btn" onclick="zoomFloorplan(1.25)" title="Zooma in">+</button>
          <button type="button" class="tool-btn" onclick="resetFloorplanView()" title="Återställ zoom och position">Återställ vy</button>
          <button class="tool-btn" style="margin-left:auto;" onclick="clearPlan()">Rensa ritning</button>
        </div>
        <div class="plan-toolbar-row" style="border-top:1px solid #334155;padding-top:5px;">
          <span class="tool-group-label">Bakgrundsritning:</span>
          <button class="tool-btn" onclick="document.getElementById('floorplanBackgroundInput').click()">📎 Ladda upp ritning</button>
          <input id="floorplanBackgroundInput" type="file" accept="image/*" onchange="uploadFloorplanBackground(this)" style="display:none;">
          ${state.floorplan.background ? `
            <label>Bredd (m) <input type="number" value="${state.floorplan.background.widthMeters}" min="0.1" step="0.1" onchange="updateFloorplanBackground('widthMeters', Number(this.value))" style="width:68px;"></label>
            <label>Höjd (m) <input type="number" value="${state.floorplan.background.heightMeters}" min="0.1" step="0.1" onchange="updateFloorplanBackground('heightMeters', Number(this.value))" style="width:68px;"></label>
            <button class="tool-btn" onclick="toggleFloorplanBackgroundAspectRatio()" title="Lås eller lås upp bildens proportioner">${state.floorplan.background.lockAspectRatio !== false ? '🔒 Låst' : '🔓 Olåst'}</button>
            <label>X <input type="number" value="${state.floorplan.background.x}" step="10" onchange="updateFloorplanBackground('x', Number(this.value))" style="width:62px;"></label>
            <label>Y <input type="number" value="${state.floorplan.background.y}" step="10" onchange="updateFloorplanBackground('y', Number(this.value))" style="width:62px;"></label>
            <label>Synlighet <input type="range" min="10" max="100" value="${Math.round((state.floorplan.background.opacity ?? 0.65) * 100)}" oninput="updateFloorplanBackground('opacity', Number(this.value) / 100)"></label>
            <button class="tool-btn" onclick="centerFloorplanBackground()">Centrera</button>
            <button class="tool-btn btn-danger" onclick="removeFloorplanBackground()">Ta bort ritning</button>
          ` : '<span style="font-size:11px;color:#94a3b8;">PNG, JPG eller annan bild.</span>'}
        </div>
      </div>

      <div id="dataCableWarnings" class="data-cable-warnings" role="alert" aria-live="polite" style="display:none;"></div>
      <div id="floorplanLoadWarnings" class="load-check-list" role="status" aria-live="polite"></div>
      <div class="floorplan-layout">
        <div class="floorplan-canvas-area">
          <div class="plan-canvas-wrap" id="planWrap">
            <canvas id="planCanvas" width="980" height="450"></canvas>
          </div>
        </div>
        <div id="floorplanInspector" class="load-inspector load-inspector-popover no-print" role="region" aria-label="Belastningsinformation för markerat objekt"></div>
        <aside class="symbol-palette no-print" aria-label="${activeLayer ? activeLayer.label + ' verktyg' : 'Planritningsverktyg'}">
          <p class="symbol-palette-title">Ritningslager</p>
          <div class="plan-layer-controls" aria-label="Välj och visa ritningslager">
            ${layers.map(layer => `
              <div class="plan-layer-control">
                <button type="button" class="tool-btn ${state.floorplan.activeLayerId===layer.id?'active':''}" aria-pressed="${state.floorplan.activeLayerId===layer.id}" onclick="setActivePlanLayer('${layer.id}')">${layer.label}</button>
                <label class="plan-layer-visibility" title="Visa eller dölj lagret ${layer.label}">
                  <input type="checkbox" ${layer.visible?'checked':''} onchange="setFloorplanLayerVisibility('${layer.id}', this.checked)">
                  Visa
                </label>
              </div>
            `).join('')}
          </div>
          <p class="symbol-palette-title">${activeLayer ? activeLayer.label + ' – Verktyg' : 'Planritningsverktyg'}</p>
          <div class="symbol-grid">
            ${symbolTools.map(tool => `<button type="button" class="tool-btn symbol-tool-btn ${state.floorplan.tool===tool.id?'active':''}" title="${tool.label}" onclick="setPlanTool('${tool.id}')">${tool.label}</button>`).join('')}
            ${activeLayer && !activeLayer.visible ? '<span class="tool-group-label">Lagret är dolt.</span>' : ''}
          </div>
        </aside>
      </div>
      <div class="plan-footer-bar">
        <span>Rutnät: <strong>1 ruta = ${String(mpg).replace('.', ',')} m (${mpg * 1000} mm)</strong> • ${scaleText}</span>
        <span style="color:#334155;font-weight:500;">${interactionHint}</span>
      </div>
    </div>
  `;

  initFloorplanCanvas();
  updateFloorplanInspector();
  updateBalancePanel();
}

let planCanvasResizeObserver = null;

function resizeFloorplanCanvas() {
  const canvas = document.getElementById('planCanvas');
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const pixelRatio = window.devicePixelRatio || 1;
  const width = Math.round(rect.width * pixelRatio);
  const height = Math.round(rect.height * pixelRatio);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  drawFloorplan();
}

window.addEventListener('resize', resizeFloorplanCanvas);
window.addEventListener('beforeprint', () => {
  resizeFloorplanCanvas();
  updatePrintLoadWarnings(calculateElectricalLoadStatus());
  const printPageStyle = document.getElementById('dynamicPrintPageStyle');
  if (printPageStyle) {
    printPageStyle.textContent = state.activeView === 'schematic'
      ? SchematicEditor.printPageStyle()
      : '@page { margin: 8mm; }';
  }
});
window.addEventListener('afterprint', resizeFloorplanCanvas);

function toggleWallSnap() {
  state.floorplan.wallSnap = !(state.floorplan.wallSnap !== false);
  renderView();
}

function toggleWallDimensions() {
  if (!state.floorplan || typeof state.floorplan !== 'object') state.floorplan = {};
  state.floorplan.showWallDimensions = state.floorplan.showWallDimensions === false;
  renderView();
}

function setActivePlanLayer(layerId) {
  const layer = getFloorplanLayer(layerId);
  if (!layer) return;
  if (fpState.wireRoute || fpState.wireDragging) cancelWireRoute();
  state.floorplan.activeLayerId = layer.id;
  state.floorplan.tool = 'hand';
  fpState.selectedItem = null;
  fpState.hoveredItem = null;
  fpState.previewSym = null;
  fpState.dragging = false;
  fpState.currentFreehand = null;
  renderView();
}

function setFloorplanLayerVisibility(layerId, visible) {
  const layer = getFloorplanLayer(layerId);
  if (!layer) return;
  layer.visible = visible;

  const selectedItem = fpState.selectedItem;
  const hoveredItem = fpState.hoveredItem;
  const freehandLayerId = fpState.currentFreehand
    ? getFloorplanItemLayerId(fpState.currentFreehand)
    : null;
  if ((selectedItem && getFloorplanItemLayerId(selectedItem) === layerId) ||
      (hoveredItem && getFloorplanItemLayerId(hoveredItem) === layerId) ||
      (freehandLayerId === layerId)) {
    fpState.selectedItem = null;
    fpState.hoveredItem = null;
    fpState.dragging = false;
    fpState.currentFreehand = null;
    fpState.origWireRoute = null;
  }
  if (!visible && fpState.previewSym &&
      getFloorplanItemLayerId(fpState.previewSym) === layerId) {
    fpState.previewSym = null;
  }

  if (!visible &&
      ((fpState.wireRoute && fpState.wireRoute.layerId === layerId) ||
       (fpState.wireDragging && fpState.wireDragLayerId === layerId))) {
    cancelWireRoute();
  }

  if (state.floorplan.activeLayerId === layerId && !visible) {
    fpState.dragging = false;
    fpState.currentFreehand = null;
    const nextLayer = state.floorplan.layers.find(candidate => candidate.visible);
    if (nextLayer) {
      state.floorplan.activeLayerId = nextLayer.id;
      state.floorplan.tool = 'hand';
    } else {
      state.floorplan.tool = 'hand';
    }
  }
  renderView();
}

function setPlanTool(t) {
  if (t === 'pan') t = 'hand';
  const layer = getFloorplanLayer(state.floorplan.activeLayerId);
  if (t !== 'hand' &&
      (!layer || !layer.visible || !layer.tools.some(tool => tool.id === t))) return;
  const currentPalette = document.querySelector('.symbol-palette');
  const paletteScrollTop = currentPalette ? currentPalette.scrollTop : 0;
  if (!isWireTool(t) && (fpState.wireRoute || fpState.wireDragging)) cancelWireRoute();
  state.floorplan.tool = t;
  fpState.hoveredItem = null;
  fpState.previewSym = null;
  renderView();
  const updatedPalette = document.querySelector('.symbol-palette');
  if (updatedPalette) updatedPalette.scrollTop = paletteScrollTop;
}

function updateDataCableName(name) {
  state.floorplan.dataCableName = String(name).slice(0, 60);
}

function updateDataCableType(typeId) {
  state.floorplan.dataCableType = getDataCablePreset(typeId).id;
}

function updateDataCablePoe(enabled) {
  state.floorplan.dataCablePoe = enabled === true;
}

function updateNetworkDevicePoe(enabled) {
  state.floorplan.networkDevicePoe = enabled === true;
}

function setPlanScale(val) {
  state.floorplan.metersPerGrid = val;
  syncCableLengthsFromFloorplan();
  renderSidebar();
  renderView();
}

function uploadFloorplanBackground(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    alert('Välj en bildfil, till exempel PNG eller JPG.');
    input.value = '';
    return;
  }

  const reader = new FileReader();
  reader.onload = ev => {
    const img = new Image();
    img.onload = () => {
      const maxW = 780;
      const maxH = 360;
      const fitScale = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight, 1);
      const fitW = img.naturalWidth * fitScale;
      const fitH = img.naturalHeight * fitScale;
      const mpg = state.floorplan.metersPerGrid || 0.5;
      const center = getFloorplanWorldCenter();

      state.floorplan.background = {
        src: ev.target.result,
        x: center.x - fitW / 2,
        y: center.y - fitH / 2,
        widthMeters: (fitW / GRID_PX) * mpg,
        heightMeters: (fitH / GRID_PX) * mpg,
        aspectRatio: img.naturalWidth / img.naturalHeight,
        lockAspectRatio: true,
        opacity: 0.65
      };
      fpState.backgroundImage = null;
      fpState.backgroundSrc = null;
      renderView();
    };
    img.onerror = () => alert('Bilden kunde inte läsas.');
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
  input.value = '';
}

function updateFloorplanBackground(key, value) {
  const bg = state.floorplan.background;
  if (!bg || !Number.isFinite(value)) return;
  if ((key === 'widthMeters' || key === 'heightMeters') && value <= 0) return;
  const aspectRatio = bg.aspectRatio || bg.widthMeters / bg.heightMeters;
  bg[key] = value;
  if (bg.lockAspectRatio !== false && (key === 'widthMeters' || key === 'heightMeters')) {
    bg.aspectRatio = aspectRatio;
    if (key === 'widthMeters') {
      bg.heightMeters = value / aspectRatio;
    } else {
      bg.widthMeters = value * aspectRatio;
    }
    renderView();
    return;
  }
  drawFloorplan();
}

function toggleFloorplanBackgroundAspectRatio() {
  const bg = state.floorplan.background;
  if (!bg) return;
  bg.lockAspectRatio = bg.lockAspectRatio === false;
  if (!bg.aspectRatio && bg.widthMeters > 0 && bg.heightMeters > 0) {
    bg.aspectRatio = bg.widthMeters / bg.heightMeters;
  }
  renderView();
}

function centerFloorplanBackground() {
  const bg = state.floorplan.background;
  if (!bg) return;
  const mpg = state.floorplan.metersPerGrid || 0.5;
  const w = (bg.widthMeters / mpg) * GRID_PX;
  const h = (bg.heightMeters / mpg) * GRID_PX;
  const center = getFloorplanWorldCenter();
  bg.x = center.x - w / 2;
  bg.y = center.y - h / 2;
  renderView();
}

function removeFloorplanBackground() {
  state.floorplan.background = null;
  fpState.backgroundImage = null;
  fpState.backgroundSrc = null;
  renderView();
}

function rotateSelected() {
  const target = fpState.selectedItem || fpState.hoveredItem;
  if (target && target.kind === 'sym' && isFloorplanLayerVisible(getFloorplanItemLayerId(target))) {
    target.rot = ((target.rot || 0) + 90) % 360;
    drawFloorplan();
  }
}

function mirrorSelectedDoor() {
  const target = fpState.selectedItem || fpState.hoveredItem;
  if (target && target.kind === 'sym' && (target.sym === 'door' || target.sym === 'patio_door') &&
      isFloorplanLayerVisible(getFloorplanItemLayerId(target))) {
    target.mirrored = !target.mirrored;
    drawFloorplan();
  }
}

function deleteSelected() {
  const target = fpState.selectedItem || fpState.hoveredItem;
  if (target) {
    if (!isFloorplanLayerVisible(getFloorplanItemLayerId(target))) {
      fpState.selectedItem = null;
      fpState.hoveredItem = null;
      return;
    }
    state.floorplan.items = state.floorplan.items.filter(i => {
      if (target.kind === 'wire' && target.routeId) return i.routeId !== target.routeId;
      return i !== target;
    });
    fpState.selectedItem = null;
    fpState.hoveredItem = null;
    syncCableLengthsFromFloorplan();
    renderSidebar();
    drawFloorplan();
    updateFloorplanInspector();
  }
}

function undoPlan() {
  if (fpState.wireRoute) {
    if (fpState.wireRoute.points.length > 1) {
      fpState.wireRoute.points.pop();
      fpState.wirePreviewPoint = fpState.wireRoute.points[fpState.wireRoute.points.length - 1];
    } else {
      fpState.wireRoute = null;
      fpState.wirePreviewPoint = null;
    }
    drawFloorplan();
    return;
  }
  const lastItem = state.floorplan.items.pop();
  fpState.selectedItem = null;
  fpState.hoveredItem = null;
  if (lastItem && lastItem.kind === 'wire' && lastItem.routeId) {
    state.floorplan.items = state.floorplan.items.filter(item => item.routeId !== lastItem.routeId);
  }
  syncCableLengthsFromFloorplan();
  renderSidebar();
  drawFloorplan();
  updateFloorplanInspector();
}

function cancelWireRoute() {
  fpState.wireRoute = null;
  fpState.wirePreviewPoint = null;
  fpState.wireDragging = false;
  fpState.wireDragMoved = false;
  fpState.wireDragStart = null;
  fpState.wireDragGroup = null;
  fpState.wireDragLayerId = null;
  fpState.ignoreNextWireClick = false;
  drawFloorplan();
}

function finishWireRoute() {
  const route = fpState.wireRoute;
  if (!route) return;

  const routeId = `wire-${Date.now()}-${++wireRouteSequence}`;
  let addedWire = false;
  let lastAddedWire = null;
  for (let i = 1; i < route.points.length; i++) {
    const start = route.points[i - 1];
    const end = route.points[i];
    if (start.x === end.x && start.y === end.y) continue;
    state.floorplan.items.push({
      kind: 'wire',
      x1: start.x,
      y1: start.y,
      x2: end.x,
      y2: end.y,
      layerId: route.layerId,
      group: route.group,
      routeId
    });
    const addedItem = state.floorplan.items[state.floorplan.items.length - 1];
    if (route.layerId === 'tele-data') {
      addedItem.dataCableName = route.dataCableName;
      addedItem.dataCableType = route.dataCableType;
      addedItem.dataCablePoe = route.dataCablePoe === true;
    }
    lastAddedWire = addedItem;
    addedWire = true;
  }

  fpState.wireRoute = null;
  fpState.wirePreviewPoint = null;
  fpState.selectedItem = lastAddedWire;
  fpState.hoveredItem = null;
  if (addedWire) {
    syncCableLengthsFromFloorplan();
    renderSidebar();
  }
  drawFloorplan();
  updateFloorplanInspector();
}

function addWireRoutePoint(point, finish = false) {
  const route = fpState.wireRoute;
  if (!route) return;
  const last = route.points[route.points.length - 1];
  const isSamePoint = last.x === point.x && last.y === point.y;

  if (finish || isSamePoint) {
    if (!isSamePoint) route.points.push(point);
    finishWireRoute();
    return;
  }

  route.points.push(point);
  fpState.wirePreviewPoint = point;
  drawFloorplan();
}

function completeWireDrag(canvas, event) {
  if (!fpState.wireDragging || !canvas) return;
  const point = getCanvasPoint(canvas, event);
  const snappedPoint = {
    x: Math.round(point.x / HALF_GRID_PX) * HALF_GRID_PX,
    y: Math.round(point.y / HALF_GRID_PX) * HALF_GRID_PX
  };
  const screenDistance = Math.hypot(
    event.clientX - fpState.wireDragStartScreenX,
    event.clientY - fpState.wireDragStartScreenY
  );
  if (!fpState.wireDragMoved && screenDistance >= 3) {
    fpState.wireDragMoved = true;
    if (!fpState.wireRoute) {
      fpState.wireRoute = {
        ...createWireRoute(fpState.wireDragGroup, fpState.wireDragLayerId, [fpState.wireDragStart])
      };
    }
  }
  if (fpState.wireDragMoved) {
    addWireRoutePoint(snappedPoint);
    fpState.ignoreNextWireClick = true;
  }
  fpState.wireDragging = false;
  fpState.wireDragMoved = false;
  fpState.wireDragStart = null;
  fpState.wireDragGroup = null;
  fpState.wireDragLayerId = null;
}

function clearPlan() {
  state.floorplan.items = [];
  fpState.selectedItem = null;
  fpState.hoveredItem = null;
  fpState.wireRoute = null;
  fpState.wirePreviewPoint = null;
  syncCableLengthsFromFloorplan();
  renderSidebar();
  drawFloorplan();
  updateFloorplanInspector();
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const l2 = (x2 - x1) ** 2 + (y2 - y1) ** 2;
  if (l2 === 0) return Math.hypot(px - x1, py - y1);
  let t = ((px - x1) * (x2 - x1) + (py - y1) * (y2 - y1)) / l2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * (x2 - x1)), py - (y1 + t * (y2 - y1)));
}

function getCanvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const view = getFloorplanView();
  const screenX = event.clientX - rect.left;
  const screenY = event.clientY - rect.top;
  return {
    x: (screenX - view.offsetX) / view.zoom,
    y: (screenY - view.offsetY) / view.zoom
  };
}

function hitTestFloorplan(rawX, rawY) {
  const tolerance = 1 / getFloorplanView().zoom;
  for (let i = state.floorplan.items.length - 1; i >= 0; i--) {
    const it = state.floorplan.items[i];
    if (!isFloorplanLayerVisible(getFloorplanItemLayerId(it))) continue;
    if (it.kind === 'sym') {
      const baseRadius = FLOORPLAN_SYMBOL_HIT_RADII[it.sym] || 22;
      if (Math.hypot(rawX - it.x, rawY - it.y) <= baseRadius * getFloorplanSymbolScale(it.sym) * tolerance) {
        return { item: it, mode: 'point' };
      }
    } else if (it.kind === 'text') {
      if (rawX >= it.x - 10 * tolerance && rawX <= it.x + it.text.length * 8 + 10 * tolerance && rawY >= it.y - 16 * tolerance && rawY <= it.y + 8 * tolerance) {
        return { item: it, mode: 'point' };
      }
    }
  }
  for (let i = state.floorplan.items.length - 1; i >= 0; i--) {
    const it = state.floorplan.items[i];
    if (!isFloorplanLayerVisible(getFloorplanItemLayerId(it))) continue;
    if (it.kind === 'wall' || it.kind === 'wire') {
      if (Math.hypot(rawX - it.x1, rawY - it.y1) <= 12 * tolerance) return { item: it, mode: 'p1' };
      if (Math.hypot(rawX - it.x2, rawY - it.y2) <= 12 * tolerance) return { item: it, mode: 'p2' };
      if (distToSegment(rawX, rawY, it.x1, it.y1, it.x2, it.y2) <= 10 * tolerance) return { item: it, mode: 'whole' };
    }
  }
  return null;
}

function moveWireRouteVertex(routeId, oldX, oldY, newX, newY) {
  state.floorplan.items.forEach(item => {
    if (item.kind !== 'wire' || item.routeId !== routeId) return;
    if (item.x1 === oldX && item.y1 === oldY) {
      item.x1 = newX;
      item.y1 = newY;
    }
    if (item.x2 === oldX && item.y2 === oldY) {
      item.x2 = newX;
      item.y2 = newY;
    }
  });
}

function initFloorplanCanvas() {
  const canvas = document.getElementById('planCanvas');
  const wrap = document.getElementById('planWrap');
  if (!canvas) return;
  if (wrap && window.ResizeObserver) {
    if (!planCanvasResizeObserver) {
      planCanvasResizeObserver = new ResizeObserver(resizeFloorplanCanvas);
    }
    planCanvasResizeObserver.disconnect();
    planCanvasResizeObserver.observe(wrap);
  }
  resizeFloorplanCanvas();

  const snapFull = v => Math.round(v / GRID_PX) * GRID_PX;
  const snapHalf = v => Math.round(v / HALF_GRID_PX) * HALF_GRID_PX;
  wrap.style.cursor = ['hand', 'pan'].includes(state.floorplan.tool) ? 'grab' : 'crosshair';
  const startPan = event => {
    event.preventDefault();
    const view = getFloorplanView();
    fpState.panning = true;
    fpState.panStartX = event.clientX;
    fpState.panStartY = event.clientY;
    fpState.panOffsetX = view.offsetX;
    fpState.panOffsetY = view.offsetY;
    wrap.style.cursor = 'grabbing';
  };
  canvas.onwheel = e => {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    zoomFloorplan(e.deltaY < 0 ? 1.1 : 0.9, e.clientX - rect.left, e.clientY - rect.top);
  };

  canvas.onmouseleave = () => {
    fpState.previewSym = null;
    fpState.wirePreviewPoint = null;
    drawFloorplan();
  };

  const floorplanPointers = new Map();
  let floorplanPinch = null;

  const makePointerMouseEvent = event => ({
    button: 0,
    clientX: event.clientX,
    clientY: event.clientY,
    detail: 1,
    preventDefault: () => event.preventDefault(),
    target: canvas
  });

  canvas.onpointerdown = event => {
    if (event.pointerType === 'mouse') return;
    event.preventDefault();
    canvas.setPointerCapture?.(event.pointerId);
    floorplanPointers.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY
    });

    if (floorplanPointers.size === 2) {
      const points = Array.from(floorplanPointers.values());
      floorplanPinch = {
        distance: Math.hypot(points[1].x - points[0].x, points[1].y - points[0].y),
        centerX: (points[0].x + points[1].x) / 2,
        centerY: (points[0].y + points[1].y) / 2
      };
      fpState.panning = false;
      fpState.dragging = false;
      fpState.wireDragging = false;
      fpState.wireDragMoved = false;
      wrap.style.cursor = 'grab';
    } else if (floorplanPointers.size === 1) {
      const synthetic = makePointerMouseEvent(event);
      if (canvas.onmousedown) canvas.onmousedown(synthetic);
    }
  };

  canvas.onpointermove = event => {
    if (!floorplanPointers.has(event.pointerId)) return;
    event.preventDefault();
    floorplanPointers.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY
    });

    if (floorplanPointers.size >= 2 && floorplanPinch) {
      const points = Array.from(floorplanPointers.values()).slice(0, 2);
      const distance = Math.hypot(points[1].x - points[0].x, points[1].y - points[0].y);
      const centerX = (points[0].x + points[1].x) / 2;
      const centerY = (points[0].y + points[1].y) / 2;
      const rect = canvas.getBoundingClientRect();
      const view = getFloorplanView();
      const factor = floorplanPinch.distance > 0 ? distance / floorplanPinch.distance : 1;

      if (factor !== 1) {
        zoomFloorplan(factor, centerX - rect.left, centerY - rect.top);
      }
      view.offsetX += centerX - floorplanPinch.centerX;
      view.offsetY += centerY - floorplanPinch.centerY;
      drawFloorplan();

      floorplanPinch.distance = distance;
      floorplanPinch.centerX = centerX;
      floorplanPinch.centerY = centerY;
      return;
    }

    if (canvas.onmousemove) {
      canvas.onmousemove(makePointerMouseEvent(event));
    }
  };

  const endFloorplanPointer = event => {
    if (!floorplanPointers.has(event.pointerId)) return;
    const pointerX = floorplanPointers.get(event.pointerId).x;
    const pointerY = floorplanPointers.get(event.pointerId).y;
    floorplanPointers.delete(event.pointerId);
    if (canvas.hasPointerCapture?.(event.pointerId)) {
      canvas.releasePointerCapture(event.pointerId);
    }

    if (floorplanPinch) {
      if (floorplanPointers.size < 2) floorplanPinch = null;
      return;
    }

    const tool = state.floorplan.tool;
    const synthetic = makePointerMouseEvent({
      clientX: event.clientX,
      clientY: event.clientY,
      preventDefault: () => event.preventDefault()
    });

    if (isWireTool(tool) && fpState.wireDragging) {
      const screenDistance = Math.hypot(event.clientX - fpState.wireDragStartScreenX, event.clientY - fpState.wireDragStartScreenY);
      if (screenDistance < 3) {
        const point = getCanvasPoint(canvas, synthetic);
        const snappedPoint = {
          x: snapHalf(point.x),
          y: snapHalf(point.y)
        };
        if (!fpState.wireRoute) {
          fpState.wireRoute = {
            ...createWireRoute(
              tool === 'wire' && getActiveElectricalGroup()
                ? String(getActiveElectricalGroup().nr)
                : '',
              state.floorplan.activeLayerId,
              [snappedPoint]
            )
          };
          fpState.wirePreviewPoint = snappedPoint;
          drawFloorplan();
        } else {
          addWireRoutePoint(snappedPoint, true);
        }
        fpState.wireDragging = false;
        fpState.wireDragMoved = false;
        fpState.wireDragStart = null;
      } else if (canvas.onmouseup) {
        canvas.onmouseup(synthetic);
      }
    } else if (canvas.onmouseup) {
      canvas.onmouseup(synthetic);
    }

    if (floorplanPointers.size === 0) {
      floorplanPinch = null;
      wrap.style.cursor = ['hand', 'pan'].includes(tool) ? 'grab' : 'crosshair';
    }
  };

  canvas.onpointerup = endFloorplanPointer;
  canvas.onpointercancel = endFloorplanPointer;

  canvas.onmousedown = e => {
    const tool = state.floorplan.tool;
    if (tool === 'pan' || e.button === 1) {
      startPan(e);
      return;
    }
    if (e.button !== 0) return;
    const point = getCanvasPoint(canvas, e);
    const rawX = point.x;
    const rawY = point.y;
    const x = snapFull(rawX);
    const y = snapFull(rawY);

    if (tool === 'hand') {
      const hit = hitTestFloorplan(rawX, rawY);
      if (hit) {
        fpState.dragging = true;
        fpState.selectedItem = hit.item;
        fpState.dragWallMode = hit.mode;
        fpState.origWireRoute = null;
        fpState.startX = x;
        fpState.startY = y;
        if (hit.mode === 'point') {
          fpState.dragOffsetX = rawX - hit.item.x;
          fpState.dragOffsetY = rawY - hit.item.y;
        } else if (hit.mode === 'whole') {
          fpState.origX1 = hit.item.x1;
          fpState.origY1 = hit.item.y1;
          fpState.origX2 = hit.item.x2;
          fpState.origY2 = hit.item.y2;
          if (hit.item.kind === 'wire' && hit.item.routeId) {
            fpState.origWireRoute = state.floorplan.items
              .filter(item => item.kind === 'wire' && item.routeId === hit.item.routeId)
              .map(item => ({ item, x1: item.x1, y1: item.y1, x2: item.x2, y2: item.y2 }));
          }
        }
        wrap.style.cursor = 'grabbing';
        drawFloorplan();
        updateFloorplanInspector();
        const inspector = document.getElementById('floorplanInspector');
        if (inspector) inspector.style.pointerEvents = 'none';
      } else {
        fpState.selectedItem = null;
        fpState.hoveredItem = null;
        drawFloorplan();
        updateFloorplanInspector();
        startPan(e);
      }
      return;
    }

    if (isWireTool(tool)) {
      if (fpState.ignoreNextWireClick) fpState.ignoreNextWireClick = false;
      fpState.wireDragging = true;
      fpState.wireDragMoved = false;
      fpState.wireDragStart = { x: snapHalf(rawX), y: snapHalf(rawY) };
      const activeGroup = getActiveElectricalGroup();
      fpState.wireDragGroup = tool === 'wire' && activeGroup ? String(activeGroup.nr) : '';
      fpState.wireDragLayerId = state.floorplan.activeLayerId;
      fpState.wireDragStartScreenX = e.clientX;
      fpState.wireDragStartScreenY = e.clientY;
      return;
    }

    if (tool.startsWith('sym:')) {
      const sym = tool.split(':')[1];
      const aligned = getAlignedSymbolPlacement(sym, rawX, rawY);
      const layerId = getFloorplanToolLayerId(tool);
      const activeGroup = layerId === 'power' ? getActiveElectricalGroup() : null;
      const loadDefaults = FLOORPLAN_LOAD_DEFAULTS[sym] || { value: 0 };
      const newItem = {
        kind: 'sym',
        sym,
        x: aligned.x,
        y: aligned.y,
        rot: aligned.rot,
        mirrored: false,
        group: activeGroup ? String(activeGroup.nr) : '',
        layerId
      };
      if (layerId === 'power') {
        newItem.phase = loadDefaults.phase || (activeGroup && activeGroup.phase !== '3-fas' ? activeGroup.phase : 'L1');
        newItem.loadUnit = 'W';
        newItem.loadValue = loadDefaults.value;
      }
      if (POE_CAPABLE_SYMS.has(sym)) {
        newItem.poe = state.floorplan.networkDevicePoe === true;
      }
      state.floorplan.items.push(newItem);
      fpState.selectedItem = newItem;
      drawFloorplan();
      updateFloorplanInspector();
      updateBalancePanel();
    } else if (tool === 'text') {
      const txt = prompt('Ange rumsnamn eller textetikett:', 'RUM');
      if (txt) {
        state.floorplan.items.push({
          kind: 'text',
          x: snapHalf(rawX),
          y: snapHalf(rawY),
          text: txt,
          layerId: state.floorplan.activeLayerId
        });
        drawFloorplan();
      }
    } else if (tool === 'freehand') {
      fpState.dragging = true;
      fpState.currentFreehand = {
        kind: 'freehand',
        points: [{ x: rawX, y: rawY }],
        layerId: state.floorplan.activeLayerId
      };
      state.floorplan.items.push(fpState.currentFreehand);
    } else {
      fpState.dragging = true;
      fpState.startX = x;
      fpState.startY = y;
    }
  };

  canvas.onclick = e => {
    if (!isWireTool(state.floorplan.tool) || e.button !== 0) return;
    if (fpState.ignoreNextWireClick) {
      fpState.ignoreNextWireClick = false;
      return;
    }
    const point = getCanvasPoint(canvas, e);
    const snappedPoint = { x: snapHalf(point.x), y: snapHalf(point.y) };
    if (!fpState.wireRoute) {
      if (e.detail > 1) return;
      fpState.wireRoute = {
        ...createWireRoute(
          state.floorplan.tool === 'wire' && getActiveElectricalGroup()
            ? String(getActiveElectricalGroup().nr)
            : '',
          state.floorplan.activeLayerId,
          [snappedPoint]
        )
      };
      fpState.wirePreviewPoint = snappedPoint;
      drawFloorplan();
      return;
    }
    addWireRoutePoint(snappedPoint, e.detail > 1);
  };

  canvas.onmousemove = e => {
    if (fpState.panning) {
      const view = getFloorplanView();
      view.offsetX = fpState.panOffsetX + e.clientX - fpState.panStartX;
      view.offsetY = fpState.panOffsetY + e.clientY - fpState.panStartY;
      drawFloorplan();
      return;
    }
    const point = getCanvasPoint(canvas, e);
    const rawX = point.x;
    const rawY = point.y;
    const sx = snapFull(rawX);
    const sy = snapFull(rawY);
    const tool = state.floorplan.tool;

    if (isWireTool(tool)) {
      if (fpState.wireDragging && !fpState.wireDragMoved &&
          Math.hypot(e.clientX - fpState.wireDragStartScreenX, e.clientY - fpState.wireDragStartScreenY) >= 3) {
        fpState.wireDragMoved = true;
        if (!fpState.wireRoute) {
          fpState.wireRoute = {
            ...createWireRoute(fpState.wireDragGroup, fpState.wireDragLayerId, [fpState.wireDragStart])
          };
        }
      }
      if (fpState.wireRoute) {
        fpState.wirePreviewPoint = { x: snapHalf(rawX), y: snapHalf(rawY) };
        drawFloorplan();
      }
      return;
    }

    if (tool.startsWith('sym:') && !fpState.dragging) {
      const sym = tool.split(':')[1];
      const aligned = getAlignedSymbolPlacement(sym, rawX, rawY);
      fpState.previewSym = {
        kind: 'sym',
        sym,
        x: aligned.x,
        y: aligned.y,
        rot: aligned.rot,
        mirrored: false,
        group: getFloorplanToolLayerId(tool) === 'power' && getActiveElectricalGroup()
          ? String(getActiveElectricalGroup().nr)
          : '',
        layerId: getFloorplanToolLayerId(tool),
        snappedToWall: aligned.snappedToWall
      };
      drawFloorplan();
      return;
    } else {
      fpState.previewSym = null;
    }

    if (tool === 'hand' && !fpState.dragging) {
      const hit = hitTestFloorplan(rawX, rawY);
      const prevHover = fpState.hoveredItem;
      fpState.hoveredItem = hit ? hit.item : null;
      wrap.style.cursor = 'grab';
      if (prevHover !== fpState.hoveredItem) drawFloorplan();
      return;
    }

    if (!fpState.dragging) return;

    if (tool === 'hand' && fpState.selectedItem) {
      const it = fpState.selectedItem;
      if (fpState.dragWallMode === 'point') {
        if (it.kind === 'sym') {
          const targetRawX = rawX - fpState.dragOffsetX;
          const targetRawY = rawY - fpState.dragOffsetY;
          const aligned = getAlignedSymbolPlacement(it.sym, targetRawX, targetRawY);
          it.x = aligned.x;
          it.y = aligned.y;
          if (aligned.snappedToWall) it.rot = aligned.rot;
        } else {
          it.x = snapHalf(rawX - fpState.dragOffsetX);
          it.y = snapHalf(rawY - fpState.dragOffsetY);
        }
      } else if (fpState.dragWallMode === 'p1') {
        const x1 = it.kind === 'wire' ? snapHalf(rawX) : sx;
        const y1 = it.kind === 'wire' ? snapHalf(rawY) : sy;
        if (it.kind === 'wire' && it.routeId) {
          moveWireRouteVertex(it.routeId, it.x1, it.y1, x1, y1);
        } else {
          it.x1 = x1;
          it.y1 = y1;
        }
      } else if (fpState.dragWallMode === 'p2') {
        const x2 = it.kind === 'wire' ? snapHalf(rawX) : sx;
        const y2 = it.kind === 'wire' ? snapHalf(rawY) : sy;
        if (it.kind === 'wire' && it.routeId) {
          moveWireRouteVertex(it.routeId, it.x2, it.y2, x2, y2);
        } else {
          it.x2 = x2;
          it.y2 = y2;
        }
      } else if (fpState.dragWallMode === 'whole') {
        const dx = sx - fpState.startX;
        const dy = sy - fpState.startY;
        if (fpState.origWireRoute) {
          fpState.origWireRoute.forEach(segment => {
            segment.item.x1 = segment.x1 + dx;
            segment.item.y1 = segment.y1 + dy;
            segment.item.x2 = segment.x2 + dx;
            segment.item.y2 = segment.y2 + dy;
          });
        } else {
          it.x1 = fpState.origX1 + dx;
          it.y1 = fpState.origY1 + dy;
          it.x2 = fpState.origX2 + dx;
          it.y2 = fpState.origY2 + dy;
        }
      }
      drawFloorplan();
      return;
    }

    if (tool === 'freehand' && fpState.currentFreehand) {
      fpState.currentFreehand.points.push({ x: rawX, y: rawY });
      drawFloorplan();
    } else {
      const isWire = isWireTool(tool);
      const endX = isWire ? snapHalf(rawX) : sx;
      const endY = isWire ? snapHalf(rawY) : sy;
      drawFloorplan();
      const ctx = canvas.getContext('2d');
      const view = getFloorplanView();
      const pixelRatio = window.devicePixelRatio || 1;
      ctx.setTransform(pixelRatio * view.zoom, 0, 0, pixelRatio * view.zoom, pixelRatio * view.offsetX, pixelRatio * view.offsetY);
      ctx.strokeStyle = tool === 'data-wire' ? '#0f766e' : '#0284c7';
      ctx.lineWidth = tool === 'wall' ? 5 : 2;
      if (isWire) ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(fpState.startX, fpState.startY);
      ctx.lineTo(endX, endY);
      ctx.stroke();
      ctx.setLineDash([]);

      const lenPx = Math.hypot(endX - fpState.startX, endY - fpState.startY);
      if (lenPx > 0) {
        const label = isWire
          ? (tool === 'wire'
            ? `Gr.${(getActiveElectricalGroup() || {}).nr || '—'}: ${formatWallMeters(lenPx)}`
            : `Data: ${formatWallMeters(lenPx)}`)
          : formatWallMeters(lenPx);
        drawWallDimensionLabel(ctx, fpState.startX, fpState.startY, endX, endY, label, tool === 'data-wire' ? '#0f766e' : '#0284c7');
      }
    }
  };

  canvas.onmouseup = e => {
    if (fpState.panning) {
      fpState.panning = false;
      wrap.style.cursor = ['hand', 'pan'].includes(state.floorplan.tool) ? 'grab' : 'crosshair';
      return;
    }
    if (fpState.wireDragging) {
      completeWireDrag(canvas, e);
      return;
    }
    if (!fpState.dragging) return;
    const point = getCanvasPoint(canvas, e);
    const rawX = point.x;
    const rawY = point.y;
    const tool = state.floorplan.tool;

    if (tool === 'hand') {
      fpState.dragging = false;
      fpState.origWireRoute = null;
      wrap.style.cursor = 'grab';
      const inspector = document.getElementById('floorplanInspector');
      if (inspector) inspector.style.pointerEvents = '';
      syncCableLengthsFromFloorplan();
      renderSidebar();
      drawFloorplan();
      return;
    }

    if (tool === 'wall') {
      const endX = snapFull(rawX);
      const endY = snapFull(rawY);
      if (endX !== fpState.startX || endY !== fpState.startY) {
        state.floorplan.items.push({
          kind: tool,
          x1: fpState.startX,
          y1: fpState.startY,
          x2: endX,
          y2: endY,
          group: state.floorplan.activeGroup,
          layerId: state.floorplan.activeLayerId
        });
      }
    }
    fpState.dragging = false;
    fpState.currentFreehand = null;
    drawFloorplan();
  };

  if (floorplanDocumentMoveHandler) {
    document.removeEventListener('mousemove', floorplanDocumentMoveHandler);
  }
  floorplanDocumentMoveHandler = event => {
    if ((fpState.dragging || fpState.panning) && !canvas.contains(event.target)) {
      canvas.onmousemove(event);
    }
  };
  document.addEventListener('mousemove', floorplanDocumentMoveHandler);
}

document.addEventListener('mouseup', event => {
  const canvas = document.getElementById('planCanvas');
  if (fpState.wireDragging) completeWireDrag(canvas, event);
  if (fpState.panning) {
    fpState.panning = false;
    const wrap = document.getElementById('planWrap');
    if (wrap) wrap.style.cursor = ['hand', 'pan'].includes(state.floorplan.tool) ? 'grab' : 'crosshair';
    return;
  }
  if (fpState.dragging && state.floorplan.tool === 'hand') {
    fpState.dragging = false;
    fpState.origWireRoute = null;
    const wrap = document.getElementById('planWrap');
    if (wrap) wrap.style.cursor = 'grab';
    const inspector = document.getElementById('floorplanInspector');
    if (inspector) inspector.style.pointerEvents = '';
    syncCableLengthsFromFloorplan();
    renderSidebar();
    drawFloorplan();
    updateFloorplanInspector();
  }
});

document.addEventListener('keydown', e => {
  if (state.activeView !== 'floorplan') return;
  if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
  if (e.key === 'Escape' && fpState.wireRoute) {
    e.preventDefault();
    cancelWireRoute();
    return;
  }
  if (e.key === 'r' || e.key === 'R') rotateSelected();
  if (e.key === 'm' || e.key === 'M') mirrorSelectedDoor();
  if (e.key === 'Delete' || e.key === 'Backspace') deleteSelected();
});

function drawWallDimensionLabel(ctx, x1, y1, x2, y2, labelText, color = '#0f172a') {
  const view = getFloorplanView();
  const zoom = view.zoom || 1;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len * (13 / zoom);
  const ny = dx / len * (13 / zoom);

  ctx.save();
  ctx.font = `bold ${11 / zoom}px Arial`;
  const w = ctx.measureText(labelText).width + (8 / zoom);
  const h = 15 / zoom;
  const yOffset = 8 / zoom;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.fillRect(mx + nx - w / 2, my + ny - yOffset, w, h);
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1 / zoom;
  ctx.strokeRect(mx + nx - w / 2, my + ny - yOffset, w, h);

  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(labelText, mx + nx, my + ny);
  ctx.restore();
}

function getWireSegmentKey(item) {
  if (!item || item.kind !== 'wire') return null;
  if (item.x1 === item.x2) {
    const y1 = Math.min(item.y1, item.y2);
    const y2 = Math.max(item.y1, item.y2);
    return `v|${item.x1}|${y1}|${y2}`;
  }
  if (item.y1 === item.y2) {
    const x1 = Math.min(item.x1, item.x2);
    const x2 = Math.max(item.x1, item.x2);
    return `h|${item.y1}|${x1}|${x2}`;
  }
  const a = `${item.x1},${item.y1}`;
  const b = `${item.x2},${item.y2}`;
  return `d|${[a, b].sort().join('|')}`;
}

function buildWireBundles(items) {
  const bundles = [];
  items.forEach(item => {
    if (item.kind !== 'wire') return;
    const isDataCable = getFloorplanItemLayerId(item) === 'tele-data';
    let bundle = null;

    if (item.x1 === item.x2) {
      const lineX = item.x1;
      const start = Math.min(item.y1, item.y2);
      const end = Math.max(item.y1, item.y2);
      bundle = bundles.find(candidate =>
        candidate.isDataCable === isDataCable
        && candidate.x1 === candidate.x2
        && candidate.x1 === lineX
        && start <= Math.max(candidate.y1, candidate.y2) + 1
        && end >= Math.min(candidate.y1, candidate.y2) - 1
      );
      if (!bundle) {
        bundle = { key: getWireSegmentKey(item), x1: lineX, y1: start, x2: lineX, y2: end, items: [], groups: new Set(), isDataCable };
        bundles.push(bundle);
      } else {
        bundle.y1 = Math.min(bundle.y1, start);
        bundle.y2 = Math.max(bundle.y2, end);
      }
    } else if (item.y1 === item.y2) {
      const lineY = item.y1;
      const start = Math.min(item.x1, item.x2);
      const end = Math.max(item.x1, item.x2);
      bundle = bundles.find(candidate =>
        candidate.isDataCable === isDataCable
        && candidate.y1 === candidate.y2
        && candidate.y1 === lineY
        && start <= Math.max(candidate.x1, candidate.x2) + 1
        && end >= Math.min(candidate.x1, candidate.x2) - 1
      );
      if (!bundle) {
        bundle = { key: getWireSegmentKey(item), x1: start, y1: lineY, x2: end, y2: lineY, items: [], groups: new Set(), isDataCable };
        bundles.push(bundle);
      } else {
        bundle.x1 = Math.min(bundle.x1, start);
        bundle.x2 = Math.max(bundle.x2, end);
      }
    } else {
      const key = getWireSegmentKey(item);
      bundle = bundles.find(candidate => candidate.key === key);
      if (!bundle) {
        bundle = { key, x1: item.x1, y1: item.y1, x2: item.x2, y2: item.y2, items: [], groups: new Set(), isDataCable };
        bundles.push(bundle);
      }
    }
    bundle.items.push(item);
    if (item.group) bundle.groups.add(String(item.group));
  });
  return bundles;
}

function drawWireBundle(ctx, bundle, warnedDataCableItems, view) {
  const uniqueItems = Array.from(new Map(bundle.items.map(item => [item.routeId || item, item])).values());
  const count = uniqueItems.length;
  const isDataCable = bundle.isDataCable;
  const hasWarning = isDataCable && bundle.items.some(item => warnedDataCableItems.has(item));
  const representative = bundle.items[0];
  const isHighlighted = bundle.items.includes(fpState.hoveredItem) || bundle.items.includes(fpState.selectedItem);

  ctx.save();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 6 / view.zoom;
  ctx.beginPath();
  ctx.moveTo(bundle.x1, bundle.y1);
  ctx.lineTo(bundle.x2, bundle.y2);
  ctx.stroke();

  ctx.strokeStyle = isHighlighted ? '#f59e0b' : (hasWarning ? '#b91c1c' : (isDataCable ? '#0f766e' : '#0284c7'));
  ctx.lineWidth = (isHighlighted ? 3 : 2) / view.zoom;
  ctx.setLineDash(isDataCable ? [3, 3] : [7, 5]);
  ctx.beginPath();
  ctx.moveTo(bundle.x1, bundle.y1);
  ctx.lineTo(bundle.x2, bundle.y2);
  ctx.stroke();
  ctx.setLineDash([]);

  const mx = (bundle.x1 + bundle.x2) / 2;
  const my = (bundle.y1 + bundle.y2) / 2;
  const dx = bundle.x2 - bundle.x1;
  const dy = bundle.y2 - bundle.y1;
  const len = Math.hypot(dx, dy);
  if (len <= 0) {
    ctx.restore();
    return;
  }
  const nx = -dy / len * 10;
  const ny = dx / len * 10;

  let label;
  if (isDataCable) {
    label = `${count > 1 ? `×${count} · ` : ''}${representative.dataCableName || 'Datakabel'} · ${getDataCablePreset(representative.dataCableType).label}${representative.dataCablePoe ? ' PoE' : ''}`;
  } else {
    const groups = Array.from(bundle.groups).sort((a, b) => Number(a) - Number(b));
    label = count > 1
      ? `×${count} · ${groups.length ? `Gr.${groups.join(',')}` : 'Elkabel'}`
      : `Gr.${representative.group || '—'} · ${formatWallMeters(len)}`;
  }

  ctx.font = `bold ${10 / view.zoom}px Arial`;
  const labelWidth = ctx.measureText(label).width + 8 / view.zoom;
  const labelX = mx + nx;
  const labelY = my + ny;
  ctx.fillStyle = 'rgba(255,255,255,0.94)';
  ctx.fillRect(labelX - labelWidth / 2, labelY - 8 / view.zoom, labelWidth, 16 / view.zoom);
  ctx.strokeStyle = isDataCable ? '#99f6e4' : '#bae6fd';
  ctx.lineWidth = 1 / view.zoom;
  ctx.strokeRect(labelX - labelWidth / 2, labelY - 8 / view.zoom, labelWidth, 16 / view.zoom);
  ctx.fillStyle = hasWarning ? '#b91c1c' : (isDataCable ? '#0f766e' : '#0284c7');
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, labelX, labelY);
  ctx.restore();
}

function drawFloorplan() {
  const canvas = document.getElementById('planCanvas');
  if (!canvas) return;
  const dataCableWarnings = getDataCableWarnings();
  const warningBox = document.getElementById('dataCableWarnings');
  if (warningBox) {
    const warningText = dataCableWarnings.map(warning => warning.warningText).join(' ');
    if (warningBox.textContent !== warningText) warningBox.textContent = warningText;
    warningBox.style.display = dataCableWarnings.length ? 'block' : 'none';
  }
  const warnedDataCableItems = new Set(dataCableWarnings.flatMap(warning => warning.items));
  const ctx = canvas.getContext('2d');
  const rect = canvas.getBoundingClientRect();
  const pixelRatio = window.devicePixelRatio || 1;
  const width = rect.width || canvas.width / pixelRatio;
  const height = rect.height || canvas.height / pixelRatio;
  const view = getFloorplanView();

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(
    pixelRatio * view.zoom,
    0,
    0,
    pixelRatio * view.zoom,
    pixelRatio * view.offsetX,
    pixelRatio * view.offsetY
  );

  const bg = state.floorplan.background;
  if (bg && bg.src) {
    if (fpState.backgroundSrc !== bg.src) {
      fpState.backgroundSrc = bg.src;
      fpState.backgroundImage = new Image();
      fpState.backgroundImage.onload = () => drawFloorplan();
      fpState.backgroundImage.src = bg.src;
    }

    if (fpState.backgroundImage && fpState.backgroundImage.complete) {
      const mpg = state.floorplan.metersPerGrid || 0.5;
      const bgW = (bg.widthMeters / mpg) * GRID_PX;
      const bgH = (bg.heightMeters / mpg) * GRID_PX;
      ctx.save();
      ctx.globalAlpha = bg.opacity ?? 0.65;
      ctx.drawImage(fpState.backgroundImage, bg.x, bg.y, bgW, bgH);
      ctx.restore();
    }
  }

  const worldLeft = -view.offsetX / view.zoom;
  const worldTop = -view.offsetY / view.zoom;
  const worldRight = (width - view.offsetX) / view.zoom;
  const worldBottom = (height - view.offsetY) / view.zoom;
  const firstGridX = Math.floor(worldLeft / GRID_PX) * GRID_PX;
  const firstGridY = Math.floor(worldTop / GRID_PX) * GRID_PX;

  for (let x = firstGridX; x <= worldRight; x += GRID_PX) {
    ctx.strokeStyle = x % 100 === 0 ? '#e2e8f0' : '#f1f5f9';
    ctx.lineWidth = (x % 100 === 0 ? 1.25 : 1) / view.zoom;
    ctx.beginPath(); ctx.moveTo(x, worldTop); ctx.lineTo(x, worldBottom); ctx.stroke();
  }
  for (let y = firstGridY; y <= worldBottom; y += GRID_PX) {
    ctx.strokeStyle = y % 100 === 0 ? '#e2e8f0' : '#f1f5f9';
    ctx.lineWidth = (y % 100 === 0 ? 1.25 : 1) / view.zoom;
    ctx.beginPath(); ctx.moveTo(worldLeft, y); ctx.lineTo(worldRight, y); ctx.stroke();
  }

  const visibleWireBundles = buildWireBundles(
    state.floorplan.items.filter(item =>
      item.kind === 'wire'
      && isFloorplanLayerVisible(getFloorplanItemLayerId(item))
    )
  );
  visibleWireBundles.forEach(bundle => {
    drawWireBundle(ctx, bundle, warnedDataCableItems, view);
  });

  state.floorplan.items.forEach(item => {
    if (!isFloorplanLayerVisible(getFloorplanItemLayerId(item))) return;
    const isHighlighted = (item === fpState.hoveredItem || item === fpState.selectedItem);

    if (item.kind === 'wall') {
      ctx.strokeStyle = isHighlighted ? '#0284c7' : '#0f172a';
      ctx.lineWidth = isHighlighted ? 6 : 5;
      ctx.beginPath();
      ctx.moveTo(item.x1, item.y1);
      ctx.lineTo(item.x2, item.y2);
      ctx.stroke();

      if (isHighlighted) {
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.arc(item.x1, item.y1, 5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(item.x2, item.y2, 5, 0, Math.PI * 2); ctx.fill();
      }

      const lenPx = Math.hypot(item.x2 - item.x1, item.y2 - item.y1);
      if (lenPx > 0 && state.floorplan.showWallDimensions !== false) {
        drawWallDimensionLabel(ctx, item.x1, item.y1, item.x2, item.y2, formatWallMeters(lenPx), isHighlighted ? '#0284c7' : '#334155');
      }
    } else if (item.kind === 'wire') {
      // Wires are rendered as bundles above so shared routes stay readable.
    } else if (item.kind === 'freehand') {
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2;
      ctx.beginPath();
      item.points.forEach((p, idx) => idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
      ctx.stroke();
    } else if (item.kind === 'text') {
      if (isHighlighted) {
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(item.x - 4, item.y - 13, item.text.length * 8 + 8, 18);
      }
      ctx.fillStyle = isHighlighted ? '#0284c7' : '#334155';
      ctx.font = 'bold 12px Arial';
      ctx.fillText(item.text, item.x, item.y);
    }
  });

  if (fpState.wireRoute && isFloorplanLayerVisible(fpState.wireRoute.layerId) && fpState.wireRoute.points.length) {
    const route = fpState.wireRoute;
    const points = route.points;
    const preview = fpState.wirePreviewPoint;
    let totalLength = 0;
    const isDataRoute = fpState.wireRoute.layerId === 'tele-data';
    ctx.strokeStyle = isDataRoute ? '#0f766e' : '#0284c7';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x, points[i].y);
      totalLength += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
    }

    let labelPoint = points[points.length - 1];
    if (preview) {
      const last = points[points.length - 1];
      if (preview.x !== last.x || preview.y !== last.y) {
        ctx.lineTo(preview.x, preview.y);
        totalLength += Math.hypot(preview.x - last.x, preview.y - last.y);
      }
      labelPoint = preview;
    }
    ctx.stroke();
    ctx.setLineDash([]);

    points.forEach(point => {
      ctx.fillStyle = isDataRoute ? '#0f766e' : '#0284c7';
      ctx.beginPath();
      ctx.arc(point.x, point.y, 3, 0, Math.PI * 2);
      ctx.fill();
    });
    if (totalLength > 0) {
      const routeMeters = (totalLength / GRID_PX) * (state.floorplan.metersPerGrid || 0.5);
      const routePreset = getDataCablePreset(route.dataCableType);
      const routeWarning = isDataRoute && routeMeters > routePreset.warningLimitM;
      ctx.fillStyle = routeWarning ? '#b91c1c' : (isDataRoute ? '#0f766e' : '#0284c7');
      ctx.font = 'bold 10px Arial';
      const label = isDataRoute
        ? `${route.dataCableName || 'Datakabel'} · ${routePreset.label}${route.dataCablePoe ? ' PoE' : ''} (${formatWallMeters(totalLength)})${routeWarning ? ' !' : ''}`
        : `Gr.${route.group} (${formatWallMeters(totalLength)})`;
      ctx.fillText(label, labelPoint.x + 5, labelPoint.y - 7);
    }
  }

  state.floorplan.items.forEach(item => {
    if (item.kind !== 'sym' || !isFloorplanLayerVisible(getFloorplanItemLayerId(item))) return;
    const isHighlighted = (item === fpState.hoveredItem || item === fpState.selectedItem);
    if (isHighlighted) {
      ctx.save();
      ctx.strokeStyle = '#0284c7';
      ctx.fillStyle = 'rgba(56, 189, 248, 0.2)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(item.x, item.y, 20 * getFloorplanSymbolScale(item.sym), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    drawIecSymbol(ctx, item);
  });

  if (fpState.previewSym &&
      isFloorplanLayerVisible(getFloorplanItemLayerId(fpState.previewSym))) {
    ctx.save();
    ctx.globalAlpha = 0.65;
    if (fpState.previewSym.snappedToWall) {
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(fpState.previewSym.x, fpState.previewSym.y, 17 * getFloorplanSymbolScale(fpState.previewSym.sym), 0, Math.PI * 2);
      ctx.stroke();
    }
    drawIecSymbol(ctx, fpState.previewSym);
    ctx.restore();
  }

  const mpg = state.floorplan.metersPerGrid || 0.5;
  const rulerW = 100;
  const rulerMeters = ((rulerW / view.zoom / GRID_PX) * mpg).toFixed(2).replace(/\.?0+$/, '').replace('.', ',');
  const rx = Math.max(12, width - 145);
  const ry = 22;
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  ctx.fillStyle = 'rgba(255,255,255,0.94)';
  ctx.fillRect(rx - 10, ry - 12, 140, 38);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1;
  ctx.strokeRect(rx - 10, ry - 12, 140, 38);

  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(rx, ry + 8); ctx.lineTo(rx + rulerW, ry + 8);
  ctx.moveTo(rx, ry + 3); ctx.lineTo(rx, ry + 13);
  ctx.moveTo(rx + rulerW, ry + 3); ctx.lineTo(rx + rulerW, ry + 13);
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 10px Arial';
  ctx.fillText(`${rulerMeters} m (1 ruta = ${String(mpg).replace('.', ',')} m)`, rx, ry - 1);
  positionFloorplanInspector();
}

function drawSwitchSymbol(ctx, arms) {
  const armPoints = {
    nw: [[-3.5, -3.5], [-12, -12], [-16, -8]],
    ne: [[3.5, -3.5], [12, -12], [16, -8]],
    sw: [[-3.5, 3.5], [-12, 12], [-16, 8]],
    se: [[3.5, 3.5], [12, 12], [16, 8]]
  };

  ctx.beginPath();
  ctx.arc(0, 0, 5, 0, Math.PI * 2);
  ctx.stroke();
  arms.forEach(arm => {
    const [start, bend, end] = armPoints[arm];
    ctx.beginPath();
    ctx.moveTo(start[0], start[1]);
    ctx.lineTo(bend[0], bend[1]);
    ctx.lineTo(end[0], end[1]);
    ctx.stroke();
  });
}

function drawDoubleStairSwitchSymbol(ctx) {
  const directions = [
    [Math.SQRT1_2, -Math.SQRT1_2],
    [-Math.SQRT1_2, Math.SQRT1_2]
  ];

  ctx.beginPath();
  ctx.arc(0, 0, 5, 0, Math.PI * 2);
  directions.forEach(([dx, dy]) => {
    ctx.moveTo(dx * 5, dy * 5);
    ctx.lineTo(dx * 16, dy * 16);
    [12, 15].forEach(distance => {
      const x = dx * distance;
      const y = dy * distance;
      const nx = -dy * 2.5;
      const ny = dx * 2.5;
      ctx.moveTo(x, y);
      ctx.lineTo(x + nx * 2, y + ny * 2);
    });
  });
  ctx.stroke();
}

function drawGroundedSocket(ctx, contacts = [0]) {
  ctx.beginPath();
  ctx.arc(0, 8, 8, Math.PI, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-8, 8); ctx.lineTo(-8, 12); ctx.lineTo(-12, 12);
  ctx.moveTo(8, 8); ctx.lineTo(8, 12); ctx.lineTo(12, 12);
  contacts.forEach(x => {
    ctx.moveTo(x, 0); ctx.lineTo(x, -8);
  });
  ctx.moveTo(-12, 0); ctx.lineTo(12, 0);
  ctx.stroke();
}

function drawIecSymbol(ctx, item) {
  const { x, y, sym, group, rot = 0 } = item;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate((rot * Math.PI) / 180);
  ctx.scale(getFloorplanSymbolScale(sym), getFloorplanSymbolScale(sym));

  ctx.strokeStyle = '#0f172a';
  ctx.fillStyle = '#0f172a';
  ctx.lineWidth = 2;

  const uprightLabels = {
    socket2: [{ text: '2', x: 3, y: -2, size: 10 }],
    outdoor_socket: [{ text: 'IP44', x: 0, y: 18, size: 9 }],
    stove: [{ text: 'SPIS', x: 0, y: 19, size: 9 }],
    washing_machine: [{ text: 'TM', x: 0, y: 2, size: 14 }],
    tumble_dryer: [{ text: 'TT', x: 0, y: 2, size: 14 }],
    dishwasher: [{ text: 'DM', x: 0, y: 2, size: 14 }],
    emergency_light: [{ text: 'N', x: 0, y: 20, size: 9 }],
    thermostat: [{ text: 'T', x: 0, y: 9, size: 9 }],
    motion_sensor: [{ text: 'PIR', x: 0, y: 18, size: 9 }],
    sub_board: [{ text: 'UC', x: 0, y: 3, size: 10 }],
    main_switch: [{ text: 'HB', x: 0, y: 19, size: 9 }],
    rcd: [{ text: 'JFB', x: 0, y: 3, size: 9 }],
    data: [{ text: 'RJ45', x: 0, y: 4, size: 10 }],
    data_double: [{ text: 'RJ45', x: -7, y: 1, size: 8 }, { text: 'RJ45', x: 7, y: 1, size: 8 }],
    tv: [{ text: 'TV', x: 0, y: 3, size: 9 }],
    fiber: [{ text: 'FO', x: 0, y: 3, size: 10 }],
    network_switch: [{ text: 'SW', x: 0, y: -3, size: 9 }],
    router: [{ text: 'GW', x: 0, y: 3, size: 9 }],
    wifi_ap: [{ text: 'AP', x: 0, y: 18, size: 9 }],
    smoke: [{ text: 'BV', x: 0, y: 3, size: 10 }]
  }[sym];
  if (uprightLabels) {
    uprightLabels.forEach(label => {
    ctx.save();
    ctx.rotate((-rot * Math.PI) / 180);
      ctx.font = `bold ${label.size}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 5;
      ctx.strokeText(label.text, label.x, label.y);
    ctx.fillStyle = '#0f172a';
      ctx.fillText(label.text, label.x, label.y);
    ctx.restore();
    });
  }

  if (sym === 'door') {
    if (item.mirrored) ctx.scale(-1, 1);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-4, -20, 8, 40);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, -20);
    ctx.lineTo(36, -20);
    ctx.stroke();
    ctx.lineWidth = 1.2;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.arc(0, -20, 36, 0, Math.PI / 2);
    ctx.stroke();
    ctx.setLineDash([]);
  } else if (sym === 'sliding_door') {
    ctx.strokeRect(-8, -20, 16, 40);
    ctx.beginPath();
    ctx.moveTo(0, -20); ctx.lineTo(0, 20);
    ctx.moveTo(-5, -12); ctx.lineTo(-2, -12);
    ctx.moveTo(5, 12); ctx.lineTo(2, 12);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-7, -15); ctx.lineTo(-4, -12); ctx.lineTo(-7, -9);
    ctx.moveTo(7, 9); ctx.lineTo(4, 12); ctx.lineTo(7, 15);
    ctx.stroke();
  } else if (sym === 'garage_door') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-7, -20, 14, 40);
    ctx.strokeRect(-7, -20, 14, 40);
    [-12, -4, 4, 12].forEach(yPos => {
      ctx.beginPath();
      ctx.moveTo(-6, yPos); ctx.lineTo(6, yPos);
      ctx.stroke();
    });
  } else if (sym === 'patio_door') {
    if (item.mirrored) ctx.scale(-1, 1);
    ctx.strokeRect(-8, -20, 16, 40);
    ctx.beginPath();
    ctx.moveTo(0, -20); ctx.lineTo(0, 20);
    ctx.moveTo(-7, -18); ctx.lineTo(4, -8);
    ctx.moveTo(7, 18); ctx.lineTo(-4, 8);
    ctx.stroke();
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.arc(-7, -18, 19, 0, Math.PI / 2);
    ctx.arc(7, 18, 19, Math.PI, Math.PI * 1.5);
    ctx.stroke();
    ctx.setLineDash([]);
  } else if (sym === 'window') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-20, -4, 40, 8);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-20, -3, 40, 6);
    ctx.beginPath();
    ctx.moveTo(-20, 0);
    ctx.lineTo(20, 0);
    ctx.stroke();
  } else if (sym === 'board') {
    ctx.strokeRect(-16, -9, 32, 18);
    ctx.beginPath();
    ctx.moveTo(-10, -3); ctx.lineTo(10, -3);
    ctx.moveTo(-10, 3); ctx.lineTo(10, 3);
    ctx.stroke();
  } else if (sym === 'stair') {
    ctx.strokeRect(-16, -20, 32, 40);
    for (let yPos = -14; yPos <= 14; yPos += 7) {
      ctx.beginPath();
      ctx.moveTo(-14, yPos); ctx.lineTo(14, yPos);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(0, 15); ctx.lineTo(0, -12);
    ctx.moveTo(-4, -7); ctx.lineTo(0, -12); ctx.lineTo(4, -7);
    ctx.stroke();
  } else if (sym === 'socket1') {
    drawGroundedSocket(ctx);
  } else if (sym === 'socket2') {
    drawGroundedSocket(ctx);
  } else if (sym === 'socket_protected') {
    drawGroundedSocket(ctx);
    ctx.beginPath();
    ctx.moveTo(-5, 5); ctx.lineTo(5, 5);
    ctx.stroke();
  } else if (sym === 'perilex') {
    drawGroundedSocket(ctx, [-4, 0, 4]);
  } else if (sym === 'outdoor_socket') {
    drawGroundedSocket(ctx);
  } else if (sym === 'stove') {
    ctx.strokeRect(-11, -11, 22, 22);
    ctx.beginPath();
    [-6, 0, 6].forEach(xPos => {
      ctx.moveTo(xPos, -6); ctx.lineTo(xPos, 6);
    });
    ctx.stroke();
  } else if (sym === 'washing_machine') {
    ctx.strokeRect(-12, -12, 24, 24);
  } else if (sym === 'tumble_dryer') {
    ctx.strokeRect(-12, -12, 24, 24);
  } else if (sym === 'dishwasher') {
    ctx.strokeRect(-12, -12, 24, 24);
  } else if (sym === 'switch1') {
    drawSwitchSymbol(ctx, ['ne']);
  } else if (sym === 'switch_crown') {
    drawSwitchSymbol(ctx, ['nw', 'ne']);
  } else if (sym === 'switch_stair') {
    drawSwitchSymbol(ctx, ['ne', 'sw']);
  } else if (sym === 'switch_double_stair') {
    drawDoubleStairSwitchSymbol(ctx);
  } else if (sym === 'switch_cross') {
    drawSwitchSymbol(ctx, ['nw', 'ne', 'sw', 'se']);
  } else if (sym === 'dimmer') {
    ctx.beginPath();
    ctx.moveTo(0, 9); ctx.lineTo(0, 5);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(3.5, -3.5); ctx.lineTo(12, -12); ctx.lineTo(16, -8);
    ctx.moveTo(-10, -4); ctx.lineTo(-4, -10); ctx.lineTo(-4, -4); ctx.closePath();
    ctx.stroke();
  } else if (sym === 'light') {
    ctx.beginPath();
    ctx.moveTo(-12, 0); ctx.lineTo(-7, 0);
    ctx.moveTo(-6, -6); ctx.lineTo(6, 6);
    ctx.moveTo(-6, 6); ctx.lineTo(6, -6);
    ctx.stroke();
  } else if (sym === 'ceiling_light') {
    ctx.strokeRect(-14, -10, 28, 20);
    ctx.beginPath();
    ctx.arc(0, 0, 6, 0, Math.PI * 2);
    ctx.moveTo(-12, -13); ctx.lineTo(-8, -17);
    ctx.moveTo(12, -13); ctx.lineTo(8, -17);
    ctx.stroke();
  } else if (sym === 'spotlight') {
    ctx.beginPath();
    ctx.arc(0, 0, 6, 0, Math.PI * 2);
    ctx.moveTo(-4, 5); ctx.lineTo(-10, 16);
    ctx.moveTo(4, 5); ctx.lineTo(10, 16);
    ctx.stroke();
  } else if (sym === 'wall_light') {
    ctx.beginPath();
    ctx.moveTo(-8, -11); ctx.lineTo(-8, 11);
    ctx.arc(-8, 0, 11, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
  } else if (sym === 'emergency_light') {
    ctx.strokeRect(-15, -8, 30, 16);
    ctx.beginPath();
    ctx.moveTo(-8, 0); ctx.lineTo(7, 0);
    ctx.lineTo(3, -4); ctx.moveTo(7, 0); ctx.lineTo(3, 4);
    ctx.stroke();
  } else if (sym === 'heat') {
    ctx.strokeRect(-10, -10, 20, 20);
    ctx.beginPath();
    ctx.moveTo(-7, 1);
    ctx.bezierCurveTo(-5, -5, -2, -5, 0, 1);
    ctx.bezierCurveTo(2, 7, 5, 7, 7, 1);
    ctx.stroke();
  } else if (sym === 'thermostat') {
    ctx.strokeRect(-10, -12, 20, 24);
    ctx.beginPath();
    ctx.arc(0, -2, 5, Math.PI, Math.PI * 2);
    ctx.moveTo(0, -2); ctx.lineTo(3, -6);
    ctx.stroke();
  } else if (sym === 'motion_sensor') {
    ctx.beginPath();
    ctx.arc(0, 0, 5, -Math.PI * 0.75, Math.PI * 0.75);
    ctx.moveTo(-7, -7); ctx.lineTo(-13, -13);
    ctx.moveTo(7, -7); ctx.lineTo(13, -13);
    ctx.moveTo(-10, 0); ctx.lineTo(-16, 0);
    ctx.moveTo(10, 0); ctx.lineTo(16, 0);
    ctx.stroke();
  } else if (sym === 'twilight_relay') {
    ctx.strokeRect(-12, -10, 24, 20);
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.moveTo(0, -9); ctx.lineTo(0, -7);
    ctx.moveTo(0, 7); ctx.lineTo(0, 9);
    ctx.moveTo(-11, 0); ctx.lineTo(-7, 0);
    ctx.moveTo(7, 0); ctx.lineTo(11, 0);
    ctx.stroke();
  } else if (sym === 'sub_board') {
    ctx.strokeRect(-16, -11, 32, 22);
    ctx.beginPath();
    ctx.moveTo(-11, -7); ctx.lineTo(11, -7);
    ctx.stroke();
  } else if (sym === 'main_switch') {
    ctx.beginPath();
    ctx.arc(0, 0, 11, 0, Math.PI * 2);
    ctx.moveTo(0, 5); ctx.lineTo(0, -7);
    ctx.stroke();
  } else if (sym === 'rcd') {
    ctx.strokeRect(-16, -10, 32, 20);
    ctx.beginPath();
    ctx.arc(11, -5, 1.5, 0, Math.PI * 2);
    ctx.stroke();
  } else if (sym === 'data') {
    ctx.strokeRect(-10, -7, 20, 16);
  } else if (sym === 'data_double') {
    ctx.strokeRect(-15, -10, 30, 20);
    ctx.strokeRect(-11, -5, 8, 10);
    ctx.strokeRect(3, -5, 8, 10);
  } else if (sym === 'tv') {
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.stroke();
  } else if (sym === 'fiber') {
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.stroke();
  } else if (sym === 'patchpanel') {
    ctx.strokeRect(-16, -8, 32, 16);
    ctx.beginPath();
    [-11, -7, -3, 1, 5, 9, 13].forEach(x => ctx.arc(x, 0, 1, 0, Math.PI * 2));
    ctx.stroke();
  } else if (sym === 'network_switch') {
    ctx.strokeRect(-17, -11, 34, 22);
    ctx.beginPath();
    [-11, -5, 1, 7, 13].forEach(xPos => ctx.arc(xPos, 5, 1.3, 0, Math.PI * 2));
    ctx.stroke();
  } else if (sym === 'router') {
    ctx.strokeRect(-15, -9, 30, 18);
    ctx.beginPath();
    ctx.moveTo(-10, -9); ctx.lineTo(-13, -18);
    ctx.moveTo(10, -9); ctx.lineTo(13, -18);
    ctx.stroke();
  } else if (sym === 'wifi_ap') {
    ctx.beginPath();
    ctx.arc(0, 4, 3, 0, Math.PI * 2);
    ctx.arc(0, 4, 9, Math.PI * 1.15, Math.PI * 1.85);
    ctx.arc(0, 4, 15, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (sym === 'rack') {
    ctx.strokeRect(-12, -19, 24, 38);
    [-12, -4, 4, 12].forEach(yPos => {
      ctx.strokeRect(-9, yPos - 2, 18, 5);
      ctx.beginPath();
      ctx.arc(6, yPos, 0.8, 0, Math.PI * 2);
      ctx.stroke();
    });
  } else if (sym === 'smoke') {
    ctx.beginPath();
    ctx.arc(0, 0, 9, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();

  if (item.poe) {
    ctx.font = 'bold 8px Arial';
    ctx.fillStyle = '#0f766e';
    ctx.fillText('PoE', x + 11, y - 10);
  }

  if (group) {
    ctx.font = 'bold 10px Arial';
    ctx.fillStyle = '#0284c7';
    ctx.fillText(group, x + 11, y + 13);
  }
}

// ==================== CRUD & ACTIONS ====================
function addModule(type) {
  const nextNum = state.modules.filter(m => !['MAIN', 'RCD'].includes(m.type)).length + 1;
  let nextRcdNum = nextNum;
  while (state.modules.some(module => module.type === 'RCD' && String(module.nr) === `F${nextRcdNum}`)) nextRcdNum++;
  const is3 = type === 'MCB3' || type === 'MAIN' || type === 'RCD';
  state.modules.push({
    id: 'm' + Date.now(),
    type,
    parentId: null,
    nr: type === 'RCD' ? 'F' + nextRcdNum : String(nextNum),
    rating: type === 'RCD' || type === 'MAIN' ? 40 : 10,
    char: type === 'RCD' ? '30mA' : (type === 'MAIN' ? '-' : 'B'),
    phase: is3 ? '3-fas' : 'L1',
    cable: is3 ? 'EQLQ 5G2,5' : 'FQ 3G1,5',
    area: is3 ? 2.5 : 1.5,
    length: 0,
    autoLen: false,
    install: 'A1',
    power: 0,
    desc: getTypeLabel(type)
  });
  renderAll();
}

function updateMod(idx, key, val) {
  const module = state.modules[idx];
  if (!module) return;
  const oldNr = String(module.nr);
  if (key === 'nr') {
    state.floorplan.items.forEach(item => {
      if (String(item.group) === oldNr) item.group = String(val);
    });
    if (String(state.floorplan.activeGroup) === oldNr) state.floorplan.activeGroup = String(val);
  }
  module[key] = val;
  if (key === 'length') module.autoLen = false;
  renderView();
  updateBalancePanel();
  updateFloorplanInspector();
}

function useFloorplanGroupLoad(idx) {
  const module = state.modules[idx];
  if (!module || !ELECTRICAL_GROUP_TYPES.has(module.type)) return;
  const watts = Math.round(getFloorplanGroupLoadSummary(module.nr).watts);
  if (watts <= 0) return;
  updateMod(idx, 'power', watts);
  const input = document.getElementById(`module-power-${idx}`);
  if (input) input.value = String(watts);
}

function updateCablePreset(idx, label) {
  state.modules[idx].cable = label;
  const found = CABLE_PRESETS.find(c => c.label === label);
  if (found) state.modules[idx].area = found.area;
  renderView();
  updateBalancePanel();
  updateFloorplanInspector();
}

function removeModule(idx) {
  const module = state.modules[idx];
  if (!module) return;
  if (module.type === 'RCD') {
    state.modules.forEach(child => {
      if (String(child.parentId || '') === String(module.id)) child.parentId = null;
    });
  }
  state.modules.splice(idx, 1);
  renderAll();
}

function moveModule(idx, dir) {
  const module = state.modules[idx];
  if (!module) return;
  const parentId = String(module.parentId || '');
  const siblings = state.modules.filter(candidate => String(candidate.parentId || '') === parentId);
  const siblingIndex = siblings.indexOf(module);
  const target = siblingIndex + dir;
  if (target < 0 || target >= siblings.length) return;
  const currentIndex = state.modules.indexOf(module);
  const targetIndex = state.modules.indexOf(siblings[target]);
  [state.modules[currentIndex], state.modules[targetIndex]] = [state.modules[targetIndex], state.modules[currentIndex]];
  renderAll();
}

function setModuleParent(idx, parentId) {
  const module = state.modules[idx];
  if (!module || !RCD_CHILD_TYPES.has(module.type)) return;
  const parent = getRcdModules().find(candidate => String(candidate.id) === String(parentId || ''));
  if (parentId && !canAssignModuleToRcd(module, parent)) return;
  module.parentId = parent ? String(parent.id) : null;
  if (parent) parent.collapsed = false;
  renderAll();
}

function toggleRcdCollapse(idx) {
  const module = state.modules[idx];
  if (!module || module.type !== 'RCD') return;
  module.collapsed = !module.collapsed;
  renderSidebar();
}

function renumberGroups() {
  let n = 1;
  const groupNumbers = new Map();
  state.modules.forEach(m => {
    if (!['MAIN', 'RCD'].includes(m.type)) {
      const oldNr = String(m.nr);
      m.nr = String(n++);
      groupNumbers.set(oldNr, m.nr);
    }
  });
  state.floorplan.items.forEach(item => {
    const newNr = groupNumbers.get(String(item.group));
    if (newNr !== undefined) item.group = newNr;
  });
  const activeGroup = groupNumbers.get(String(state.floorplan.activeGroup));
  if (activeGroup !== undefined) state.floorplan.activeGroup = activeGroup;
  renderAll();
}

const MIN_Z_PRE_MOHM = 10;
const MAX_Z_PRE_MOHM = 3000;
const MIN_IK3_KA = 400 / (Math.sqrt(3) * MAX_Z_PRE_MOHM);
const MAX_IK3_KA = 400 / (Math.sqrt(3) * MIN_Z_PRE_MOHM);

function calculateIk3FromZPre(zPre) {
  return 400 / (Math.sqrt(3) * Number(zPre));
}

function calculateZPreFromIk3(ik3) {
  return 400 / (Math.sqrt(3) * Number(ik3));
}

function isValidZPre(value) {
  return Number.isFinite(value) && value >= MIN_Z_PRE_MOHM && value <= MAX_Z_PRE_MOHM;
}

function isValidIk3(value) {
  return Number.isFinite(value) && value >= MIN_IK3_KA && value <= MAX_IK3_KA;
}

function normalizeIk3Settings() {
  if (!state.meta || typeof state.meta !== 'object') state.meta = {};
  state.meta.projName = typeof state.meta.projName === 'string' && state.meta.projName.trim()
    ? state.meta.projName
    : 'Nytt projekt';
  state.meta.boardName = typeof state.meta.boardName === 'string' && state.meta.boardName.trim()
    ? state.meta.boardName
    : 'C1 — Elcentral';
  state.meta.companyName = typeof state.meta.companyName === 'string' ? state.meta.companyName : '';
  state.meta.authorName = typeof state.meta.authorName === 'string' ? state.meta.authorName : '';
  state.meta.sysVolt = Number(state.meta.sysVolt) === 230 ? 230 : 230;
  state.meta.mainFuse = [16, 20, 25, 35, 50, 63].includes(Number(state.meta.mainFuse))
    ? Number(state.meta.mainFuse)
    : 20;
  const savedZPre = Number(state.meta.zPre);
  state.meta.zPre = isValidZPre(savedZPre) ? savedZPre : 280;
  state.meta.ik3AutoSync = typeof state.meta.ik3AutoSync === 'boolean' ? state.meta.ik3AutoSync : true;
  const savedIk3 = Number(state.meta.ik3);
  state.meta.ik3 = state.meta.ik3AutoSync || !isValidIk3(savedIk3)
    ? calculateIk3FromZPre(state.meta.zPre)
    : savedIk3;
}

function syncIk3Form() {
  const zPreInput = document.getElementById('zPre');
  const ik3Input = document.getElementById('ik3Display');
  const autoSyncInput = document.getElementById('ik3AutoSync');
  const hint = document.getElementById('ik3SyncHint');
  if (zPreInput) zPreInput.value = Number(state.meta.zPre).toFixed(1);
  if (ik3Input) ik3Input.value = Number(state.meta.ik3).toFixed(3);
  if (autoSyncInput) autoSyncInput.checked = state.meta.ik3AutoSync;
  if (hint) {
    hint.textContent = state.meta.ik3AutoSync
      ? 'Ändring av endera värdet räknar om det andra.'
      : 'Manuellt läge: värdena kan ändras oberoende. Kabelberäkningen använder Zför.';
  }
}

function setIk3AutoSync(enabled) {
  state.meta.ik3AutoSync = enabled === true;
  if (state.meta.ik3AutoSync) state.meta.ik3 = calculateIk3FromZPre(state.meta.zPre);
  syncIk3Form();
  updateMetaReadouts();
}

function syncProjectForm() {
  const projName = document.getElementById('projName');
  const boardName = document.getElementById('boardName');
  const companyName = document.getElementById('companyName');
  const authorName = document.getElementById('authorName');
  const sysVolt = document.getElementById('sysVolt');
  const mainFuse = document.getElementById('mainFuse');
  if (projName) projName.value = state.meta.projName;
  if (boardName) boardName.value = state.meta.boardName;
  if (companyName) companyName.value = state.meta.companyName;
  if (authorName) authorName.value = state.meta.authorName;
  if (sysVolt) sysVolt.value = String(state.meta.sysVolt);
  if (mainFuse) mainFuse.value = String(state.meta.mainFuse);
}

function updateMeta(source) {
  state.meta.projName = document.getElementById('projName').value || 'Nytt projekt';
  state.meta.boardName = document.getElementById('boardName').value || 'C1 — Elcentral';
  state.meta.companyName = document.getElementById('companyName').value;
  state.meta.authorName = document.getElementById('authorName').value;
  state.meta.sysVolt = Number(document.getElementById('sysVolt').value) || 230;
  state.meta.mainFuse = Number(document.getElementById('mainFuse').value);
  const zPreInput = document.getElementById('zPre');
  const ik3Input = document.getElementById('ik3Display');
  if (source === 'zPre') {
    const zPre = Number(zPreInput.value);
    if (isValidZPre(zPre)) {
      state.meta.zPre = zPre;
      if (state.meta.ik3AutoSync) {
        state.meta.ik3 = calculateIk3FromZPre(zPre);
        ik3Input.value = state.meta.ik3.toFixed(3);
      }
    }
  } else if (source === 'ik3') {
    const ik3 = Number(ik3Input.value);
    if (isValidIk3(ik3)) {
      state.meta.ik3 = ik3;
      if (state.meta.ik3AutoSync) {
        state.meta.zPre = calculateZPreFromIk3(ik3);
        zPreInput.value = state.meta.zPre.toFixed(1);
      }
    }
  }

  updateMetaReadouts();
}

function updateMetaReadouts() {
  document.getElementById('tbProj').textContent = state.meta.projName;
  document.getElementById('tbBoard').textContent = state.meta.boardName;
  document.getElementById('tbCompany').textContent = state.meta.companyName || '-';
  document.getElementById('tbAuthor').textContent = `2026-12-08 / ${state.meta.authorName || '-'}`;
  document.getElementById('tbSupply').textContent = `${state.meta.mainFuse} A / ${Number(state.meta.zPre).toFixed(1)} mΩ`;

  updateBalancePanel();
  renderView();
}

// ==================== NAVIGATION & JSON SAVE/LOAD ====================
const documentStage = document.getElementById('documentStage');
if (window.ResizeObserver) {
  const documentStageResizeObserver = new ResizeObserver(() => {
    if (state.activeView !== 'floorplan') updateDocumentView();
  });
  documentStageResizeObserver.observe(documentStage);
} else {
  window.addEventListener('resize', updateDocumentView);
}

documentStage.addEventListener('pointerdown', event => {
  if (state.activeView === 'floorplan' || state.activeView === 'schematic') return;
  if (event.pointerType === 'mouse' && event.button !== 0 && event.button !== 1) return;

  documentPointers.set(event.pointerId, {
    x: event.clientX,
    y: event.clientY
  });
  documentStage.setPointerCapture?.(event.pointerId);

  if (documentPointers.size === 1) {
    documentPan = {
      startX: event.clientX,
      startY: event.clientY,
      offsetX: documentView.offsetX,
      offsetY: documentView.offsetY
    };
    documentStage.classList.add('is-panning');
  } else if (documentPointers.size === 2) {
    const points = Array.from(documentPointers.values());
    documentPinch = {
      distance: Math.hypot(points[1].x - points[0].x, points[1].y - points[0].y),
      centerX: (points[0].x + points[1].x) / 2,
      centerY: (points[0].y + points[1].y) / 2
    };
  }
  event.preventDefault();
});

documentStage.addEventListener('wheel', event => {
  if (state.activeView === 'floorplan' || state.activeView === 'schematic') return;
  event.preventDefault();
  const rect = documentStage.getBoundingClientRect();
  zoomDocumentView(
    event.deltaY < 0 ? 1.1 : 0.9,
    event.clientX - rect.left,
    event.clientY - rect.top
  );
}, { passive: false });

documentStage.addEventListener('pointermove', event => {
  if (!documentPointers.has(event.pointerId) || state.activeView === 'floorplan' || state.activeView === 'schematic') return;

  documentPointers.set(event.pointerId, {
    x: event.clientX,
    y: event.clientY
  });

  if (documentPointers.size === 1 && documentPan) {
    documentView.offsetX = documentPan.offsetX + event.clientX - documentPan.startX;
    documentView.offsetY = documentPan.offsetY + event.clientY - documentPan.startY;
    updateDocumentView();
  } else if (documentPointers.size >= 2 && documentPinch) {
    const points = Array.from(documentPointers.values()).slice(0, 2);
    const distance = Math.hypot(points[1].x - points[0].x, points[1].y - points[0].y);
    const centerX = (points[0].x + points[1].x) / 2;
    const centerY = (points[0].y + points[1].y) / 2;
    const rect = documentStage.getBoundingClientRect();
    const anchorX = centerX - rect.left;
    const anchorY = centerY - rect.top;

    if (documentPinch.distance > 0) {
      zoomDocumentView(distance / documentPinch.distance, anchorX, anchorY);
    }
    documentView.offsetX += centerX - documentPinch.centerX;
    documentView.offsetY += centerY - documentPinch.centerY;
    updateDocumentView();

    documentPinch.distance = distance;
    documentPinch.centerX = centerX;
    documentPinch.centerY = centerY;
  }
  event.preventDefault();
}, { passive: false });

const endDocumentPointer = event => {
  if (!documentPointers.has(event.pointerId)) return;
  documentPointers.delete(event.pointerId);
  if (documentStage.hasPointerCapture?.(event.pointerId)) {
    documentStage.releasePointerCapture(event.pointerId);
  }

  if (documentPointers.size === 1) {
    const remaining = Array.from(documentPointers.values())[0];
    documentPinch = null;
    documentPan = {
      startX: remaining.x,
      startY: remaining.y,
      offsetX: documentView.offsetX,
      offsetY: documentView.offsetY
    };
  } else if (documentPointers.size === 0) {
    documentPan = null;
    documentPinch = null;
    documentStage.classList.remove('is-panning');
  }
};

documentStage.addEventListener('pointerup', endDocumentPointer);
documentStage.addEventListener('pointercancel', endDocumentPointer);

document.getElementById('documentZoomOut').onclick = () => zoomDocumentView(0.8);
document.getElementById('documentZoomIn').onclick = () => zoomDocumentView(1.25);
document.getElementById('documentViewReset').onclick = resetDocumentView;

document.querySelectorAll('.nav-tab').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.nav-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.activeView = btn.dataset.view;
    renderView();
  };
});

document.querySelectorAll('.side-tab').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.side-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    ['modules', 'balance', 'project'].forEach(id => {
      document.getElementById('side-' + id).style.display = btn.dataset.sidetab === id ? 'block' : 'none';
    });
  };
});

document.getElementById('sidebarToggle').onclick = event => {
  const button = event.currentTarget;
  const collapsed = document.querySelector('.workspace').classList.toggle('sidebar-collapsed');
  button.setAttribute('aria-expanded', String(!collapsed));
  button.setAttribute('aria-label', collapsed ? 'Visa sidopanel' : 'Dölj sidopanel');
  button.title = collapsed ? 'Visa sidopanel' : 'Dölj sidopanel';
  button.querySelector('span').textContent = collapsed ? '›' : '‹';
};

function createDemoProject() {
  const wall = (x1, y1, x2, y2) => ({
    kind: 'wall',
    x1,
    y1,
    x2,
    y2,
    layerId: 'building',
    group: ''
  });
  const text = (x, y, label) => ({
    kind: 'text',
    x,
    y,
    text: label,
    layerId: 'building'
  });
  const sym = (symName, x, y, group, phase, extra = {}) => ({
    kind: 'sym',
    sym: symName,
    x,
    y,
    rot: 0,
    mirrored: false,
    group,
    phase,
    loadUnit: 'W',
    loadValue: FLOORPLAN_LOAD_DEFAULTS[symName]?.value || 0,
    layerId: extra.layerId || 'power',
    ...extra
  });
  const wire = (routeId, group, points, layerId = 'power') => points.slice(1).map((point, index) => ({
    kind: 'wire',
    x1: points[index].x,
    y1: points[index].y,
    x2: point.x,
    y2: point.y,
    group,
    routeId,
    layerId
  }));

  const items = [
    wall(120, 80, 860, 80),
    wall(860, 80, 860, 400),
    wall(860, 400, 120, 400),
    wall(120, 400, 120, 80),
    wall(360, 80, 360, 240),
    wall(580, 80, 580, 400),
    wall(120, 240, 860, 240),
    wall(720, 240, 720, 400),
    text(190, 205, 'KÖK'),
    text(390, 205, 'TOALETT'),
    text(320, 365, 'VARDAGSRUM'),
    text(650, 205, 'SOVRUM 1'),
    text(630, 365, 'KONTOR'),
    text(785, 365, 'SOVRUM 2'),
    text(735, 432, 'ALTAN'),
    sym('board', 140, 140, '', '3-fas'),
    sym('window', 240, 80, '', '3-fas'),
    sym('window', 470, 80, '', '3-fas'),
    sym('window', 700, 80, '', '3-fas'),
    sym('window', 240, 400, '', '3-fas'),
    sym('window', 470, 400, '', '3-fas'),
    sym('patio_door', 820, 400, '', '3-fas'),
    sym('door', 360, 240, '', '3-fas'),
    sym('door', 580, 240, '', '3-fas'),
    sym('door', 720, 320, '', '3-fas'),
    sym('smoke', 260, 160, '2', 'L1'),
    sym('smoke', 660, 160, '2', 'L1'),
    sym('smoke', 660, 320, '2', 'L1'),
    sym('ceiling_light', 220, 160, '2', 'L1'),
    sym('spotlight', 300, 170, '2', 'L1'),
    sym('ceiling_light', 450, 160, '7', 'L2'),
    sym('ceiling_light', 430, 320, '3', 'L3'),
    sym('wall_light', 680, 300, '6', 'L2'),
    sym('ceiling_light', 780, 320, '5', 'L2'),
    sym('ceiling_light', 660, 160, '4', 'L1'),
    sym('ceiling_light', 780, 160, '4', 'L1'),
    sym('socket2', 200, 220, '1', 'L1'),
    sym('socket2', 320, 220, '1', 'L1'),
    sym('socket1', 260, 220, '1', 'L1'),
    sym('stove', 220, 120, '8', '3-fas', { loadValue: 7400 }),
    sym('washing_machine', 160, 220, '11', 'L1', { loadValue: 2300 }),
    sym('dishwasher', 280, 220, '13', 'L1', { loadValue: 1800 }),
    sym('tumble_dryer', 330, 220, '12', 'L2', { loadValue: 2500 }),
    sym('socket_protected', 450, 220, '7', 'L2'),
    sym('heat', 520, 220, '9', '3-fas', { loadValue: 1500 }),
    sym('socket2', 220, 360, '3', 'L3'),
    sym('socket1', 500, 360, '3', 'L3'),
    sym('socket1', 650, 220, '4', 'L1'),
    sym('socket1', 800, 220, '4', 'L1'),
    sym('socket2', 630, 360, '6', 'L2'),
    sym('socket1', 800, 360, '5', 'L2'),
    sym('outdoor_socket', 830, 420, '10', 'L3'),
    sym('motion_sensor', 840, 300, '10', 'L3'),
    sym('heat', 690, 220, '9', '3-fas', { loadValue: 1500 }),
    sym('thermostat', 580, 260, '9', '3-fas'),
    sym('data', 650, 340, '', 'L1', { layerId: 'tele-data', loadValue: 0 }),
    sym('data_double', 430, 340, '', 'L1', { layerId: 'tele-data', loadValue: 0 }),
    sym('wifi_ap', 470, 240, '', 'L1', { layerId: 'tele-data', loadValue: 0, poe: true }),
    sym('patchpanel', 140, 200, '', 'L1', { layerId: 'tele-data', loadValue: 0 }),
    sym('network_switch', 140, 180, '', 'L1', { layerId: 'tele-data', loadValue: 0, poe: true }),
    sym('tv', 500, 360, '', 'L1', { layerId: 'tele-data', loadValue: 0 })
  ];

  const routes = [
    ['demo-g1', '1', [{ x: 140, y: 140 }, { x: 140, y: 210 }, { x: 200, y: 210 }, { x: 200, y: 220 }, { x: 320, y: 220 }]],
    ['demo-g2', '2', [{ x: 140, y: 140 }, { x: 160, y: 140 }, { x: 160, y: 160 }, { x: 220, y: 160 }, { x: 300, y: 170 }]],
    ['demo-g3', '3', [{ x: 140, y: 140 }, { x: 140, y: 380 }, { x: 220, y: 380 }, { x: 220, y: 360 }, { x: 500, y: 360 }]],
    ['demo-g4', '4', [{ x: 140, y: 140 }, { x: 620, y: 140 }, { x: 620, y: 220 }, { x: 650, y: 220 }, { x: 800, y: 220 }]],
    ['demo-g5', '5', [{ x: 140, y: 140 }, { x: 820, y: 140 }, { x: 820, y: 360 }, { x: 800, y: 360 }]],
    ['demo-g6', '6', [{ x: 140, y: 140 }, { x: 600, y: 140 }, { x: 600, y: 360 }, { x: 630, y: 360 }, { x: 680, y: 300 }]],
    ['demo-g7', '7', [{ x: 140, y: 140 }, { x: 450, y: 140 }, { x: 450, y: 220 }]],
    ['demo-g8', '8', [{ x: 140, y: 140 }, { x: 180, y: 140 }, { x: 180, y: 120 }, { x: 220, y: 120 }]],
    ['demo-g9', '9', [{ x: 140, y: 140 }, { x: 540, y: 140 }, { x: 540, y: 220 }, { x: 520, y: 220 }, { x: 690, y: 220 }]],
    ['demo-g10', '10', [{ x: 140, y: 140 }, { x: 840, y: 140 }, { x: 840, y: 300 }, { x: 830, y: 420 }]],
    ['demo-g11', '11', [{ x: 140, y: 140 }, { x: 140, y: 220 }, { x: 160, y: 220 }]],
    ['demo-g12', '12', [{ x: 140, y: 140 }, { x: 330, y: 140 }, { x: 330, y: 220 }]],
    ['demo-g13', '13', [{ x: 140, y: 140 }, { x: 280, y: 140 }, { x: 280, y: 220 }]],
    ['demo-data1', '', [{ x: 140, y: 200 }, { x: 140, y: 340 }, { x: 430, y: 340 }, { x: 650, y: 340 }], 'tele-data']
  ];
  routes.forEach(([routeId, group, points, layerId]) => {
    items.push(...wire(routeId, group, points, layerId));
  });
  routes.filter(([, , , layerId]) => layerId === 'tele-data').forEach(([, , , ,]) => {});
  const dataItems = items.filter(item => item.kind === 'wire' && item.layerId === 'tele-data');
  dataItems.forEach(item => {
    item.dataCableName = 'Demo nätverk';
    item.dataCableType = 'cat6a';
    item.dataCablePoe = true;
  });

  return {
    activeView: 'floorplan',
    meta: {
      projName: 'Demo — Villa Solängen',
      boardName: 'C1 — Huvudcentral',
      companyName: 'Demo El AB',
      authorName: 'Elprojektör',
      sysVolt: 230,
      mainFuse: 35,
      zPre: 280,
      ik3: 0.82,
      ik3AutoSync: true
    },
    modules: [
      { id: 'demo-m1', type: 'MAIN', nr: 'Q0', rating: 40, char: '-', phase: '3-fas', cable: 'N1XV 5G10', area: 10, length: 18, autoLen: false, install: 'A1', power: 0, desc: 'Huvudbrytare' },
      { id: 'demo-f1', type: 'RCD', nr: 'F1', rating: 40, char: '30mA', phase: '3-fas', cable: 'EQLQ 5G6', area: 6, length: 2, autoLen: false, install: 'A1', power: 0, desc: 'Jordfelsbrytare 30 mA', parentId: null, collapsed: false },
      { id: 'demo-g1', type: 'RCBO', parentId: 'demo-f1', nr: '1', rating: 16, char: 'C', phase: 'L1', cable: 'FQ 3G2,5', area: 2.5, length: 24, autoLen: true, install: 'A1', power: 3000, desc: 'Vägguttag kök', coincidenceFactor: 0.6 },
      { id: 'demo-g2', type: 'RCBO', parentId: 'demo-f1', nr: '2', rating: 10, char: 'B', phase: 'L1', cable: 'FQ 3G1,5', area: 1.5, length: 16, autoLen: true, install: 'A1', power: 450, desc: 'Allmän belysning', coincidenceFactor: 0.6 },
      { id: 'demo-g3', type: 'MCB1', parentId: 'demo-f1', nr: '3', rating: 16, char: 'C', phase: 'L3', cable: 'FQ 3G2,5', area: 2.5, length: 28, autoLen: true, install: 'A1', power: 1800, desc: 'Vardagsrum uttag', coincidenceFactor: 0.6 },
      { id: 'demo-g4', type: 'RCBO', parentId: 'demo-f1', nr: '4', rating: 16, char: 'C', phase: 'L1', cable: 'FQ 3G2,5', area: 2.5, length: 22, autoLen: true, install: 'A1', power: 1500, desc: 'Sovrum 1 uttag', coincidenceFactor: 0.6 },
      { id: 'demo-g5', type: 'RCBO', parentId: 'demo-f1', nr: '5', rating: 16, char: 'C', phase: 'L2', cable: 'FQ 3G2,5', area: 2.5, length: 30, autoLen: true, install: 'A1', power: 1500, desc: 'Sovrum 2 uttag', coincidenceFactor: 0.6 },
      { id: 'demo-g6', type: 'RCBO', parentId: 'demo-f1', nr: '6', rating: 16, char: 'C', phase: 'L2', cable: 'FQ 3G2,5', area: 2.5, length: 26, autoLen: true, install: 'A1', power: 1800, desc: 'Kontor uttag', coincidenceFactor: 0.6 },
      { id: 'demo-g7', type: 'RCBO', parentId: 'demo-f1', nr: '7', rating: 16, char: 'C', phase: 'L2', cable: 'FQ 3G2,5', area: 2.5, length: 20, autoLen: true, install: 'A1', power: 1200, desc: 'Toalett och badrum', coincidenceFactor: 0.6 },
      { id: 'demo-g8', type: 'MCB3', parentId: null, nr: '8', rating: 20, char: 'C', phase: '3-fas', cable: 'EQLQ 5G4', area: 4, length: 12, autoLen: true, install: 'A1', power: 7400, desc: 'Spis och ugn', coincidenceFactor: 0.8 },
      { id: 'demo-g9', type: 'MCB3', parentId: null, nr: '9', rating: 16, char: 'C', phase: '3-fas', cable: 'EQLQ 5G2,5', area: 2.5, length: 18, autoLen: true, install: 'A1', power: 3000, desc: 'Golvvärme', coincidenceFactor: 0.8 },
      { id: 'demo-g10', type: 'RCBO', parentId: 'demo-f1', nr: '10', rating: 16, char: 'C', phase: 'L3', cable: 'FQ 3G2,5', area: 2.5, length: 18, autoLen: true, install: 'A1', power: 1000, desc: 'Utomhus och altan', coincidenceFactor: 0.6 },
      { id: 'demo-g11', type: 'RCBO', parentId: 'demo-f1', nr: '11', rating: 16, char: 'C', phase: 'L1', cable: 'FQ 3G2,5', area: 2.5, length: 10, autoLen: true, install: 'A1', power: 2300, desc: 'Tvättmaskin', coincidenceFactor: 1 },
      { id: 'demo-g12', type: 'RCBO', parentId: 'demo-f1', nr: '12', rating: 16, char: 'C', phase: 'L2', cable: 'FQ 3G2,5', area: 2.5, length: 12, autoLen: true, install: 'A1', power: 2500, desc: 'Torktumlare', coincidenceFactor: 1 },
      { id: 'demo-g13', type: 'RCBO', parentId: 'demo-f1', nr: '13', rating: 16, char: 'C', phase: 'L1', cable: 'FQ 3G2,5', area: 2.5, length: 11, autoLen: true, install: 'A1', power: 1800, desc: 'Diskmaskin', coincidenceFactor: 1 }
    ],
    floorplan: {
      tool: 'hand',
      activeLayerId: 'building',
      layers: createFloorplanLayers(),
      activeGroup: '1',
      dataCableName: 'Demo nätverk',
      dataCableType: 'cat6a',
      dataCablePoe: true,
      networkDevicePoe: true,
      globalCoincidenceFactor: 0.6,
      loadWarningsEnabled: true,
      loadWarningThreshold: 80,
      metersPerGrid: 0.5,
      view: { zoom: 0.82, offsetX: 10, offsetY: 25 },
      wallSnap: true,
      background: null,
      items
    }
  };
}

function loadDemoProject() {
  if (!window.confirm('Ladda demo-projektet?\n\nOm du har gjort ändringar i det aktuella projektet ersätter demon dem. Spara först ner en JSON-fil om du vill behålla ändringarna.')) {
    return;
  }
  if (typeof DEMO_PROJECT !== 'object') {
    alert('Demoprojektet kunde inte laddas eftersom demo-data saknas.');
    return;
  }
  state = JSON.parse(JSON.stringify(DEMO_PROJECT));
  normalizeFloorplanLayers();
  normalizeModuleHierarchy();
  normalizeCoincidenceSettings();
  normalizeIk3Settings();
  fpState.wireRoute = null;
  fpState.wireDragging = false;
  fpState.wirePreviewPoint = null;
  fpState.dragging = false;
  fpState.panning = false;
  document.querySelectorAll('.nav-tab').forEach(button => {
    button.classList.toggle('active', button.dataset.view === 'floorplan');
  });
  renderAll();
  syncCableLengthsFromFloorplan();
  renderAll();
  savedProjectSnapshot = serializeProjectState();
}

document.getElementById('btnLoadDemo').onclick = loadDemoProject;

document.getElementById('btnExportJson').onclick = () => {
  updateMeta();
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${state.meta.projName.replace(/[^a-z0-9]/gi, '_')}.json`;
  savedProjectSnapshot = serializeProjectState();
  a.click();
};

document.getElementById('btnImportJson').onclick = () => document.getElementById('fileInput').click();
document.getElementById('fileInput').onchange = e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const project = JSON.parse(ev.target.result);
      project.schematics = SchematicEditor.normalize(project.schematics);
      state = project;
      normalizeFloorplanLayers();
      renderAll();
      savedProjectSnapshot = serializeProjectState();
    } catch (err) {
      alert(`Kunde inte läsa JSON-filen: ${err.message}`);
    }
  };
  reader.readAsText(file);
};

function renderAll() {
  state.schematics = SchematicEditor.normalize(state.schematics);
  document.querySelectorAll('.nav-tab').forEach(button => {
    button.classList.toggle('active', button.dataset.view === state.activeView);
  });
  normalizeFloorplanLayers();
  normalizeModuleHierarchy();
  normalizeCoincidenceSettings();
  normalizeIk3Settings();
  syncIk3Form();
  syncProjectForm();
  updateMetaReadouts();
  syncCableLengthsFromFloorplan();
  renderSidebar();
  renderView();
}

// Boot
renderAll();
savedProjectSnapshot = serializeProjectState();

window.addEventListener('beforeunload', event => {
  if (!hasUnsavedProjectChanges()) return;
  event.preventDefault();
  event.returnValue = '';
});
