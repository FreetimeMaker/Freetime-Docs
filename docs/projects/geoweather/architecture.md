# Architecture

GeoWeather is a native Android app with one Gradle module, `:app`, under package `com.freetime.geoweather`.

## UI and state

Jetpack Compose and Material 3 render weather, location, settings and radar screens. ViewModels expose screen state. The app pins Freetime Core 4.2.0 for Core, Design, Browser, Donations, FreetimeWarn and Notifications functionality, using the expressive `FreetimeTheme`. All six dependencies use the JitPack group `com.github.FreetimeMaker.Freetime-Core`, not the `com.freetime` coordinates documented for Core's current source. The version-scoped Android AAR metadata correction remains in GeoWeather's settings; see [Configuration](./configuration.md).

## Networking

`WeatherApiClient`, `WeatherRepository` and `OpenMeteoForecastParser` handle retrieval and parsing through Ktor 3.6.2, Kotlin serialization and the OkHttp engine dependency. `ApiConstants` defines Open-Meteo forecast, geocoding, reverse-geocoding, archive and air-quality endpoints. The stack is Ktor, not the Retrofit stack still mentioned in the upstream README.

## Local data

Room with bundled SQLite stores locations, weather history and forecast snapshots. Multiplatform Settings provides lightweight preferences. JSON backup helpers export saved locations, per-location notification/change-alert settings and the default-location flag, not all app preferences or rebuildable forecast caches.

## Background and widgets

WorkManager workers handle notifications, weather-change work and widget refreshes. Glance renders four widget variants; widget preferences and a configuration activity select their locations. Android scheduling restrictions still apply.

`WeatherForegroundService` drives the optional ongoing weather notification, observing saved locations and unit settings and attempting weather refresh every 30 minutes. It prefers the selected location, otherwise the first saved location, and retains cached content on refresh errors. `FreetimeNotificationConfiguration` configures GeoWeather GitHub releases and developer blog polling separately. The previous Quick Settings tile service and manifest registration have been removed.

## Local calculations and sharing

`WeatherDayPlanner` scores activity windows locally. `RainAlertPolicy` defines forecast-window selection and cooldown rules. Weather-share composables and their dialog generate a card for Android sharing.

## Supporting libraries

Coroutines coordinate asynchronous work, Coil 3.7.0 with Ktor integration loads images, and osmdroid supports map UI.

For a concrete serialization boundary, see [Location backup API](./configuration.md#configuration-location-backup-api). For behavioral limitations rather than implementation detail, see [Features](./features.md).

Source check at `3f9bc499`: [app wiring](https://github.com/FreetimeMaker/GeoWeather/blob/3f9bc4995d12fc97b7fd8606610cdb3b36cf7a01/app/src/main/java/com/freetime/geoweather/App.kt), [API endpoints](https://github.com/FreetimeMaker/GeoWeather/blob/3f9bc4995d12fc97b7fd8606610cdb3b36cf7a01/app/src/main/java/com/freetime/geoweather/ApiConstants.kt) and [app dependencies](https://github.com/FreetimeMaker/GeoWeather/blob/3f9bc4995d12fc97b7fd8606610cdb3b36cf7a01/app/build.gradle.kts). Architecture describes source wiring, not verified live services or runtime behavior; see the [review limits](./index.md#geoweather-source-review).
