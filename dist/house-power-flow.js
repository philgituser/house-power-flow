import { cardStyles } from "./card-styles.js?v=13";
import {
  CARD_TYPE, DEFAULT_ICONS, READOUT_LAYOUTS, VEHICLE_PHOTOS, configWithDefaults, describeFlow, entityIds, numberFormat, starterConfig,
  sunlightStrength,
} from "./flow-model.js?v=13";

const artworkLayouts = {
  garage: {
    routes: {
      solar: "M 286 179 L 380 176 Q 402 175 402 198 V 246 Q 402 256 412 256 H 421 V 274",
      grid: "M 421 275 H 444 Q 453 275 453 266 V 247 Q 453 238 463 238 H 811 Q 825 238 825 253 V 311",
      battery: "M 421 295 V 338",
    },
    cables: [
      { start: [635, 351], end: [620, 374], path: "M 635 351 C 633 361 643 386 630 387 Q 624 386 620 374" },
      { start: [653, 351], end: [672, 374], path: "M 653 351 C 655 361 647 387 661 388 Q 669 387 672 374" },
    ],
  },
  driveway: {
    routes: {
      solar: "M 795 207 L 681 192 Q 668 190 667 203 L 663 246 V 302",
      grid: "M 660 342 V 420 Q 660 432 670 438 L 697 454 Q 706 460 706 472 V 497",
      battery: "M 669 321 H 688 Q 697 321 697 331 V 364",
    },
    cables: [
      {
        start: [185, 347],
        path: "M 185 347 C 186 365 187 384 193 399 Q 200 414 190 426",
      },
      {
        start: [193, 347], end: [228, 317],
        path: "M 193 347 C 193 369 193 392 199 406 Q 203 413 211 410",
        connector: "M 211 410 C 228 404 215 355 228 317",
      },
    ],
  },
};
for (const [key, artwork] of Object.entries(artworkLayouts)) {
  const prefix = key === "driveway" ? "driveway-" : "";
  artwork.house = new URL(`${prefix}house.webp`, import.meta.url).href;
  artwork.nightHouse = new URL(`${prefix}house-night.webp`, import.meta.url).href;
  artwork.vehicles = Object.fromEntries(Object.keys(VEHICLE_PHOTOS).map((photo) => [
    photo, new URL(`${prefix}${photo}.webp`, import.meta.url).href,
  ]));
}
const sunlightURL = new URL("./solar-sunbeams.webp?v=4", import.meta.url).href;
const chargerURL = new URL("./garage-charger.webp", import.meta.url).href;
const names = { solar: "Solar", grid: "Grid", home: "Home", battery: "Battery" };
const detailMarkup = '<span class="detail" hidden></span>';
const modeMarkup = '<span class="mode" hidden></span>';
const separatorMarkup = '<span class="separator" aria-hidden="true" hidden>·</span>';
const batteryMarkup = `
  <span class="charge-panel" hidden>
    <span class="charge-gauge" aria-hidden="true" hidden></span>
    <strong class="charge-percent" hidden></strong>
    ${modeMarkup}
    <span class="battery-source" hidden></span>
  </span>`;
const readingDetails = `<span class="subline" hidden>${modeMarkup + separatorMarkup + detailMarkup}</span>`;
const supplyKeys = ["grid", "solar", "battery", "unknown"];
const supplyMarkup = `
  <span class="home-supply" hidden>
    <span class="supply-heading"><span>Home supply</span><span class="supply-uncertainty" hidden>Partly unknown</span></span>
    <span class="supply-bar" role="img">
      ${supplyKeys.map((key) => `<span class="supply-segment" data-source="${key}" hidden><span class="supply-segment-label"></span><strong class="supply-segment-value"></strong></span>`).join("")}
    </span>
    <span class="supply-legend" aria-hidden="true">
      ${supplyKeys.map((key) => `<span class="supply-legend-entry" data-source="${key}" hidden><span class="supply-dot"></span><span class="supply-legend-text"></span></span>`).join("")}
    </span>
  </span>`;
const readoutMarkup = (key) => `
  <button class="readout" type="button" data-reading="${key}" ${key === "home" ? 'aria-controls="circuits" aria-expanded="false"' : ""}>
    <span class="readout-name">
      <ha-icon class="readout-icon" aria-hidden="true"></ha-icon>
      <span>${names[key]}</span>
      ${key === "home" ? '<span class="expand" aria-hidden="true"></span>' : ""}
    </span>
    <strong class="readout-value"><span class="readout-number">—</span><span class="readout-unit" hidden></span></strong>
    ${key === "battery" ? batteryMarkup : readingDetails}
    ${key === "home" ? supplyMarkup : ""}
  </button>`;
const routeMarkup = ([key, path]) => `
  <g class="route" data-route="${key}">
    <path class="halo" d="${path}"></path>
    <path class="base" d="${path}"></path>
    <path class="pulse" d="${path}" pathLength="100"></path>
  </g>`;
const markerMarkup = (key) => `
  <marker id="arrow-${key}" viewBox="0 0 8 8" markerWidth="3" markerHeight="3" refX="7" refY="4" orient="auto-start-reverse">
    <path d="M 0 0 L 8 4 L 0 8 Z" fill="var(--${key === "battery" ? "battery-flow" : key})"></path>
  </marker>`;
const slotMarkup = (index) => `
  <button class="vehicle" type="button" data-bay="${index}" hidden>
    <img class="car-photo" alt="" decoding="async">
    <span class="car-charge" aria-hidden="true" hidden>
      <span class="car-charge-readout">
        <ha-icon class="car-charging-icon" icon="mdi:lightning-bolt" hidden></ha-icon>
        <span class="car-charge-percent"></span>
      </span>
    </span>
  </button>`;

const cardTemplate = document.createElement("template");
cardTemplate.innerHTML = `
  <style>${cardStyles}</style>
  <ha-card>
    <div class="battery-banner" role="meter" aria-label="Battery charge" aria-valuemin="0" aria-valuemax="100" hidden>
      <span class="battery-banner-label" aria-hidden="true">Battery charge</span>
      <strong class="battery-banner-percent" aria-hidden="true"></strong>
    </div>
    <div class="main-layout">
    <div class="overview">
      <div class="readouts top">${READOUT_LAYOUTS.home_left.top.map(readoutMarkup).join("")}</div>
      <div class="scene" data-artwork="garage">
        <div class="artboard">
          <img class="house-art" width="1200" height="800" alt="" decoding="async">
          <div class="sunlight" hidden aria-hidden="true">
            <img class="sun-rays" alt="" decoding="async">
            <span class="lit-panels"></span>
          </div>
          <img class="wall-charger" src="${chargerURL}" alt="" decoding="async">
          <span class="physical-battery" role="meter" aria-label="Battery charge on house" aria-valuemin="0" aria-valuemax="100" hidden><span></span></span>
          <svg class="overlay flow-overlay" viewBox="0 0 900 600" preserveAspectRatio="none" aria-hidden="true">
            <defs>${Object.keys(artworkLayouts.garage.routes).map(markerMarkup).join("")}</defs>
            <g class="routes">${Object.entries(artworkLayouts.garage.routes).map(routeMarkup).join("")}</g>
          </svg>
          ${slotMarkup(0)}${slotMarkup(1)}
          <svg class="overlay garage-cables" viewBox="0 0 900 600" preserveAspectRatio="none" aria-hidden="true">
            ${artworkLayouts.garage.cables.map(({ path, start }, index) => `
              <g data-cable="${index}" style="display: none">
                <path class="cable-outline" d="${path}"></path>
                <path class="cable" d="${path}"></path>
                <circle class="socket" cx="${start[0]}" cy="${start[1]}" r="3.5"></circle>
              </g>`).join("")}
          </svg>
          <svg class="overlay garage-connectors" viewBox="0 0 900 600" preserveAspectRatio="none" aria-hidden="true">
            ${artworkLayouts.garage.cables.map(({ end }, index) => `
              <g data-connector="${index}" style="display: none">
                <path class="cable-outline"></path>
                <path class="cable"></path>
                <circle class="socket" cx="${end[0]}" cy="${end[1]}" r="3.5"></circle>
              </g>`).join("")}
          </svg>
        </div>
      </div>
      <div class="readouts bottom">${READOUT_LAYOUTS.home_left.bottom.map(readoutMarkup).join("")}</div>
    </div>
    <div class="load-strip" role="group" aria-label="Largest active circuits" hidden></div>
    </div>
    <section id="circuits" class="circuit-pane" aria-labelledby="circuits-title" hidden>
      <h2 id="circuits-title">Home circuits</h2>
      <div class="circuit-list" data-list="active"></div>
      <h3 class="idle-heading" hidden></h3>
      <div class="circuit-list" data-list="idle"></div>
      <div class="circuit-list" data-list="unavailable"></div>
      <p class="empty" hidden>No circuits configured</p>
    </section>
    <div class="card-end" hidden></div>
  </ha-card>`;

const circuitTemplate = document.createElement("template");
circuitTemplate.innerHTML = `
  <button class="circuit" type="button">
    <ha-icon aria-hidden="true"></ha-icon>
    <span class="circuit-info"><span class="name"></span><small hidden></small></span>
    <strong class="circuit-watts"></strong>
  </button>`;

function setText(element, text) {
  if (element.textContent !== text) element.textContent = text;
}

function setIcon(element, icon) {
  if (element.getAttribute("icon") !== icon) element.setAttribute("icon", icon);
}

function setColor(element, property, color, fallback) {
  const desired = color && CSS.supports("color", color) ? color : fallback;
  if (element.style.getPropertyValue(property) !== desired) element.style.setProperty(property, desired);
}

function updateReadingDetails(button, reading) {
  const subline = button.querySelector(".subline");
  const detail = subline.querySelector(".detail");
  const mode = subline.querySelector(".mode");
  setText(detail, reading.detail);
  setText(mode, reading.mode ?? "");
  detail.hidden = !reading.detail;
  mode.hidden = !reading.mode;
  subline.querySelector(".separator").hidden = detail.hidden || mode.hidden;
  subline.hidden = detail.hidden && mode.hidden;
}

function setChargeFill(element, charge) {
  const level = Math.max(0, Math.min(100, charge));
  const fill = `${level}%`;
  if (element.style.getPropertyValue("--charge-fill") !== fill) element.style.setProperty("--charge-fill", fill);
  return level;
}

function updateBatteryCharge(button, { charge, mode, status, source }, format) {
  const panel = button.querySelector(".charge-panel");
  const percentage = panel.querySelector(".charge-percent");
  const gauge = panel.querySelector(".charge-gauge");
  const modeElement = panel.querySelector(".mode");
  const sourceDetail = panel.querySelector(".battery-source");
  const available = charge !== null && panel.dataset.style !== "top";
  setText(percentage, available ? `${format.tenth(charge)}%` : "");
  setText(modeElement, status || mode);
  percentage.hidden = !available;
  gauge.hidden = !available;
  if (available) setChargeFill(gauge, charge);
  modeElement.hidden = !mode;
  setText(sourceDetail, source || "");
  sourceDetail.hidden = !source;
  panel.hidden = !available && !mode && !source;
}

function supplyDescription(supply, format) {
  if (!supply?.segments.length) return "";
  return supply.segments.map(({ label, watts, minimum, key }) => `${label} ${minimum ? "at least " : ""}${format.kilowatts(watts)}${key === "unknown" ? " uncertain" : ""}`).join(", ");
}

function updateHomeSupply(button, supply, format, enabled) {
  const panel = button.querySelector(".home-supply");
  panel.hidden = !enabled || !supply?.segments.length;
  if (panel.hidden) return;
  panel.querySelector(".supply-uncertainty").hidden = !supply.uncertain;
  panel.querySelector(".supply-bar").setAttribute("aria-label", supplyDescription(supply, format));
  const segments = new Map(supply.segments.map((segment) => [segment.key, segment]));
  for (const key of supplyKeys) {
    const segment = segments.get(key);
    const block = panel.querySelector(`.supply-segment[data-source="${key}"]`);
    const legend = panel.querySelector(`.supply-legend-entry[data-source="${key}"]`);
    block.hidden = legend.hidden = !segment;
    if (!segment) continue;
    const label = `${segment.label}${segment.minimum ? " min." : ""}`;
    const value = `${format.kilowatts(segment.watts)}${key === "unknown" ? "?" : ""}`;
    setText(block.querySelector(".supply-segment-label"), label);
    setText(block.querySelector(".supply-segment-value"), value);
    setText(legend.querySelector(".supply-legend-text"), `${label} ${value}`);
    const title = `${label} ${value}`;
    if (block.title !== title) block.title = title;
    const fraction = segment.watts / supply.total;
    const weight = String(fraction);
    if (block.style.flexGrow !== weight) block.style.flexGrow = weight;
    const small = String(fraction < 0.23);
    if (legend.dataset.small !== small) legend.dataset.small = small;
    const smallOnCompact = String(fraction < 0.28);
    if (legend.dataset.smallOnCompact !== smallOnCompact) legend.dataset.smallOnCompact = smallOnCompact;
    if (key === "unknown") {
      const mixed = String(segment.label === "Solar / grid");
      block.dataset.mixed = legend.dataset.mixed = mixed;
    }
  }
}

function updateReadout(button, reading, format, config) {
  const key = button.dataset.reading;
  const value = button.querySelector(".readout-value");
  const { number, unit } = format.powerParts(reading.watts);
  setText(value.querySelector(".readout-number"), number);
  const unitElement = value.querySelector(".readout-unit");
  setText(unitElement, unit);
  unitElement.hidden = !unit;
  value.hidden = config.hide_idle_sources && (key === "solar" || key === "grid") && reading.watts === 0;
  if (key === "battery") updateBatteryCharge(button, reading, format);
  else updateReadingDetails(button, reading);
  if (key === "home") updateHomeSupply(button, reading.supply, format, config.show_home_supply);
  if (key !== "home") {
    button.dataset.entity = reading.entity ?? "";
    button.disabled = !reading.entity;
  }
}

function updateRoute(route, watts, direction) {
  const active = watts !== null && Math.abs(watts) >= 1;
  const next = active ? direction : undefined;
  if (route.dataset.direction === next) return;
  const base = route.querySelector(".base");
  base.removeAttribute("marker-start");
  base.removeAttribute("marker-end");
  if (active) {
    route.dataset.direction = next;
    base.setAttribute(next === "reverse" ? "marker-start" : "marker-end", `url(#arrow-${route.dataset.route})`);
  } else {
    delete route.dataset.direction;
  }
}

function updateCircuits(list, circuits, status, showDetail) {
  const remaining = new Map(Array.from(list.children, (row) => [row.dataset.key, row]));
  const occurrences = new Map();
  circuits.forEach((circuit, index) => {
    const occurrence = occurrences.get(circuit.entity) ?? 0;
    occurrences.set(circuit.entity, occurrence + 1);
    const key = `${circuit.entity}:${occurrence}`;
    const row = remaining.get(key) ?? circuitTemplate.content.firstElementChild.cloneNode(true);
    remaining.delete(key);
    row.dataset.key = key;
    row.dataset.entity = circuit.entity;
    row.dataset.state = status;
    row.title = circuit.name;
    setColor(row, "--circuit-color", circuit.color, "#a1c9f2");
    setIcon(row.querySelector("ha-icon"), circuit.icon);
    setText(row.querySelector(".name"), circuit.name);
    setText(row.querySelector(".circuit-watts"), circuit.value);
    const detail = row.querySelector("small");
    setText(detail, circuit.detail);
    detail.hidden = !showDetail || !circuit.detail;
    if (list.children[index] !== row) list.insertBefore(row, list.children[index] ?? null);
  });
  remaining.forEach((row) => row.remove());
}

class HousePowerFlow extends HTMLElement {
  #config;
  #hass;
  #states = [];
  #watched = [];
  #language;
  #format;
  #view;
  #expanded = false;
  #observer;
  #inView = false;
  #frame = null;
  #readouts;
  #paths;
  #vehicles;
  #cables;
  #connectors;
  #sunlight;
  #scene;
  #houseArt;
  #batteryBanner;
  #physicalBattery;
  #artwork = "garage";
  #requestedArtwork = "garage";
  #night = null;
  #missingNightArtwork = new Set();

  constructor() {
    super();
    this.attachShadow({ mode: "open" }).append(cardTemplate.content.cloneNode(true));
    this.#readouts = Object.fromEntries([...this.shadowRoot.querySelectorAll(".readout")]
      .map((button) => [button.dataset.reading, button]));
    this.#paths = Object.fromEntries([...this.shadowRoot.querySelectorAll(".route")]
      .map((path) => [path.dataset.route, path]));
    this.#vehicles = [...this.shadowRoot.querySelectorAll(".vehicle")];
    this.#cables = [...this.shadowRoot.querySelectorAll("[data-cable]")];
    this.#connectors = [...this.shadowRoot.querySelectorAll("[data-connector]")];
    this.#sunlight = this.shadowRoot.querySelector(".sunlight");
    this.#scene = this.shadowRoot.querySelector(".scene");
    this.#houseArt = this.#scene.querySelector(".house-art");
    this.#batteryBanner = this.shadowRoot.querySelector(".battery-banner");
    this.#physicalBattery = this.shadowRoot.querySelector(".physical-battery");
    this.#houseArt.addEventListener("error", () => {
      if (this.#houseArt.src === artworkLayouts[this.#artwork].nightHouse) {
        this.#missingNightArtwork.add(this.#artwork);
        this.#refresh(true);
        return;
      }
      if (this.#artwork !== "driveway") return;
      this.#setArtwork("garage");
      this.#refresh(true);
    });
    this.shadowRoot.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (button?.dataset.reading === "home") {
        this.#expanded = !this.#expanded;
        this.#updateCircuits();
      } else if (button?.dataset.entity) {
        this.dispatchEvent(new CustomEvent("hass-more-info", {
          detail: { entityId: button.dataset.entity }, bubbles: true, composed: true,
        }));
      }
    });
  }

  static getStubConfig() {
    return starterConfig();
  }

  static async getConfigElement() {
    await import("./card-editor.js?v=13");
    return document.createElement("house-power-flow-editor");
  }

  getCardSize() {
    return this.#expanded ? 8 : 5;
  }

  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 6 };
  }

  connectedCallback() {
    if (!("IntersectionObserver" in window)) {
      this.#setInView(true);
      return;
    }
    this.#observer = new IntersectionObserver((entries, observer) => {
      if (observer === this.#observer) this.#setInView(entries.at(-1).isIntersecting);
    });
    this.#observer.observe(this);
  }

  disconnectedCallback() {
    this.#observer?.disconnect();
    this.#observer = undefined;
    this.#setInView(false);
  }

  setConfig(config) {
    this.#config = configWithDefaults(config);
    this.#watched = entityIds(this.#config);
    const card = this.shadowRoot.querySelector("ha-card");
    card.dataset.showReadoutIcons = String(this.#config.show_readout_icons);
    card.dataset.showCircuitIcons = String(this.#config.show_circuit_icons);
    card.dataset.circuitStripStyle = this.#config.circuit_strip_style;
    card.dataset.compactWide = String(this.#config.compact_wide);
    card.dataset.readoutStyle = this.#config.readout_style;
    card.dataset.circuitPlacement = this.#config.circuit_placement;
    card.dataset.batteryBarDirectionColor = String(this.#config.battery_bar_direction_color);
    card.style.setProperty("--reading-shade", this.#config.reading_shade / 100);
    this.#readouts.battery.querySelector(".charge-panel").dataset.style = this.#config.charge_style;
    const layout = READOUT_LAYOUTS[this.#config.readout_layout];
    for (const position of ["top", "bottom"]) {
      const row = this.shadowRoot.querySelector(`.readouts.${position}`);
      const [left, right] = layout[position].map((key) => this.#readouts[key]);
      if (row.firstElementChild !== left || row.lastElementChild !== right) row.append(left, right);
    }
    this.#scene.dataset.motion = this.#config.motion;
    this.#scene.dataset.glow = String(this.#config.show_flow_glow);
    this.#scene.dataset.narrowArtwork = this.#config.narrow_artwork;
    if (this.#requestedArtwork !== this.#config.house_artwork) {
      this.#requestedArtwork = this.#config.house_artwork;
      this.#setArtwork(this.#requestedArtwork);
    }
    for (const [key, button] of Object.entries(this.#readouts)) {
      setIcon(button.querySelector(".readout-icon"), this.#config[`${key}_icon`] || DEFAULT_ICONS[key]);
    }
    this.#refresh(true);
  }

  set hass(value) {
    this.#hass = value;
    this.#scheduleRefresh();
  }

  #setArtwork(key) {
    const artwork = artworkLayouts[key];
    this.#artwork = key;
    this.#scene.dataset.artwork = key;
    this.shadowRoot.querySelector("ha-card").dataset.artwork = key;
    for (const [route, path] of Object.entries(artwork.routes)) {
      for (const layer of this.#paths[route].querySelectorAll("path")) layer.setAttribute("d", path);
    }
    this.#cables.forEach((cable, index) => {
      const { path, start, end, connector = "" } = artwork.cables[index];
      [[cable, path, start], [this.#connectors[index], connector, end]].forEach(([segment, geometry, point]) => {
        for (const layer of segment.querySelectorAll("path")) layer.setAttribute("d", geometry);
        if (!point) return;
        const [x, y] = point;
        const socket = segment.querySelector("circle");
        socket.setAttribute("cx", x);
        socket.setAttribute("cy", y);
      });
    });
  }

  #setInView(visible) {
    this.#inView = visible;
    this.toggleAttribute("in-view", visible);
    if (visible) {
      this.#scheduleRefresh();
    } else if (this.#frame !== null) {
      cancelAnimationFrame(this.#frame);
      this.#frame = null;
    }
  }

  #scheduleRefresh() {
    if (!this.#inView || !this.#config || this.#frame !== null) return;
    this.#frame = requestAnimationFrame(() => {
      this.#frame = null;
      this.#refresh(false);
    });
  }

  #refresh(force) {
    if (!this.#config) return;
    const states = this.#hass?.states ?? {};
    const locale = this.#hass?.locale?.language || this.#hass?.language || "en";
    const lighting = this.#config.artwork_lighting;
    const night = lighting === "auto" && !this.#hass
      ? null
      : lighting === "night" || (lighting === "auto" && states["sun.sun"]?.state === "below_horizon");
    const observed = this.#watched.map((id) => states[id]);
    if (!force && night === this.#night && locale === this.#language && observed.every((state, index) => state === this.#states[index])) return;
    this.#night = night;
    if (locale !== this.#language) {
      this.#format = numberFormat(locale);
      this.#language = locale;
    }
    this.#states = observed;
    this.#view = describeFlow(this.#config, states, this.#format);
    const { readings, cars } = this.#view;
    const card = this.shadowRoot.querySelector("ha-card");
    card.dataset.batteryMode = readings.battery.mode.toLowerCase();
    for (const [key, reading] of Object.entries(readings)) {
      updateReadout(this.#readouts[key], reading, this.#format, this.#config);
    }
    this.#updateBatteryBanner(readings.battery.charge);
    this.#updatePhysicalBattery(readings.battery.charge);
    updateRoute(this.#paths.solar, readings.solar.watts, "forward");
    updateRoute(this.#paths.grid, readings.grid.watts, readings.grid.watts > 0 ? "reverse" : "forward");
    updateRoute(this.#paths.battery, readings.battery.watts, readings.battery.watts > 0 ? "reverse" : "forward");
    this.#updateHouseArt();
    this.#updateSunlight(night ? 0 : readings.solar.watts);
    this.#vehicles.forEach((button, index) => {
      const car = cars[index];
      const plugged = car?.present && car.plugged;
      button.hidden = !car?.present;
      this.#cables[index].style.display = plugged ? "" : "none";
      this.#connectors[index].style.display = plugged && artworkLayouts[this.#artwork].cables[index].end ? "" : "none";
      if (!car?.present) return;
      const photo = button.querySelector(".car-photo");
      const photoURL = artworkLayouts[this.#artwork].vehicles[car.photo];
      if (photo.src !== photoURL) photo.src = photoURL;
      const charge = button.querySelector(".car-charge");
      const percentage = car.soc === null ? "" : `${this.#format.decimal(Math.round(car.soc))}%`;
      charge.hidden = !percentage && !car.charging;
      charge.toggleAttribute("data-level", Boolean(percentage));
      charge.querySelector(".car-charging-icon").hidden = !car.charging;
      const chargePercentage = charge.querySelector(".car-charge-percent");
      chargePercentage.hidden = !percentage;
      setText(chargePercentage, percentage);
      if (percentage) charge.style.setProperty("--car-soc", `${car.soc}%`);
      const chargeStatus = percentage ? ` · ${percentage} battery` : "";
      const chargingStatus = car.charging ? " · charging" : "";
      const cableStatus = plugged ? " · cable connected" : "";
      const status = `${car.name} at home${chargeStatus}${chargingStatus}${cableStatus}`;
      button.title = status;
      button.setAttribute("aria-label", status);
      button.dataset.entity = plugged ? car.cable : car.tracker;
    });
    this.#updateCircuits();
  }

  #updateHouseArt() {
    if (this.#night === null) return;
    const artwork = artworkLayouts[this.#artwork];
    const nightArt = this.#night && !this.#missingNightArtwork.has(this.#artwork);
    const lighting = nightArt ? "night" : this.#night ? "dim" : "day";
    const source = nightArt ? artwork.nightHouse : artwork.house;
    if (this.#scene.dataset.lighting !== lighting) this.#scene.dataset.lighting = lighting;
    if (this.#houseArt.src !== source) this.#houseArt.src = source;
  }

  #updateBatteryBanner(charge) {
    const banner = this.#batteryBanner;
    banner.hidden = this.#config.charge_style !== "top" || charge === null;
    if (banner.hidden) return;
    const level = setChargeFill(banner, charge);
    const value = String(level);
    if (banner.getAttribute("aria-valuenow") !== value) banner.setAttribute("aria-valuenow", value);
    setText(banner.querySelector(".battery-banner-percent"), `${this.#format.tenth(level)}%`);
  }

  #updatePhysicalBattery(charge) {
    const gauge = this.#physicalBattery;
    gauge.hidden = !this.#config.show_physical_battery || this.#artwork !== "driveway" || charge === null;
    if (gauge.hidden) return;
    const value = String(setChargeFill(gauge, charge));
    if (gauge.getAttribute("aria-valuenow") !== value) gauge.setAttribute("aria-valuenow", value);
  }

  #updateSunlight(watts) {
    const strength = this.#config.show_sunlight ? sunlightStrength(watts, this.#config.solar_peak_kw) : 0;
    this.#sunlight.hidden = strength === 0;
    if (!strength) return;
    const rays = this.#sunlight.querySelector(".sun-rays");
    if (!rays.src) rays.src = sunlightURL;
    this.#sunlight.style.setProperty("--sun-strength", strength.toFixed(3));
  }

  #updateCircuits() {
    if (!this.#view) return;
    const { active, idle, unavailable } = this.#view;
    const strip = this.shadowRoot.querySelector(".load-strip");
    const pane = this.shadowRoot.querySelector(".circuit-pane");
    strip.hidden = this.#expanded || !active.length;
    this.shadowRoot.querySelector("ha-card").dataset.activeCircuits = String(!strip.hidden);
    pane.hidden = !this.#expanded;
    this.shadowRoot.querySelector(".card-end").hidden = !strip.hidden || !pane.hidden;
    const home = this.#readouts.home;
    home.setAttribute("aria-expanded", String(this.#expanded));
    const supply = this.#config.show_home_supply ? supplyDescription(this.#view.readings.home.supply, this.#format) : "";
    home.setAttribute("aria-label", `Home ${this.#format.power(this.#view.readings.home.watts)}. ${supply ? `${supply}. ` : ""}${this.#expanded ? "Hide" : "Show"} circuits`);
    if (!strip.hidden) updateCircuits(strip, active.slice(0, 3), "active", false);
    if (!this.#expanded) return;
    const idleHeading = pane.querySelector(".idle-heading");
    idleHeading.hidden = !this.#config.show_idle_header || !idle.length;
    setText(idleHeading, `${idle.length} idle ${idle.length === 1 ? "circuit" : "circuits"}`);
    pane.querySelector(".empty").hidden = Boolean(active.length || idle.length || unavailable.length);
    for (const [status, circuits] of Object.entries({ active, idle, unavailable })) {
      updateCircuits(pane.querySelector(`[data-list="${status}"]`), circuits, status, true);
    }
  }
}

if (!customElements.get(CARD_TYPE)) {
  customElements.define(CARD_TYPE, HousePowerFlow);
  (window.customCards ??= []).push({
    type: CARD_TYPE,
    name: "House Power Flow",
    description: "Live solar, battery, grid, cars and home circuits.",
    preview: false,
  });
}
