# House Power Flow

A Home Assistant dashboard card with an illustrated house, live solar and power flows, and two vehicle bays. It shows the three largest active circuits at a glance. Select **Home** to see all configured circuits and their secondary readings.

## Install with HACS

1. In **HACS → ⋮ → Custom repositories**, add `https://github.com/philgituser/house-power-flow` with type **Dashboard**.
2. Find **House Power Flow** in HACS, select **Download**, and reload the dashboard.
3. Use **Edit dashboard → Add card → House Power Flow**. Select your sensors and trackers in the visual editor.

If you are switching from a manual installation, use `/hacsfiles/house-power-flow/house-power-flow.js` as the resource and remove the old `/local/house-power-flow/` resource entry if both are listed. Use the existing dashboard card with its saved configuration.

[HACS custom repositories](https://www.hacs.xyz/docs/faq/custom_repositories/)

## Manual installation

Copy the contents of `dist/` into Home Assistant's `/config/www/house-power-flow/` folder, keeping the JavaScript and WebP files together. Register `/local/house-power-flow/house-power-flow.js?v=9` under **Settings → Dashboards → Resources** as a **JavaScript module**, then reload the dashboard. [Home Assistant resource documentation](https://contributors.home-assistant.io/frontend/custom-ui/resources/)

## Wide driveway artwork

Copy your local artwork pack into `/config/www/house-power-flow-driveway/`. Keep `house.webp`, `red-model-y.webp`, and `white-model-3.webp` in that folder. In **Layout and icons → House artwork**, select **Wide driveway**. Bay 1 is in front and Bay 2 is under the carport. Cards narrower than 520 px progressively trim the right edge by default. Select **Fit the full image** to keep the entire driveway visible at narrow widths. The original garage appears if the local house image cannot be loaded.

At 680 px and wider, **Compact full-width layout** places the readouts beside the driveway and limits the scene height based on the viewport. Turn it off under **Layout and icons** to use the taller full-bleed artwork.

## Card editor

- **Garage cars** lets you choose a photo, name and location tracker for each bay, with optional sensors for cable connection, charge level and active charging. A car appears when its tracker reports Home. The cable follows the connection sensor, and the lightning bolt follows the active charging sensor. Choose a binary sensor that turns on, a status sensor that reports `charging`, or a per-car power sensor that reaches the idle threshold while charging. An available battery percentage appears with a small level bar.
- **Home circuits** lets you add or remove circuits and choose the power sensor, name, icon, colour and optional secondary reading. The preset rows include Cars and Hot water energy in kWh and UPS charge in percent.
- **Display and performance** lets you adjust the solar output for full sunlight, disable sunlight or glow, and choose how the paths move. The sunlight is faint below 1 kW and reaches full strength at 8 kW by default. Active power paths glow with either animated or static arrows. Choose **No animations · static arrows** or **Hide flow lines** to remove motion. Reduced-motion preferences also apply. Main readings below the idle threshold show 0 W and their paths stop glowing. The threshold starts at 100 W, and a reading of exactly 100 W counts as active. The optional idle circuit heading starts hidden.
- **Layout and icons** lets you position the main readouts, choose the main icons, and hide main and circuit icons separately. The default puts Solar and Grid at the top, with Home bottom left and Battery bottom right. Battery charge can be displayed as a percentage with a level bar, a percentage only, or a percentage with a compact battery gauge. The active circuit strip has an inset outline by default, with a borderless option.
- **Power sensors** and **Daily energy** configure the main readouts. Leave **Home power** blank to calculate it from live solar, grid import less export, and battery power before applying the display threshold. The default treats positive battery power as discharge. The grid energy field is the daily import total.

The card reads state already present in the dashboard and batches visible updates into a single paint frame. Offscreen cards pause updates and flow animations, then show the latest readings when they come into view. Tapping an individual circuit opens its entity details.

For a slower tablet, start with **No animations · static arrows** and turn off **Glow on active power paths**. If scrolling still feels slow, try turning off **Show sunlight** on the tablet's dashboard.
