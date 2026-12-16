# House Power Flow

A Home Assistant dashboard card with an illustrated house, live solar and power flows, and two vehicle bays. It shows the three largest active circuits at a glance. Select **Home** to see all configured circuits and their secondary readings.

## Install with HACS

1. In **HACS → ⋮ → Custom repositories**, add `https://github.com/philgituser/house-power-flow` with type **Dashboard**.
2. Find **House Power Flow** in HACS, select **Download**, and reload the dashboard.
3. Use **Edit dashboard → Add card → House Power Flow**. Select your sensors and trackers in the visual editor.

If you are switching from a manual installation, use `/hacsfiles/house-power-flow/house-power-flow.js` as the resource and remove the old `/local/house-power-flow/` resource entry if both are listed. Use the existing dashboard card with its saved configuration.

[HACS custom repositories](https://www.hacs.xyz/docs/faq/custom_repositories/)

## Manual installation

Copy the contents of `dist/` into Home Assistant's `/config/www/house-power-flow/` folder, keeping the JavaScript and WebP files together. Register `/local/house-power-flow/house-power-flow.js?v=3` under **Settings → Dashboards → Resources** as a **JavaScript module**, then reload the dashboard. [Home Assistant resource documentation](https://contributors.home-assistant.io/frontend/custom-ui/resources/)

## Card editor

- **Garage cars** lets you add up to two vehicles and choose the red Tesla Model Y or white Tesla Model 3 photo, a name, a location tracker and an optional cable sensor for each bay. A car appears when its tracker reports Home. The central charger draws a cable to each car that is home with its cable sensor on. Previously saved bays without a photo default to the red Model Y on the left and the white Model 3 on the right.
- **Home circuits** lets you add or remove circuits and choose the power sensor, name, icon, colour and optional secondary reading. The preset rows include Cars and Hot water energy in kWh and UPS charge in percent.
- **Display and performance** lets you adjust the solar output for full sunlight, disable sunlight or glow, and choose how the paths move. The sunlight is faint below 1 kW, reaches full strength at 8 kW by default, and disappears at zero production. Active power paths glow with either animated or static arrows. Choose **No animations · static arrows** or **Hide flow lines** to remove motion. Reduced-motion preferences also apply. This section also controls the idle circuit threshold and heading. The threshold starts at 100 W, the heading starts hidden, and a reading of exactly 100 W counts as active.
- **Layout and icons** lets you put Home or Grid in the top right, choose the main icons, and hide main and circuit icons separately. The default is Home at the top right and Grid at the bottom right.
- **Power sensors** and **Daily energy** configure the main readouts. Leave **Home power** blank to calculate it from solar, grid import less export, and battery power. The default treats positive battery power as discharge. Grid readings below 50 W are displayed as idle, and the household estimate uses the live grid reading.

The card reads state already present in the dashboard, uses local WebP assets and suspends flow animations when the card is outside the viewport. Tapping an individual circuit opens its entity details.
