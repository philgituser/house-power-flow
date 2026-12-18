export const cardStyles = String.raw`
  :host {
    display: block;
    color: #f2f5fa;
    font-family: var(--paper-font-body1_-_font-family, system-ui, sans-serif);
    --solar: #f9cc68;
    --grid: #f0f4fa;
    --battery: #8de4a0;
    --battery-discharge: #ff9a8d;
    --battery-flow: var(--battery);
    --home: #81d9ed;
    --muted: #a5b3ca;
    --panel: #101a2c;
    --edge: #29374d;
  }
  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  ha-card {
    display: block;
    overflow: hidden;
    isolation: isolate;
    color: inherit;
    background: #070f20;
    border: 1px solid var(--edge);
    border-radius: var(--ha-card-border-radius, 16px);
    container-type: inline-size;
    container-name: power-card;
  }
  ha-card[data-battery-mode="discharging"] { --battery-flow: var(--battery-discharge); }
  .battery-banner {
    position: relative;
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
    overflow: hidden;
    margin: 8px 13px 0;
    padding: 3px 12px 4px;
    border: 1px solid #365149;
    border-radius: 10px;
    background: linear-gradient(to right, #214238 var(--charge-fill), #121e30 var(--charge-fill));
  }
  .battery-banner::after {
    content: "";
    position: absolute;
    inset: auto 0 0;
    height: 3px;
    background: linear-gradient(to right, var(--battery) var(--charge-fill), #304157 var(--charge-fill));
  }
  [data-battery-bar-direction-color="true"][data-battery-mode="discharging"] .battery-banner {
    background: linear-gradient(to right, #513138 var(--charge-fill), #121e30 var(--charge-fill));
    border-color: #78494c;
  }
  [data-battery-bar-direction-color="true"][data-battery-mode="discharging"] .battery-banner::after {
    background: linear-gradient(to right, var(--battery-discharge) var(--charge-fill), #304157 var(--charge-fill));
  }
  .battery-banner-label {
    color: #e0f3e8;
    font-size: clamp(.78rem, 3cqi, .91rem);
    font-weight: 650;
  }
  .battery-banner-percent {
    color: #f7f8fc;
    font-size: clamp(1.4rem, 5cqi, 1.85rem);
    font-weight: 750;
    font-variant-numeric: tabular-nums;
    letter-spacing: -.025em;
    line-height: 1;
    white-space: nowrap;
  }
  button {
    color: inherit;
    font: inherit;
    text-align: inherit;
    border: 0;
    padding: 0;
    background: none;
  }
  button:not(:disabled) { cursor: pointer; }
  button:focus-visible { outline: 2px solid var(--home); outline-offset: 2px; }
  .readouts {
    position: relative;
    z-index: 1;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 14px;
    padding-inline: 13px;
    pointer-events: none;
  }
  .readouts.top { padding-top: 13px; margin-bottom: max(-13cqi, -70px); }
  .readouts.bottom { margin-top: max(-12cqi, -66px); }
  ha-card[data-artwork="driveway"] .readouts.top { margin-bottom: max(-6cqi, -45px); }
  ha-card[data-artwork="driveway"] .readouts.bottom { margin-top: max(-4cqi, -38px); }
  .readout {
    position: relative;
    display: grid;
    align-content: start;
    justify-self: start;
    max-width: 100%;
    min-width: 0;
    min-height: 54px;
    gap: 2px;
    border-radius: 5px;
    padding: 1px 2px 1px 11px;
    pointer-events: auto;
    --accent: var(--grid);
  }
  .readout::before {
    content: "";
    position: absolute;
    inset: 1px auto 2px 0;
    width: 3px;
    border-radius: 2px;
    background: var(--accent);
  }
  .readout:nth-child(2) {
    justify-self: end;
    min-width: min(25cqi, 100%);
    padding: 1px 11px 1px 2px;
  }
  .readout:nth-child(2)::before { right: 0; left: auto; }
  .readout:not(:disabled):hover { background: #17263e8c; }
  [data-reading="solar"] { --accent: var(--solar); }
  [data-reading="battery"] { --accent: var(--battery-flow); }
  [data-reading="home"] { --accent: var(--home); }
  .readout-name, .subline {
    display: flex;
    align-items: center;
    min-width: 0;
    column-gap: 5px;
    line-height: 1.25;
  }
  .readout-name { font-size: clamp(.77rem, 3.25cqi, 1.03rem); font-weight: 650; }
  .readout-icon { color: var(--accent); --mdc-icon-size: 16px; flex: none; }
  .expand {
    width: 6px;
    height: 6px;
    flex: none;
    margin: -3px 1px 0 2px;
    border-right: 1px solid var(--muted);
    border-bottom: 1px solid var(--muted);
    transform: rotate(45deg);
  }
  [aria-expanded="true"] .expand { transform: rotate(225deg); margin-top: 3px; }
  .readout-value {
    display: flex;
    align-items: baseline;
    gap: .17em;
    color: #f7f8fc;
    font-size: clamp(1.31rem, 6.45cqi, 2.15rem);
    font-weight: 750;
    letter-spacing: -.032em;
    line-height: 1.05;
    white-space: nowrap;
  }
  .readout-value, .subline, .charge-panel { font-variant-numeric: tabular-nums; }
  .subline { flex-wrap: wrap; column-gap: 4px; color: var(--muted); font-size: clamp(.66rem, 2.7cqi, .79rem); }
  .subline .mode, .charge-panel .mode { color: var(--accent); }
  .charge-panel {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    column-gap: 7px;
    row-gap: 3px;
    margin-top: 1px;
  }
  .charge-percent {
    color: #f7f8fc;
    font-size: clamp(.97rem, 3.8cqi, 1.32rem);
    font-weight: 720;
    line-height: 1;
  }
  .charge-panel .mode { font-size: clamp(.66rem, 2.7cqi, .79rem); line-height: 1; }
  .battery-source { flex-basis: 100%; color: var(--muted); font-size: clamp(.66rem, 1.3cqi, .8rem); }
  .charge-panel[data-style="number"] .charge-percent { font-size: clamp(1.12rem, 4.5cqi, 1.5rem); }
  .charge-panel[data-style="number"] .charge-gauge { display: none; }
  .charge-panel[data-style="bar"] .charge-gauge {
    order: 1;
    flex-basis: 100%;
    height: 4px;
    border-radius: 3px;
    background: linear-gradient(to right, var(--accent) var(--charge-fill), #29394d var(--charge-fill));
  }
  .charge-panel[data-style="battery"] .charge-gauge {
    position: relative;
    order: -1;
    align-self: center;
    width: 24px;
    height: 12px;
    margin-right: 2px;
    border: 1px solid var(--accent);
    border-radius: 3px;
  }
  .charge-panel[data-style="battery"] .charge-gauge::before {
    content: "";
    position: absolute;
    inset: 2px;
    background: linear-gradient(to right, var(--accent) var(--charge-fill), transparent var(--charge-fill));
  }
  .charge-panel[data-style="battery"] .charge-gauge::after {
    content: "";
    position: absolute;
    right: -3px;
    top: 3px;
    width: 2px;
    height: 4px;
    border-radius: 0 1px 1px 0;
    background: var(--accent);
  }
  [data-show-readout-icons="false"] .readout-icon,
  [data-show-circuit-icons="false"] .circuit ha-icon { display: none; }
  .scene { position: relative; overflow: hidden; isolation: isolate; }
  .artboard { position: relative; width: 100%; aspect-ratio: 3 / 2; }
  .scene[data-artwork="driveway"] .artboard { aspect-ratio: 2 / 1; }
  @container power-card (max-width: 520px) {
    .scene[data-artwork="driveway"][data-narrow-artwork="crop"] .artboard { width: min(120%, 520px); }
  }
  @container power-card (min-width: 680px) {
    ha-card[data-artwork="driveway"][data-compact-wide="true"][data-readout-style="classic"] .overview {
      --driveway-width: min(68cqi, 82vh, 840px, calc(100cqi - 290px));
      display: grid;
      grid-template-columns: minmax(0, 1fr) var(--driveway-width) minmax(0, 1fr);
      grid-template-rows: repeat(2, auto);
      align-items: center;
      gap: 8px 14px;
      padding: 10px 13px 0;
    }
    ha-card[data-artwork="driveway"][data-compact-wide="true"][data-readout-style="classic"] .readouts { display: contents; }
    ha-card[data-artwork="driveway"][data-compact-wide="true"][data-readout-style="classic"] .readout {
      justify-self: stretch;
      min-width: 0;
      padding-block: 3px;
    }
    ha-card[data-artwork="driveway"][data-compact-wide="true"][data-readout-style="classic"] .top .readout { grid-row: 1; }
    ha-card[data-artwork="driveway"][data-compact-wide="true"][data-readout-style="classic"] .bottom .readout { grid-row: 2; }
    ha-card[data-artwork="driveway"][data-compact-wide="true"][data-readout-style="classic"] .readout:first-child { grid-column: 1; }
    ha-card[data-artwork="driveway"][data-compact-wide="true"][data-readout-style="classic"] .readout:last-child { grid-column: 3; }
    ha-card[data-artwork="driveway"][data-compact-wide="true"][data-readout-style="classic"] .scene {
      grid-area: 1 / 2 / 3 / 3;
      width: 100%;
      aspect-ratio: 5 / 2;
      border-radius: 10px;
    }
    ha-card[data-artwork="driveway"][data-compact-wide="true"][data-readout-style="classic"] .artboard {
      position: absolute;
      inset: 0 auto auto 0;
      transform: translateY(-10.5%);
    }
  }
  .house-art, .overlay {
    display: block;
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
  .house-art {
    object-fit: cover;
    mask-image: linear-gradient(transparent, #000 12% 81%, transparent 100%);
  }
  [data-artwork="driveway"] .house-art {
    mask-image: linear-gradient(transparent, #0003 10%, #000 26% 83%, transparent 100%);
  }
  .scene[data-lighting="dim"] .house-art { filter: brightness(.48) saturate(.74); }
  .scene:is([data-lighting="night"], [data-lighting="dim"]) .car-photo { filter: brightness(.74) saturate(.87); }
  .sunlight {
    position: absolute;
    inset: 0;
    opacity: var(--sun-strength, 0);
    pointer-events: none;
  }
  .sun-rays {
    position: absolute;
    left: 15%;
    top: 3%;
    width: 54%;
    height: auto;
    opacity: .82;
    mask-image: linear-gradient(#000 45%, #0008 78%, transparent);
  }
  .lit-panels {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse 24% 15% at 33% 28%, #ffebbc9e, #ffdc9930 52%, transparent);
    clip-path: polygon(16% 36.5%, 23.6% 25.3%, 47.6% 23.5%, 43.8% 35.3%);
    mix-blend-mode: screen;
  }
  [data-artwork="driveway"] .sun-rays { left: 48%; top: 0; width: 41%; }
  [data-artwork="driveway"] .lit-panels {
    background: radial-gradient(ellipse 24% 17% at 76% 31%, #ffebbc9e, #ffdc9930 52%, transparent);
    clip-path: polygon(61% 25.8%, 87.5% 30.4%, 94.5% 37.5%, 71.5% 35.4%);
  }
  .wall-charger {
    position: absolute;
    top: 50.3%;
    left: 71.55%;
    width: 4.1%;
    height: auto;
    transform: translateX(-50%);
    filter: drop-shadow(1px 2px 2px #21190f);
    pointer-events: none;
  }
  [data-artwork="driveway"] .wall-charger { top: 51.7%; left: 21%; width: 2.3%; }
  .overlay { pointer-events: none; }
  .route {
    color: #7e8da4;
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
    opacity: .45;
  }
  .route[data-direction] { opacity: 1; }
  .route[data-direction][data-route="solar"] { color: var(--solar); }
  .route[data-direction][data-route="grid"] { color: var(--grid); }
  .route[data-direction][data-route="battery"] { color: var(--battery-flow); }
  .route .halo { display: none; }
  .scene[data-glow="true"] .route[data-direction] .halo {
    display: inline;
    stroke: currentColor;
    stroke-width: 12;
    opacity: .58;
    filter: blur(2.4px);
  }
  .route .base { stroke: currentColor; stroke-width: 1.8; }
  .route[data-direction] .base { stroke-width: 3.25; }
  .route .pulse {
    display: none;
    stroke: #fff;
    stroke-width: 3.25;
    stroke-dasharray: 3.5 21.5;
  }
  .scene[data-motion="animated"] .route[data-direction] .pulse {
    display: inline;
    animation: house-flow 2.4s linear infinite;
    animation-play-state: paused;
  }
  .scene[data-motion="animated"] .route[data-direction="reverse"] .pulse { animation-direction: reverse; }
  :host([in-view]) .scene[data-motion="animated"] .route[data-direction] .pulse { animation-play-state: running; }
  @keyframes house-flow { to { stroke-dashoffset: -25; } }
  @media (prefers-reduced-motion: reduce) {
    .scene[data-motion="animated"] .route[data-direction] .pulse { display: none; animation: none; }
  }
  .scene[data-motion="hidden"] .routes { display: none; }
  .cable, .cable-outline { fill: none; stroke-linecap: round; }
  .cable-outline { stroke: #122f28; stroke-width: 6; opacity: .85; }
  .cable { stroke: #a2f3cc; stroke-width: 3.2; }
  .socket { fill: #a2f3cc; stroke: #122f28; stroke-width: 2; }
  .vehicle {
    position: absolute;
    top: 68.5%;
    transform: translate(-50%, -100%);
    width: 14.6%;
    min-width: 0;
    display: grid;
    border-radius: 6px;
  }
  .vehicle[data-bay="0"] { left: 62.5%; }
  .vehicle[data-bay="1"] { left: 80.5%; }
  [data-artwork="driveway"] .vehicle[data-bay="0"] { left: 15.5%; top: 89%; width: 22.5%; z-index: 3; }
  [data-artwork="driveway"] .vehicle[data-bay="1"] { left: 30.5%; top: 67%; width: 16.5%; z-index: 2; }
  [data-artwork="driveway"] .garage-cables { z-index: 1; }
  [data-artwork="driveway"] .garage-connectors { z-index: 4; }
  [data-artwork="driveway"] .cable { stroke: #88cbb0; stroke-width: 2.6; }
  .vehicle::before {
    content: "";
    position: absolute;
    inset: auto 10% -2% 10%;
    height: 14%;
    border-radius: 50%;
    background: #1a120d;
    opacity: .65;
    filter: blur(2px);
  }
  .vehicle .car-photo {
    display: block;
    position: relative;
    width: 100%;
    height: auto;
    pointer-events: none;
  }
  .car-charge {
    position: absolute;
    bottom: calc(100% + 3px);
    left: 50%;
    transform: translateX(-50%);
    min-width: 30px;
    padding: 2px 4px 3px;
    border: 1px solid #a5b3ca73;
    border-radius: 5px;
    background: #091224f5;
    color: #f7f8fc;
    font-size: clamp(.65rem, 2.6cqi, .8rem);
    font-weight: 720;
    font-variant-numeric: tabular-nums;
    line-height: 1;
    text-align: center;
    white-space: nowrap;
  }
  .car-charge-readout { display: flex; align-items: center; justify-content: center; gap: 3px; }
  .car-charging-icon { color: var(--solar); --mdc-icon-size: 12px; }
  .car-charge[data-level]::after {
    content: "";
    display: block;
    height: 2px;
    margin-top: 2px;
    border-radius: 1px;
    background: linear-gradient(to right, var(--battery) var(--car-soc), #354258 var(--car-soc));
  }
  .load-strip {
    margin: 8px 12px 12px;
    display: flex;
  }
  [data-circuit-strip-style="inset"] .load-strip {
    border: 1px solid var(--edge);
    border-radius: 11px;
    background: var(--panel);
  }
  .load-strip .circuit {
    flex: 1;
    align-items: start;
    padding: 8px 6px;
    gap: 4px;
  }
  .load-strip .circuit-info { display: contents; }
  .load-strip .name { grid-column: 2; font-size: .69rem; }
  .load-strip .circuit-watts { grid-column: 2; text-align: left; font-size: .89rem; }
  .load-strip ha-icon { grid-row: span 2; --mdc-icon-size: 16px; }
  [data-circuit-strip-style="inset"] .load-strip .circuit {
    position: relative;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    column-gap: 7px;
    row-gap: 3px;
    min-height: 48px;
    padding: 7px clamp(6px, 2.1cqi, 11px);
    border-radius: 9px;
  }
  [data-circuit-strip-style="inset"] .load-strip .circuit + .circuit::before {
    content: "";
    position: absolute;
    inset: 9px auto 9px 0;
    width: 1px;
    background: var(--edge);
    pointer-events: none;
  }
  [data-show-circuit-icons="false"] .load-strip .circuit { grid-template-columns: minmax(0, 1fr); padding-inline: 9px; }
  [data-show-circuit-icons="false"] .load-strip .name,
  [data-show-circuit-icons="false"] .load-strip .circuit-watts { grid-column: 1; }
  @container power-card (min-width: 680px) {
    ha-card[data-artwork="driveway"][data-compact-wide="true"] .load-strip { margin-block: 6px 8px; }
    ha-card[data-artwork="driveway"][data-compact-wide="true"] .load-strip .circuit {
      grid-template-columns: auto minmax(0, max-content) max-content;
      align-items: center;
      justify-content: start;
      gap: 6px;
      min-height: 34px;
      padding-block: 5px;
    }
    ha-card[data-artwork="driveway"][data-compact-wide="true"][data-show-circuit-icons="false"] .load-strip .circuit {
      grid-template-columns: minmax(0, max-content) max-content;
    }
    ha-card[data-artwork="driveway"][data-compact-wide="true"] .load-strip ha-icon { grid-row: auto; }
    ha-card[data-artwork="driveway"][data-compact-wide="true"] .load-strip :is(.name, .circuit-watts) { grid-column: auto; }
  }
  .circuit-pane {
    margin: 10px 12px 12px;
    padding: 9px 9px 3px;
    border: 1px solid var(--edge);
    border-radius: 11px;
    background: var(--panel);
  }
  .circuit-pane h2, .circuit-pane h3 {
    margin: 0 0 4px;
    padding: 3px 5px;
    font-size: .83rem;
    font-weight: 650;
  }
  .circuit-pane h3 { margin-top: 5px; color: var(--muted); font-size: .73rem; }
  .circuit-list > :not(:last-child) { border-bottom: 1px solid var(--edge); }
  .circuit {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: 7px;
    width: 100%;
    min-width: 0;
    align-items: center;
    padding: 7px 5px;
  }
  .circuit:hover { background: #18273e; }
  [data-show-circuit-icons="false"] .circuit-pane .circuit { grid-template-columns: minmax(0, 1fr) auto; }
  .circuit:focus-visible { outline-offset: -2px; }
  .circuit ha-icon { color: var(--circuit-color, #a1c9f2); --mdc-icon-size: 19px; }
  .circuit-info { display: grid; gap: 2px; }
  .circuit .name {
    font-size: .82rem;
    font-weight: 640;
    line-height: 1.2;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .circuit small { color: var(--muted); font-size: .73rem; line-height: 1.2; }
  .circuit-watts { font-size: .88rem; font-weight: 650; white-space: nowrap; font-variant-numeric: tabular-nums; }
  .circuit[data-state="idle"], .circuit[data-state="unavailable"] { color: var(--muted); --circuit-color: var(--muted) !important; }
  .empty { color: var(--muted); font-size: .8rem; margin: 8px 5px 10px; }
  .card-end { height: 12px; }

  .physical-battery {
    position: absolute;
    left: 76.55%;
    top: 50.5%;
    width: 3.9%;
    height: 19.2%;
    transform: skewY(-5deg);
    overflow: hidden;
    border: 1px solid color-mix(in srgb, var(--battery-flow) 80%, white);
    border-radius: 3px;
    background: color-mix(in srgb, var(--battery-flow) 13%, transparent);
  }
  .physical-battery > span {
    position: absolute;
    inset: auto 0 0;
    height: var(--charge-fill);
    background: linear-gradient(to bottom, color-mix(in srgb, var(--battery-flow) 56%, transparent), color-mix(in srgb, var(--battery-flow) 40%, transparent));
    border-top: 1px solid color-mix(in srgb, var(--battery-flow) 75%, white);
  }
  .home-supply { display: grid; gap: 3px; margin-top: 2px; min-width: 0; }
  .supply-heading { display: flex; justify-content: space-between; gap: 4px; color: var(--muted); font-size: clamp(.63rem, 1.5cqi, .78rem); font-weight: 650; }
  .supply-uncertainty { color: var(--solar); font-size: .92em; }
  .supply-bar { display: flex; gap: 2px; min-width: 0; min-height: 35px; height: clamp(35px, 4.8cqi, 44px); border-radius: 5px; overflow: hidden; }
  .supply-segment { flex-basis: 0; min-width: 0; display: grid; align-content: center; justify-items: center; gap: 2px; container-type: inline-size; container-name: supply-segment; color: #101a29; background: var(--source-color); font-variant-numeric: tabular-nums; }
  .supply-segment[data-source="grid"], .supply-legend-entry[data-source="grid"] { --source-color: var(--grid); }
  .supply-segment[data-source="solar"], .supply-legend-entry[data-source="solar"] { --source-color: var(--solar); }
  .supply-segment[data-source="battery"], .supply-legend-entry[data-source="battery"] { --source-color: var(--battery); }
  .supply-segment[data-source="unknown"], .supply-legend-entry[data-source="unknown"] { --source-color: repeating-linear-gradient(135deg, #b8c4d6 0 5px, #edf3fa 5px 10px); }
  [data-source="unknown"][data-mixed="true"] { --source-color: repeating-linear-gradient(135deg, #f9cc68 0 5px, #edf3fa 5px 10px); }
  .supply-segment-label { font-size: .69rem; font-weight: 650; line-height: 1; white-space: nowrap; }
  .supply-segment-value { font-size: .9rem; font-weight: 800; letter-spacing: -.03em; line-height: 1; white-space: nowrap; }
  .supply-legend { display: flex; flex-wrap: wrap; gap: 3px 7px; color: var(--muted); font-size: .67rem; }
  .supply-legend-entry:where(:not([hidden])) { display: none; align-items: center; gap: 3px; }
  .supply-legend-entry[data-small="true"] { display: flex; }
  .supply-dot { width: 7px; height: 7px; flex: none; border-radius: 2px; background: var(--source-color); }
  @container supply-segment (max-width: 48px) { .supply-segment-label { display: none; } .supply-segment-value { font-size: .75rem; } }
  @container supply-segment (max-width: 36px) { .supply-segment-value { display: none; } }
  @container power-card (max-width: 760px) {
    .supply-legend-entry[data-small-on-compact="true"] { display: flex; }
  }
  @container power-card (max-width: 680px) {
    .supply-legend-entry:where(:not([hidden])) { display: flex; }
  }

  @container power-card (min-width: 680px) {
    ha-card[data-artwork="driveway"][data-readout-style="augmented"] .main-layout { padding: 8px 9px 9px; }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"][data-circuit-placement="side"][data-active-circuits="true"] .main-layout {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(145px, 22%);
      gap: 8px;
      align-items: stretch;
    }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"] .overview {
      position: relative;
      min-width: 0;
      overflow: hidden;
      border-radius: 9px;
      container-type: inline-size;
    }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"] .scene { width: 100%; aspect-ratio: 2 / 1; }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"][data-compact-wide="true"] .scene { aspect-ratio: 5 / 2; }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"][data-compact-wide="true"] .artboard { position: absolute; inset: 0 auto auto 0; transform: translateY(-10.5%); }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"] .readouts { display: contents; }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"] .readout {
      position: absolute;
      isolation: isolate;
      z-index: 5;
      justify-self: stretch;
      min-width: 0;
      min-height: 0;
      max-width: none;
      gap: 3px;
      margin: 0;
      padding: 4px 5px;
    }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"] .readout::before {
      inset: -30px -38px;
      width: auto;
      z-index: -1;
      background: radial-gradient(ellipse 50% 50% at 50% 50%, rgb(4 11 22 / var(--reading-shade, .54)) 0%, rgb(4 11 22 / var(--reading-shade, .54)) 46%, rgb(4 11 22 / calc(var(--reading-shade, .54) * .5)) 73%, transparent 100%);
      pointer-events: none;
    }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"] .readout:not(:disabled):hover { background: transparent; }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"] [data-reading="grid"] { left: 2%; top: 4%; width: 24%; }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"] [data-reading="solar"] { left: 63%; top: 2%; width: 23%; }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"] [data-reading="home"] { left: 36%; bottom: 3.5%; width: 40%; grid-template-columns: auto minmax(0, 1fr); }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"] [data-reading="battery"] { left: 81%; top: 48%; width: 18%; }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"] .readout-name { color: var(--accent); font-size: clamp(.73rem, 1.85cqi, 1.05rem); font-weight: 700; }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"] .readout-value { color: var(--accent); font-size: clamp(1.55rem, 5.7cqi, 3.4rem); font-weight: 790; letter-spacing: -.05em; }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"] .readout-unit { font-size: .48em; font-weight: 700; letter-spacing: -.02em; }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"] :is(.subline, .charge-panel .mode, .battery-source) { color: #e1ebf6; font-size: clamp(.62rem, 1.4cqi, .83rem); line-height: 1.2; }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"] .charge-panel .mode { color: var(--accent); font-weight: 680; }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"] [data-reading="home"] .readout-name,
    ha-card[data-artwork="driveway"][data-readout-style="augmented"] [data-reading="home"] .home-supply { grid-column: 1 / -1; }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"] [data-reading="home"] .subline { grid-column: 2; align-self: end; justify-self: end; }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"] [data-reading="home"] .readout-value { grid-column: 1; }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"] .supply-heading { color: #e1ebf6; }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"][data-circuit-placement="side"] .load-strip {
      display: grid;
      grid-template-columns: 1fr;
      grid-auto-rows: 1fr;
      margin: 0;
      align-self: stretch;
    }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"][data-circuit-placement="side"] .load-strip .circuit {
      grid-template-columns: auto minmax(0, 1fr);
      align-content: center;
      align-items: center;
      gap: 6px 8px;
      min-height: 44px;
      padding: 9px 12px;
      border-radius: 0;
    }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"][data-circuit-placement="side"] .load-strip .circuit ha-icon { grid-row: auto; --mdc-icon-size: 19px; }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"][data-circuit-placement="side"] .load-strip :is(.name, .circuit-watts) { grid-column: 2; }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"][data-circuit-placement="side"] .load-strip .name { font-size: clamp(.78rem, 1.5cqi, 1rem); }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"][data-circuit-placement="side"] .load-strip .circuit-watts { font-size: clamp(1.3rem, 3.25cqi, 2.1rem); font-weight: 760; line-height: 1; }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"][data-circuit-placement="side"][data-circuit-strip-style="inset"] .load-strip .circuit + .circuit { border-top: 1px solid var(--edge); }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"][data-circuit-placement="side"] .load-strip .circuit + .circuit::before { display: none; }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"][data-circuit-placement="side"][data-show-circuit-icons="false"] .load-strip .circuit { grid-template-columns: minmax(0, 1fr); }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"][data-circuit-placement="side"][data-show-circuit-icons="false"] .load-strip :is(.name, .circuit-watts) { grid-column: 1; }
    ha-card[data-artwork="driveway"][data-readout-style="augmented"][data-circuit-placement="below"] .load-strip { margin: 7px 0 0; }
  }
`;
