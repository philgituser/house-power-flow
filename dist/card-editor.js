import { ARTWORK_LIGHTING, CARD_TYPE, CHARGE_STYLES, DEFAULT_ICONS, READOUT_LAYOUTS, READOUT_STYLES, VEHICLE_PHOTOS, configWithDefaults, defaultVehiclePhoto } from "./flow-model.js?v=13";

const textField = (name, label, helper) => ({ name, label, helper, selector: { text: {} } });
const entityField = (name, label, domains = ["sensor"], helper) => ({
  name, label, helper, selector: { entity: { filter: [{ domain: domains }] } },
});
const iconField = (name, label, defaultValue) => ({ name, label, defaultValue, selector: { icon: {} } });
const toggleField = (name, label, helper) => ({ name, label, helper, selector: { boolean: {} } });
const selectField = (name, label, options) => ({
  name, label, selector: { select: { mode: "dropdown", options: options.map(([value, label]) => ({ value, label })) } },
});

const inputGroups = [
  ["Power sensors", [
    entityField("solar", "Solar power"),
    entityField("grid_import", "Grid import power"),
    entityField("grid_export", "Grid export power"),
    entityField("battery", "Battery power"),
    entityField("battery_soc", "Battery state of charge"),
    entityField("home", "Home power (optional)", ["sensor"], "Leave blank to calculate from solar, net grid and battery power."),
    toggleField("battery_positive_discharges", "Positive battery power means discharging", "Disable this if your battery reports positive power while charging."),
  ]],
  ["Daily energy", [
    entityField("solar_today", "Solar energy today"),
    entityField("grid_today", "Grid import energy today"),
    entityField("home_today", "Home energy today"),
  ]],
  ["Layout and icons", [
    { ...selectField("readout_layout", "Main readout layout", Object.entries(READOUT_LAYOUTS).map(([key, layout]) => [key, layout.label])), helper: "Applies to classic readouts and narrow cards." },
    selectField("house_artwork", "House artwork", [["garage", "Original garage"], ["driveway", "Wide driveway"]]),
    selectField("readout_style", "Wide driveway readout style", Object.entries(READOUT_STYLES)),
    selectField("artwork_lighting", "Artwork lighting", Object.entries(ARTWORK_LIGHTING)),
    {
      ...selectField("narrow_artwork", "Wide driveway on narrow screens", [["crop", "Trim the right edge"], ["fit", "Fit the full image"]]),
      helper: "Trimming keeps the driveway and equipment larger on narrow cards.",
    },
    toggleField("compact_wide", "Compact full-width layout", "On wide cards, reduce the height of the driveway artwork."),
    { ...selectField("circuit_placement", "Active circuit placement", [["side", "Right of the house on wide cards"], ["below", "Below the house"]]), helper: "Side placement is available with the augmented wide driveway layout." },
    selectField("charge_style", "Battery charge display", Object.entries(CHARGE_STYLES)),
    toggleField("show_physical_battery", "Show charge on the driveway battery", "Colour the physical battery to show its charge level."),
    toggleField("battery_bar_direction_color", "Colour the top battery bar by direction", "Use coral while discharging and green while charging."),
    toggleField("show_home_supply", "Show home supply mix", "Displays the available grid, solar and battery contributions, including uncertain allocations."),
    {
      name: "reading_shade",
      label: "Augmented reading shade",
      helper: "A soft dark shade behind the overlaid readings improves contrast.",
      selector: { number: { min: 0, max: 80, step: 1, unit_of_measurement: "%", mode: "slider" } },
    },
    selectField("circuit_strip_style", "Circuit strip style", [["inset", "Inset outline"], ["plain", "Borderless"]]),
    toggleField("show_readout_icons", "Show main readout icons"),
    toggleField("show_circuit_icons", "Show circuit icons"),
    iconField("solar_icon", "Solar icon", DEFAULT_ICONS.solar),
    iconField("grid_icon", "Grid icon", DEFAULT_ICONS.grid),
    iconField("battery_icon", "Battery icon", DEFAULT_ICONS.battery),
    iconField("home_icon", "Home icon", DEFAULT_ICONS.home),
  ]],
  ["Display and performance", [
    toggleField("show_sunlight", "Show sunlight", "Light intensity follows the live solar power reading."),
    {
      name: "solar_peak_kw",
      label: "Full sunlight at",
      helper: "Below 1 kW the sunlight stays faint.",
      selector: { number: { min: 1, step: 0.1, unit_of_measurement: "kW", mode: "box" } },
    },
    toggleField("show_flow_glow", "Glow on active power paths"),
    toggleField("hide_idle_sources", "Hide idle solar and grid wattage", "Keep the daily energy reading visible when live power is below the idle threshold."),
    {
      name: "idle_watts",
      label: "Idle below",
      helper: "Power below this value counts as idle. Individual circuits can override this threshold.",
      selector: { number: { min: 0, step: 1, unit_of_measurement: "W", mode: "box" } },
    },
    toggleField("show_idle_header", "Show idle circuits header", "Adds a heading above idle circuits in the expanded Home list."),
    selectField("motion", "Power flow display", [
      ["animated", "Animated flow lines"],
      ["static", "No animations · static arrows"],
      ["hidden", "Hide flow lines"],
    ]),
  ]],
];
const carFields = [
  textField("name", "Car name"),
  entityField("tracker", "Location tracker", ["device_tracker", "person"], "The car appears when its location is Home."),
  entityField("cable", "Charge cable connected (optional)", ["binary_sensor"], "The cable appears when this sensor is on and the car is at Home."),
  entityField("charging", "Active charging (optional)", ["binary_sensor", "sensor"], "Choose a charging status or per-car charge power sensor for the lightning icon."),
  entityField("soc", "Vehicle battery charge (optional)", ["sensor"], "Choose a percentage sensor to show the car's charge above its bay."),
  selectField("photo", "Vehicle photo", Object.entries(VEHICLE_PHOTOS)),
];
const circuitFields = [
  textField("name", "Circuit name"),
  entityField("entity", "Circuit power"),
  {
    name: "idle_watts",
    label: "Ignore below (optional)",
    helper: "Treat this circuit as idle below this wattage. Leave blank to use the card's idle threshold.",
    selector: { number: { min: 0, step: 1, unit_of_measurement: "W", mode: "box" } },
  },
  iconField("icon", "Circuit icon", DEFAULT_ICONS.circuit),
  entityField("secondary", "Secondary reading (optional)"),
  selectField("secondary_kind", "Secondary display", [
    ["native", "Use sensor unit"],
    ["energy", "Energy · display in kWh"],
    ["percent", "State of charge · display in %"],
  ]),
];
const circuitDefaults = { color: "#a1c9f2", secondary_kind: "native" };
const defaultsFor = (key, index) => {
  return key === "cars" ? { photo: defaultVehiclePhoto(index) } : circuitDefaults;
};

const editorStyles = `
  :host { display: block; }
  details { border: 1px solid var(--divider-color, #566174); border-radius: 10px; margin-block: 8px; }
  summary { cursor: pointer; padding: 13px; font-weight: 600; }
  .body { padding: 0 12px 12px; }
  ha-form { display: block; }
  .entries > details { margin-block: 6px; }
  .entries > details:first-child { margin-top: 0; }
  .color { display: flex; align-items: center; gap: 10px; margin: 9px 0; }
  input[type="color"] { min-width: 44px; min-height: 32px; cursor: pointer; }
  button {
    cursor: pointer; border: 1px solid var(--divider-color, #566174); color: var(--primary-text-color);
    background: transparent; border-radius: 8px; min-height: 36px; padding: 6px 12px; font: inherit;
  }
  .remove { color: var(--error-color, #b84040); }
  .hint { color: var(--secondary-text-color, #667); font-size: .9em; margin: 0 0 8px; }
`;

function section(title, open = false) {
  const details = document.createElement("details");
  details.open = open;
  const summary = document.createElement("summary");
  summary.textContent = title;
  const body = document.createElement("div");
  body.className = "body";
  details.append(summary, body);
  return { details, summary, body };
}

function button(label, onClick) {
  const element = document.createElement("button");
  element.type = "button";
  element.textContent = label;
  element.addEventListener("click", onClick);
  return element;
}

function fieldsFrom(source, fields) {
  return Object.fromEntries(fields.map(({ name, defaultValue }) => [name, source[name] ?? defaultValue]));
}

function applyFields(source, previous, changed, fields) {
  const result = { ...source };
  for (const { name } of fields) {
    const value = changed[name];
    if (value === previous[name]) continue;
    if (value === undefined || value === null || value === "") delete result[name];
    else result[name] = value;
  }
  return result;
}

async function prepareHomeAssistantForms() {
  if (customElements.get("ha-form")) return;
  const helpers = await window.loadCardHelpers?.();
  for (const type of ["button", "entities"]) {
    const key = `hui-${type}-card`;
    if (!customElements.get(key)) helpers?.createCardElement?.({ type, entity: "sun.sun", entities: ["sun.sun"] });
    await customElements.get(key)?.getConfigElement?.();
  }
}

class HousePowerFlowEditor extends HTMLElement {
  #config;
  #hass;
  #forms = new Set();
  #collections = {};
  #main = [];

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = editorStyles;
    this.shadowRoot.append(style);
    inputGroups.slice(0, 3).forEach(([title, fields]) => this.#addSection(title, fields));
    this.#addCollection("cars", "Garage cars", "Add car");
    this.#addCollection("circuits", "Home circuits", "Add circuit");
    this.#addSection(...inputGroups[3]);
  }

  connectedCallback() {
    prepareHomeAssistantForms().catch((error) => {
      console.error("House Power Flow could not load the Home Assistant form controls", error);
    });
  }

  setConfig(config) {
    this.#config = configWithDefaults(config);
    this.#sync();
  }

  set hass(hass) {
    this.#hass = hass;
    for (const form of this.#forms) form.hass = hass;
  }

  #makeForm(fields, getSource, onChange, defaults = {}) {
    const form = document.createElement("ha-form");
    form.hass = this.#hass;
    const definitions = new Map(fields.map((field) => [field.name, field]));
    form.schema = fields.map(({ name, selector }) => ({ name, selector }));
    form.computeLabel = ({ name }) => definitions.get(name)?.label;
    form.computeHelper = ({ name }) => definitions.get(name)?.helper;
    form.addEventListener("value-changed", (event) => {
      event.stopPropagation();
      const source = getSource();
      const previous = fieldsFrom({ ...defaults, ...source }, fields);
      const changed = event.detail.value;
      if (!changed || fields.every(({ name }) => changed[name] === previous[name])) return;
      onChange(applyFields(source, previous, changed, fields));
    });
    this.#forms.add(form);
    return { form, fields };
  }

  #addSection(title, fields) {
    const group = section(title);
    const fieldGroup = this.#makeForm(fields, () => this.#config, (updated) => this.#commit(updated));
    this.#main.push(fieldGroup);
    group.body.append(fieldGroup.form);
    this.shadowRoot.append(group.details);
  }

  #addCollection(key, title, label) {
    const group = section(title, key === "cars");
    const entries = document.createElement("div");
    entries.className = "entries";
    const add = button(label, () => {
      const list = this.#config[key];
      if (key === "cars" && list.length >= 2) return;
      this.#commit({ ...this.#config, [key]: [...list, { ...defaultsFor(key, list.length) }] });
      this.#collections[key].rows.at(-1).details.open = true;
    });
    if (key === "cars") {
      const hint = document.createElement("p");
      hint.className = "hint";
      hint.textContent = "Choose a photo and tracker for each car. You can also show charge level, cable connection and active charging.";
      group.body.append(hint);
    }
    group.body.append(entries, add);
    this.#collections[key] = { group, entries, add, rows: [], title };
    this.shadowRoot.append(group.details);
  }

  #row(key, index) {
    const isCar = key === "cars";
    const group = section("", isCar && index === 0);
    const source = () => this.#config[key][index];
    const patch = (updated) => {
      const list = this.#config[key].slice();
      list[index] = updated;
      this.#commit({ ...this.#config, [key]: list });
    };
    const fieldGroup = this.#makeForm(isCar ? carFields : circuitFields, source, patch, defaultsFor(key, index));
    group.body.append(fieldGroup.form);
    let color;
    if (!isCar) {
      const colorLabel = document.createElement("label");
      colorLabel.className = "color";
      colorLabel.textContent = "Circuit colour";
      color = document.createElement("input");
      color.type = "color";
      color.addEventListener("change", () => patch({ ...source(), color: color.value }));
      colorLabel.append(color);
      group.body.append(colorLabel);
    }
    const remove = button(isCar ? "Remove car" : "Remove circuit", () => {
      this.#commit({ ...this.#config, [key]: this.#config[key].filter((_, position) => position !== index) });
    });
    remove.className = "remove";
    group.body.append(remove);
    return { ...group, ...fieldGroup, color };
  }

  #sync() {
    for (const { form, fields } of this.#main) this.#setData(form, fieldsFrom(this.#config, fields));
    for (const key of ["cars", "circuits"]) {
      const { group, entries, add, rows, title } = this.#collections[key];
      const list = this.#config[key];
      while (rows.length > list.length) {
        const row = rows.pop();
        this.#forms.delete(row.form);
        row.details.remove();
      }
      list.forEach((item, index) => {
        if (!rows[index]) {
          rows[index] = this.#row(key, index);
          entries.append(rows[index].details);
        }
        const { summary, form, fields, color } = rows[index];
        const name = item.name || item.entity || item.tracker;
        summary.textContent = key === "cars"
          ? `Bay ${index + 1}${name ? ` · ${name}` : ""}`
          : name || "New circuit";
        const defaults = defaultsFor(key, index);
        this.#setData(form, fieldsFrom({ ...defaults, ...item }, fields));
        if (color) {
          const nextColor = /^#[a-f\d]{6}$/i.test(item.color) ? item.color : defaults.color;
          if (color.value !== nextColor) color.value = nextColor;
        }
      });
      group.summary.textContent = `${title} (${list.length}${key === "cars" ? "/2" : ""})`;
      add.hidden = key === "cars" && list.length >= 2;
    }
  }

  #setData(form, data) {
    if (!form.data || Object.keys(data).some((name) => form.data[name] !== data[name])) form.data = data;
  }

  #commit(config) {
    this.setConfig(config);
    this.dispatchEvent(new CustomEvent("config-changed", {
      detail: { config: { ...this.#config, type: `custom:${CARD_TYPE}` } },
      bubbles: true,
      composed: true,
    }));
  }
}

if (!customElements.get("house-power-flow-editor")) {
  customElements.define("house-power-flow-editor", HousePowerFlowEditor);
}
