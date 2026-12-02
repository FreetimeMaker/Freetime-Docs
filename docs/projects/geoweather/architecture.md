# Architecture

GeoWeather is a native Android app with one Gradle module, `:app`, under package `com.freetime.geoweather`.

## UI and state

Jetpack Compose and Material 3 render weather, location, settings and radar screens. ViewModels expose screen state. The app pins Freetime Core 4.0.2 for Core, Design, Browser, Donations, FreetimeWarn and Notifications functionality, using the expressive `FreetimeTheme`. All six dependencies use the JitPack group `com.github.FreetimeMaker.Freetime-Core`, not the `com.freetime` coordinates documented for Core's current source. The version-scoped Android AAR metadata correction remains in GeoWeather's settings; see [Configuration](./configuration.md).

## Networking

`WeatherApiClient`, `WeatherRepository` and `OpenMeteoForecastParser` handle retrieval and parsing through Ktor 3.6.2, Kotlin serialization and the OkHttp engine dependency. `ApiConstants` defines Open-Meteo forecast, geocoding, reverse-geocoding, archive and air-quality endpoints. The stack is Ktor, not the Retrofit stack still mentioned in the upstream README.

## Local data

Room with bundled SQLite stores locations, weather history and forecast snapshots. Multiplatform Settings provides lightweight preferences. JSON backup helpers export saved locations, per-location notification/change-alert settings and the default-location flag, not all app preferences or rebuildable forecast caches.

## Background and widgets

WorkManager workers handle notifications, weather-change work and widget refreshes. Glance renders four widget variants; widget preferences and a configuration activity select their locations. Android scheduling restrictions still apply.

`WeatherForegroundService` drives the optional ongoing weather notification, observing saved locations and unit settings and attempting weather refresh every 30 minutes. It prefers the selected location, otherwise the first saved location, and retains cached content on refresh errors. `FreetimeNotificationConfiguration` configures GeoWeather GitHub releases and developer blog polling separately. The previous Quick Settings tile service and manifest registration have been removed.

## Wear OS

The same `:app` module routes watches to [`WatchWeatherScreen`](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/app/src/main/java/com/freetime/geoweather/WatchWeatherScreen.kt) and provides an AndroidX Wear Tile via [`WeatherTileService`](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/app/src/main/java/com/freetime/geoweather/WeatherTileService.kt). These are separate from the phone’s Glance widgets and the removed Quick Settings tile. Both watch surfaces read a locally stored snapshot. The phone exports the selected saved location, or the first named saved location, with coordinates, temperature units and available weather data.

[`WeatherTileSyncActivity`](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/app/src/main/java/com/freetime/geoweather/WeatherTileSyncActivity.kt) handles the manual transfer and remembers the Bluetooth peer. The phone serves paired requests while its UI is open or through the opt-in [`WearSyncService`](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/app/src/main/java/com/freetime/geoweather/WearSyncService.kt) connected-device foreground service. [`WeatherTileLan`](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/app/src/main/java/com/freetime/geoweather/WeatherTileLan.kt) provides a separate code-based encrypted Wi-Fi transfer. The watch attempts direct Open-Meteo refresh for a transferred location when the snapshot needs updating; failed refreshes preserve the cached snapshot.

## Local calculations and sharing

`WeatherDayPlanner` scores activity windows locally. `RainAlertPolicy` defines forecast-window selection and cooldown rules. Weather-share composables and their dialog generate a card for Android sharing.

## Supporting libraries

Coroutines coordinate asynchronous work, Coil 3 with Ktor integration loads images, and osmdroid supports map UI.

For a concrete serialization boundary, see [Location backup API](./configuration.md#configuration-location-backup-api). For behavioral limitations rather than implementation detail, see [Features](./features.md).

Source check **2026-12-02**: [app wiring](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/app/src/main/java/com/freetime/geoweather/App.kt), [API endpoints](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/app/src/main/java/com/freetime/geoweather/ApiConstants.kt) and [app dependencies](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/app/build.gradle.kts). Architecture describes source wiring, not verified live services or runtime behavior; see the [review limits](./index.md#geoweather-source-review).
