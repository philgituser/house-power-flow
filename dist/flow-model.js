export const CARD_TYPE = "house-power-flow";
export const DEFAULT_IDLE_WATTS = 100;
export const DEFAULT_SOLAR_PEAK_KW = 8;
export const CHARGE_STYLES = {
  bar: "Percentage with level bar",
  number: "Percentage only",
  battery: "Percentage with battery gauge",
  top: "Full-width top bar",
};
export const ARTWORK_LIGHTING = {
  auto: "Automatic at sunset",
  day: "Always day",
  night: "Always night",
};
export const READOUT_STYLES = {
  augmented: "Augmented house (wide driveway)",
  classic: "Classic readouts",
};
export const READOUT_LAYOUTS = {
  home_left: { label: "Home bottom left · Battery bottom right", top: ["solar", "grid"], bottom: ["home", "battery"] },
  battery_left: { label: "Battery bottom left · Home bottom right", top: ["solar", "grid"], bottom: ["battery", "home"] },
  home_top: { label: "Home top right · Grid bottom right", top: ["solar", "home"], bottom: ["battery", "grid"] },
};
export const DEFAULT_ICONS = {
  solar: "mdi:solar-panel-large",
  grid: "mdi:transmission-tower",
  battery: "mdi:home-battery-outline",
  home: "mdi:home-outline",
  circuit: "mdi:flash",
};
export const VEHICLE_PHOTOS = {
  "red-model-y": "Red Tesla Model Y",
  "white-model-3": "White Tesla Model 3",
};

export function defaultVehiclePhoto(bay) {
  return bay === 0 ? "red-model-y" : "white-model-3";
}

const circuitDefaults = [
  { name: "Cars", icon: "mdi:car-electric", color: "#b6dc85", secondary_kind: "energy" },
  { name: "UPS", icon: "mdi:power-plug-battery", color: "#d8aff7", secondary_kind: "percent" },
  { name: "Cooking", icon: "mdi:stove", color: "#f4b281" },
  { name: "AC", icon: "mdi:air-conditioner", color: "#8fcdfc" },
  { name: "Hot water", icon: "mdi:water-boiler", color: "#ff9d8c", secondary_kind: "energy" },
  { name: "Kitchen", icon: "mdi:silverware-fork-knife", color: "#f0add2" },
  { name: "Pool filter", icon: "mdi:pool", color: "#8ed8dc" },
];

export function starterConfig() {
  return {
    battery_positive_discharges: true,
    motion: "animated",
    idle_watts: DEFAULT_IDLE_WATTS,
    show_idle_header: false,
    show_readout_icons: true,
    show_circuit_icons: true,
    circuit_strip_style: "inset",
    show_sunlight: true,
    solar_peak_kw: DEFAULT_SOLAR_PEAK_KW,
    show_flow_glow: true,
    hide_idle_sources: true,
    show_home_supply: true,
    show_physical_battery: true,
    battery_bar_direction_color: false,
    reading_shade: 54,
    readout_style: "augmented",
    circuit_placement: "side",
    charge_style: "bar",
    readout_layout: "home_left",
    house_artwork: "garage",
    artwork_lighting: "auto",
    narrow_artwork: "crop",
    compact_wide: true,
    circuits: circuitDefaults.map((circuit) => ({ ...circuit })),
    cars: [
      { name: "Model Y", photo: "red-model-y" },
      { name: "Model 3", photo: "white-model-3" },
    ],
  };
}

export function configWithDefaults(config) {
  const idleWatts = config.idle_watts;
  const solarPeak = config.solar_peak_kw;
  return {
    ...config,
    idle_watts: Number.isFinite(idleWatts) && idleWatts >= 0 ? idleWatts : DEFAULT_IDLE_WATTS,
    show_idle_header: config.show_idle_header === true,
    show_readout_icons: config.show_readout_icons !== false,
    show_circuit_icons: config.show_circuit_icons !== false,
    circuit_strip_style: config.circuit_strip_style === "plain" ? "plain" : "inset",
    show_sunlight: config.show_sunlight !== false,
    solar_peak_kw: Number.isFinite(solarPeak) && solarPeak >= 1 ? solarPeak : DEFAULT_SOLAR_PEAK_KW,
    show_flow_glow: config.show_flow_glow !== false,
    hide_idle_sources: config.hide_idle_sources !== false,
    show_home_supply: config.show_home_supply !== false,
    show_physical_battery: config.show_physical_battery !== false,
    battery_bar_direction_color: config.battery_bar_direction_color === true,
    reading_shade: Number.isFinite(config.reading_shade) ? Math.max(0, Math.min(80, config.reading_shade)) : 54,
    readout_style: config.readout_style === "classic" ? "classic" : "augmented",
    circuit_placement: config.circuit_placement === "below" ? "below" : "side",
    charge_style: Object.hasOwn(CHARGE_STYLES, config.charge_style) ? config.charge_style : "bar",
    readout_layout: Object.hasOwn(READOUT_LAYOUTS, config.readout_layout)
      ? config.readout_layout
      : config.top_right === "home" ? "home_top" : "home_left",
    house_artwork: config.house_artwork === "driveway" ? "driveway" : "garage",
    artwork_lighting: Object.hasOwn(ARTWORK_LIGHTING, config.artwork_lighting) ? config.artwork_lighting : "auto",
    narrow_artwork: config.narrow_artwork === "fit" ? "fit" : "crop",
    compact_wide: config.compact_wide !== false,
    battery_positive_discharges: config.battery_positive_discharges !== false,
    motion: ["animated", "static", "hidden"].includes(config.motion) ? config.motion : "animated",
    circuits: Array.isArray(config.circuits) ? config.circuits.filter(Boolean) : [],
    cars: Array.isArray(config.cars) ? config.cars.filter(Boolean).slice(0, 2) : [],
  };
}

export function sunlightStrength(watts, peakKw) {
  if (!Number.isFinite(watts) || watts <= 0) return 0;
  const peakWatts = peakKw * 1000;
  if (watts >= peakWatts) return 1;
  if (watts < 1000) return 0.07 + 0.15 * (watts / 1000);
  return 0.22 + 0.78 * ((watts - 1000) / (peakWatts - 1000));
}

export function entityIds(config) {
  return [...new Set([
    config.solar, config.solar_today, config.grid_import, config.grid_export, config.grid_today,
    config.battery, config.battery_soc, config.home, config.home_today,
    ...config.circuits.flatMap(({ entity, secondary }) => [entity, secondary]),
    ...config.cars.flatMap(({ tracker, cable, soc, charging }) => [tracker, cable, soc, charging]),
  ].filter(Boolean))];
}

const powerUnits = { "": 1, mw: 0.001, w: 1, kw: 1000, gw: 1e9 };
const energyUnits = { wh: 0.001, kwh: 1, mwh: 1000 };

function unitOf(state) {
  return state?.attributes?.unit_of_measurement?.trim() ?? "";
}

function numericState(state) {
  if (typeof state?.state !== "string" || !state.state.trim()) return null;
  const value = Number(state.state);
  return Number.isFinite(value) ? value : null;
}

function power(state) {
  const value = numericState(state);
  const unit = unitOf(state);
  const factor = unit === "MW" ? 1e6 : powerUnits[unit.toLowerCase()];
  return value === null || !Number.isFinite(factor) ? null : value * factor;
}

function isCharging(state, idleWatts) {
  const status = state?.state?.trim().toLowerCase();
  if (status === "on" || status === "charging") return true;
  const unit = unitOf(state).toLowerCase();
  return Boolean(unit) && Object.hasOwn(powerUnits, unit) && power(state) >= Math.max(1, idleWatts);
}

function positive(value) {
  return value === null ? null : Math.max(0, value);
}

function isIdle(watts, threshold) {
  return watts !== null && (watts === 0 || Math.abs(watts) < threshold);
}

function displayedPower(watts, threshold) {
  return isIdle(watts, threshold) ? 0 : watts;
}

export function numberFormat(locale) {
  const whole = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
  const decimal = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
  const tenth = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const hundredth = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 2 });
  const powerParts = (value) => {
    if (value === null) return { number: "—", unit: "" };
    const magnitude = Math.abs(value);
    return Math.round(magnitude) >= 1000
      ? { number: tenth.format(magnitude / 1000), unit: "kW" }
      : { number: whole.format(magnitude), unit: "W" };
  };
  return {
    decimal: decimal.format,
    tenth: tenth.format,
    powerParts,
    power(value) {
      const { number, unit } = powerParts(value);
      return unit ? `${number} ${unit}` : number;
    },
    kilowatts(value) {
      if (value > 0 && value < 5) return `<${hundredth.format(0.01)} kW`;
      return `${(value < 100 ? hundredth : tenth).format(value / 1000)} kW`;
    },
  };
}

function secondary(state, kind, format, assumeWattHours = false) {
  const value = numericState(state);
  if (value === null) return "";
  const unit = unitOf(state);
  if (kind === "percent") return `${format.decimal(value)}%`;
  if (kind === "energy") {
    const factor = energyUnits[unit.toLowerCase()] ?? (!unit && assumeWattHours ? 0.001 : undefined);
    if (factor !== undefined) return `${format.decimal(value * factor)} kWh`;
    if (!unit) return `${format.decimal(value)} kWh`;
  }
  return unit ? `${format.decimal(value)} ${unit}` : format.decimal(value);
}

function describeCircuit(circuit, states, format, idleWatts) {
  const state = states[circuit.entity];
  const watts = power(state);
  const threshold = Number.isFinite(circuit.idle_watts) && circuit.idle_watts >= 0 ? circuit.idle_watts : idleWatts;
  return {
    ...circuit,
    name: circuit.name || state?.attributes?.friendly_name || circuit.entity,
    icon: circuit.icon || DEFAULT_ICONS.circuit,
    watts,
    value: watts === null || watts >= 0 ? format.power(watts) : `−${format.power(watts)}`,
    detail: secondary(states[circuit.secondary], circuit.secondary_kind, format, /_wh$/i.test(circuit.secondary ?? "")),
    idle: isIdle(watts, threshold),
  };
}

// When several sources serve several loads, only their minimum contributions
// can be established without an allocation reading from the inverter.
function allocateDemand(sources, demand, otherDemand) {
  if (!Number.isFinite(demand) || demand <= 0 || !Number.isFinite(otherDemand) || sources.some(({ watts }) => !Number.isFinite(watts))) return null;
  const total = sources.reduce((sum, { watts }) => sum + watts, 0);
  const otherSinks = Math.max(otherDemand, total - demand, 0);
  const known = sources.map((source) => ({
    ...source,
    minimum: Math.max(0, source.watts - otherSinks),
  }));
  const unknown = Math.max(0, demand - known.reduce((sum, { minimum }) => sum + minimum, 0));
  const uncertain = unknown > 0.5;
  const segments = known.filter(({ minimum }) => minimum > 0).map(({ key, label, watts, minimum }) => ({
    key, label, watts: minimum, minimum: uncertain && watts - minimum > 0.5,
  }));
  if (uncertain) {
    const possibleSources = known.filter(({ watts, minimum }) => watts - minimum > 0.5);
    const balanced = Math.abs(total - demand - otherDemand) <= 0.5;
    const label = balanced && possibleSources.length === 2 && possibleSources.some(({ key }) => key === "solar") && possibleSources.some(({ key }) => key === "grid")
      ? "Solar / grid" : "Unresolved";
    segments.push({ key: "unknown", label, watts: unknown, minimum: false });
  }
  return { segments, uncertain, total: segments.reduce((sum, { watts }) => sum + watts, 0) };
}

function describeSupply(solar, gridImport, gridExport, battery, home, idleWatts, format) {
  if (![solar, gridImport, gridExport, battery, home].every(Number.isFinite)) return { homeSupply: null, batteryStatus: "", batterySource: "" };
  const sources = [
    { key: "grid", label: "Grid", watts: gridImport },
    { key: "solar", label: "Solar", watts: solar },
    { key: "battery", label: "Battery", watts: Math.max(0, battery) },
  ];
  const charging = Math.max(0, -battery);
  const homeSupply = isIdle(home, idleWatts) ? null : allocateDemand(sources, home, charging + gridExport);
  const chargingSupply = isIdle(charging, idleWatts) ? null : allocateDemand(sources, charging, home + gridExport);
  let batteryStatus = "";
  let batterySource = "";
  if (chargingSupply && !chargingSupply.uncertain && chargingSupply.segments.length === 1) {
    batteryStatus = `Charging from ${chargingSupply.segments[0].label.toLowerCase()}`;
  } else if (chargingSupply) {
    const grid = chargingSupply.segments.find(({ key }) => key === "grid");
    if (grid) batterySource = `Grid ${grid.minimum ? "≥ " : ""}${format.kilowatts(grid.watts)}`;
    else if (chargingSupply.uncertain) batterySource = "Source mix uncertain";
  }
  return { homeSupply, batteryStatus, batterySource };
}

export function describeFlow(config, states, format) {
  const solar = config.solar ? positive(power(states[config.solar])) : 0;
  const gridImport = config.grid_import ? positive(power(states[config.grid_import])) : 0;
  const gridExport = config.grid_export ? positive(power(states[config.grid_export])) : 0;
  const rawBattery = config.battery ? power(states[config.battery]) : 0;
  const battery = rawBattery === null ? null : rawBattery * (config.battery_positive_discharges ? 1 : -1);
  const netGrid = gridImport === null || gridExport === null ? null : gridImport - gridExport;
  const hasSupply = config.solar || config.battery || config.grid_import || config.grid_export;
  const canBalance = hasSupply && [solar, netGrid, battery].every((value) => value !== null);
  const home = config.home
    ? positive(power(states[config.home]))
    : canBalance ? Math.max(0, solar + netGrid + battery) : null;
  const visibleBattery = displayedPower(battery, config.idle_watts);
  const grid = displayedPower(netGrid, config.idle_watts);
  const batteryMode = visibleBattery === null ? "" : visibleBattery > 0 ? "Discharging" : visibleBattery < 0 ? "Charging" : "Idle";
  const gridMode = grid === null ? "" : grid > 0 ? "Importing" : grid < 0 ? "Exporting" : config.grid_import || config.grid_export ? "Idle" : "";
  const { homeSupply, batteryStatus, batterySource } = hasSupply
    ? describeSupply(solar, gridImport, gridExport, battery, home, config.idle_watts, format)
    : { homeSupply: null, batteryStatus: "", batterySource: "" };
  const daily = (id, label = "today") => {
    const value = secondary(states[id], "energy", format);
    return value ? `${value} ${label}` : "";
  };
  const circuits = config.circuits
    .filter(({ entity }) => entity)
    .map((circuit) => describeCircuit(circuit, states, format, config.idle_watts));
  const active = circuits
    .filter(({ watts, idle }) => watts !== null && !idle)
    .sort((left, right) => Math.abs(right.watts) - Math.abs(left.watts));
  return {
    readings: {
      solar: { watts: config.solar ? displayedPower(solar, config.idle_watts) : null, detail: daily(config.solar_today), entity: config.solar },
      grid: { watts: config.grid_import || config.grid_export ? grid : null, detail: daily(config.grid_today, "imported"), mode: gridMode, entity: netGrid < 0 ? (config.grid_export || config.grid_import) : (config.grid_import || config.grid_export) },
      battery: {
        watts: config.battery ? visibleBattery : null,
        charge: numericState(states[config.battery_soc]),
        mode: config.battery ? batteryMode : "",
        status: batteryStatus,
        source: batterySource,
        entity: config.battery || config.battery_soc,
      },
      home: { watts: displayedPower(home, config.idle_watts), detail: daily(config.home_today), supply: homeSupply },
    },
    active,
    idle: circuits.filter(({ idle }) => idle),
    unavailable: circuits.filter(({ watts }) => watts === null),
    cars: config.cars.map((car, index) => {
      const tracker = states[car.tracker];
      const photo = Object.hasOwn(VEHICLE_PHOTOS, car.photo) ? car.photo : defaultVehiclePhoto(index);
      const soc = numericState(states[car.soc]);
      return {
        present: tracker?.state === "home",
        plugged: states[car.cable]?.state === "on",
        charging: isCharging(states[car.charging], config.idle_watts),
        soc: soc !== null && soc >= 0 && soc <= 100 ? soc : null,
        name: car.name || tracker?.attributes?.friendly_name || VEHICLE_PHOTOS[photo],
        photo,
        tracker: car.tracker,
        cable: car.cable,
      };
    }),
  };
}
