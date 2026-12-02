# Features

GeoWeather is a native Android weather app. The local build version is 4.7.7.

## Forecasts and locations

- Save multiple cities and search by name or coordinates.
- View current conditions, hourly forecasts for the next 24 hours in the location’s time zone, and daily details from the 16-day Open-Meteo forecast.
- Switch Celsius/Fahrenheit, km/h/mph and hPa/mmHg units.
- Read saved forecasts offline with their update timestamp; offline data is not a new forecast.

## Startup and display

In **Settings → Startup and display**, choose overview (the default), last viewed location or current location. The former favorite startup option is no longer offered; existing `favorite` values fall back to overview. Back opens the overview. Current location falls back to saved data when device location is unavailable.

Compact mode emphasizes essentials; Detailed mode adds analyses. The UI uses Freetime’s Material 3 Expressive theme with Material You dynamic colors and no Liquid Glass. On the overview, current location, donation and settings are in the top bar; city search is a floating button at the bottom right.

## Local day planner

The planner summarizes today and ranks consecutive two-hour windows for walking, running, cycling and gardening. It uses local forecast heuristics, not an AI service. Recommendations are hidden when data is older than two hours or required inputs are missing. They are not safety advice.

## Alerts

Weather notifications and smart rain alerts depend on location notification settings. Rain alerts use hourly forecast windows, respect quiet hours and apply a three-hour cooldown per location. Android background scheduling and forecast resolution do not guarantee an exact rain-start notification.

An optional persistent weather notification shows saved weather plus rain/gust summaries from up to six forecast hours and next-hour temperature/rain probability. It uses the selected location or the first saved location, follows temperature/wind unit preferences and attempts refresh every 30 minutes. Notification permission and an enabled channel are required; refresh failures can leave cached content visible.

Separate Freetime settings control Updates, Changelogs and Developer messages from GitHub releases and the developer blog. Polling is configured for 15-minute checks, with no historical notifications on the first check; Android scheduling is not an exact delivery guarantee.

## Widgets

Glance provides Responsive, Compact, Forecast and Detailed widget variants, with per-widget location settings. WorkManager coordinates refreshes; cached forecasts remain useful when fresh data cannot be fetched.

## Wear OS

The watch app and **GeoWeather weather** Tile show the last received location and conditions, including next-hour precipitation probability when available. After a first manual Bluetooth transfer, they can try to sync when opened or refreshed if the phone app is open or its optional background Bluetooth service is running. Manual Wi-Fi transfer is also available. Once coordinates have been transferred, the watch can refresh directly from Open-Meteo over Wi-Fi or LTE; it keeps its last snapshot offline or when Data Saver prevents refresh. See [Wear OS setup](./installation.md#installation-build-wear-os) and the [Tile implementation](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/app/src/main/java/com/freetime/geoweather/WeatherTileService.kt).

## Sharing and backup

Share a weather card as an image with its data timestamp and source. The share dialog supports a custom title and hiding the location before opening Android's share sheet.

JSON backup/restore preserves saved locations, their notification/change-alert settings and the default-location flag. It excludes rebuildable weather caches and is not a full application-preferences backup. Room and bundled SQLite hold structured local data; Multiplatform Settings handles lightweight preferences.

Source check **2026-12-02**: [planner](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/app/src/main/java/com/freetime/geoweather/WeatherDayPlanner.kt), [rain policy](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/app/src/main/java/com/freetime/geoweather/RainAlertPolicy.kt) and [notification configuration](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/app/src/main/java/com/freetime/geoweather/FreetimeNotificationConfiguration.kt). Features are source-derived, not device-tested delivery or availability guarantees; see the [review limits](./index.md#geoweather-source-review).

Next: configure [user settings](./configuration.md#configuration-user-settings), then use [Troubleshooting](./troubleshooting.md) when freshness or delivery differs from expectations.
