# House Power Flow

A Home Assistant dashboard card with an illustrated house, live solar and power flows, and two vehicle bays. It shows the three largest active circuits at a glance. Select **Home** to see all configured circuits and their secondary readings.

## Install with HACS

1. In **HACS → ⋮ → Custom repositories**, add `https://github.com/philgituser/house-power-flow` with type **Dashboard**.
2. Find **House Power Flow** in HACS, select **Download**, and reload the dashboard.
3. Use **Edit dashboard → Add card → House Power Flow**. Select your sensors and trackers in the visual editor.

If you are switching from a manual installation, use `/hacsfiles/house-power-flow/house-power-flow.js` as the resource and remove the old `/local/house-power-flow/` resource entry if both are listed. Use the existing dashboard card with its saved configuration.

[HACS custom repositories](https://www.hacs.xyz/docs/faq/custom_repositories/)

## Manual installation

Copy the contents of `dist/` into Home Assistant's `/config/www/house-power-flow/` folder, keeping the JavaScript and WebP files together. Register `/local/house-power-flow/house-power-flow.js?v=14` under **Settings → Dashboards → Resources** as a **JavaScript module**, then reload the dashboard. [Home Assistant resource documentation](https://contributors.home-assistant.io/frontend/custom-ui/resources/)

## Wide driveway artwork

The driveway artwork and both car images ship with the card. In **Layout and icons → House artwork**, select **Wide driveway**. The red Model Y faces out in front and the white Model 3 faces into the carport. Cards narrower than 520 px progressively trim the right edge by default. Select **Fit the full image** to keep the entire driveway visible at narrow widths.

At 680 px and wider, the default **Augmented house** style places the readouts directly over the driveway and the active circuits beside the artwork. A single active circuit uses a compact side tile. The compact option reduces the scene height. Choose **Classic readouts** to return to the previous layout, or move the active circuits below the house using **Active circuit placement**. On narrower cards, the circuit strip automatically moves below the artwork.

The physical battery gauge fills according to state of charge. Its glow and power path are green when charging and coral when discharging. The grid power path connects to the pavers below the electrical box. The optional full-width charge bar can also follow the battery direction colour.

## Home supply mix

The Home reading includes a compact estimated supply bar in grid, solar and battery order. Segments show kW when there is room for the value. The estimate allocates available solar to the house first, then battery discharge and grid import. Any remaining supply is used to estimate the battery's charging source. The card ignores readings and allocated contributions below its idle threshold, along with differences between the metered source and load totals. If the home load is available and the sources cannot be estimated, the bar uses a solid neutral colour.

Both scenes have bundled day and night artwork. Under **Layout and icons → Artwork lighting**, **Automatic at sunset** follows Home Assistant's `sun.sun` entity and uses daytime artwork when that entity is unavailable. Choose **Always day** or **Always night** to set the scene manually. [Home Assistant Sun integration](https://www.home-assistant.io/integrations/sun/)

## Card editor

- **Garage cars** lets you choose a photo, name and location tracker for each bay, with optional sensors for cable connection, charge level and active charging. A car appears when its tracker reports Home. The cable follows the connection sensor, and the lightning bolt follows the active charging sensor. Choose a binary sensor that turns on, a status sensor that reports `charging`, or a per-car power sensor that reaches the idle threshold while charging. An available battery percentage appears with a small level bar.
- **Home circuits** lets you add or remove circuits and choose the power sensor, name, icon, colour and optional secondary reading. Set **Ignore below** for an individual circuit to override the card's idle threshold. A circuit below its threshold appears in the expanded idle list and stays out of the active strip. Leave the field blank to use the card's threshold.
- **Display and performance** lets you adjust the solar output for full sunlight, disable sunlight or glow, and choose how the paths move. The sunlight is faint below 1 kW and reaches full strength at 8 kW by default. Active power paths glow with either animated or static arrows. Choose **No animations · static arrows** or **Hide flow lines** to remove motion. Reduced-motion preferences also apply. Idle solar and grid wattage is hidden by default while daily totals remain visible. The threshold starts at 100 W, and a reading of exactly 100 W counts as active. The optional idle circuit heading starts hidden.
- **Layout and icons** lets you choose augmented or classic readouts, adjust the soft shading behind the augmented numbers, position the circuits, select the main icons, and hide main and circuit icons separately. Classic and narrow readouts use the chosen main readout layout. For battery charge, choose a percentage with a level bar, percentage only, a compact battery gauge, or **Full-width top bar**. The physical driveway battery gauge and the home supply bar each have a display toggle. The active circuit strip has an inset outline by default, with a borderless option.
- **Power sensors** and **Daily energy** configure the main readouts. Leave **Home power** blank to calculate it from live solar, grid import less export, and battery power before applying the display threshold. The default treats positive battery power as discharge. The grid energy field is the daily import total.

The card reads state already present in the dashboard and batches visible updates into a single paint frame. Offscreen cards pause updates and flow animations, then show the latest readings when they come into view. Tapping an individual circuit opens its entity details.

For a slower tablet, start with **No animations · static arrows** and turn off **Glow on active power paths**. If scrolling still feels slow, try turning off **Show sunlight** on the tablet's dashboard.
