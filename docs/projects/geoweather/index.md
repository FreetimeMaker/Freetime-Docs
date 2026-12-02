---
title: GeoWeather
---

# GeoWeather

Forecasts, weather alerts and home-screen widgets for Android.

[Get started](./getting-started.md) · [Source code](https://github.com/FreetimeMaker/GeoWeather)

GeoWeather is a native Android weather app inspired by MeteoSwiss, with multiple saved locations, offline forecasts and optional alerts.

## Verified source baseline

| Setting | Inspected value |
| --- | --- |
| App version | **4.7.7** (code **96**) |
| Platform / package | Android API 26+ / `com.freetime.geoweather` |
| Compile / target SDK | API 37 with minor API level 2 / API 37 |
| Gradle wrapper / daemon / Kotlin output | 9.9.3 / JDK 21 / JVM 11 |
| Kotlin / AGP / KSP | 2.4.21 / 9.5.3 / **2.3.14** |
| Freetime libraries | **4.0.2** via JitPack (`com.github.FreetimeMaker.Freetime-Core`) |

Evidence: [version catalog](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/gradle/libs.versions.toml) · [Android build](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/app/build.gradle.kts) · [daemon criteria](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/gradle/gradle-daemon-jvm.properties).

These are local source values, not verified channel versions. All six Freetime modules (Core, Design, Browser, Donations, FreetimeWarn and Notifications) remain on 4.0.2 from JitPack. The [settings rule](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/settings.gradle.kts) corrects their 4.0.2 Android API/runtime variant filenames to `<Module>-4.0.2-android.aar`; it does not bypass module metadata or prove that JitPack serves the artifacts. GeoWeather still uses JitPack coordinates, not Core’s separate Maven coordinates.

## Choose your route

- [Getting Started](./getting-started.md): build, install and save your first location.
- [Installation & Build](./installation.md): distribution links and build targets.
- [Architecture](./architecture.md) and [Configuration](./configuration.md): data flow, persistence and app settings.
- [Troubleshooting](./troubleshooting.md): distinguish stale caches, service failures and notification restrictions.

## Current features

- multiple saved cities
- 16-day daily forecasts and an hourly view for the next 24 hours
- Celsius/Fahrenheit, km/h/mph and hPa/mmHg units
- weather alerts and notifications
- localization and integrated changelog
- Material You dynamic colors
- home-screen weather widgets
- Wear OS weather screen and Tile with Bluetooth or manual Wi-Fi transfer

## Personalization and sharing

Startup choices are overview (the default), last viewed and current location, with a saved-location fallback when device location is unavailable. Legacy favorite startup values now fall back to overview. Compact and Detailed display modes control the amount of information shown.

The local day planner ranks two-hour windows for walking, running, cycling and gardening without an AI service. Weather cards can be shared as images with a timestamp/source, custom title and optional hidden location.

::: callout warning "Planner limitations"
The day planner is not safety advice. Suggestions are hidden when weather data is stale or incomplete.
:::

## Weather and widgets

The widget system now has four variants with responsive layouts, per-widget locations and improved configuration. Refresh work coordinates Open-Meteo requests, uses freshness checks and cached forecasts, and behaves better with offline/Data Saver conditions.

Day/night styling and forecast icons use each location's timezone and sunrise/sunset data. Obsolete weather-provider parsing was removed and Open-Meteo hourly/16-day validation was strengthened. The JSON location export preserves saved locations, their notification/change-alert settings and the default-location flag, while excluding rebuildable weather caches. It is not a full export of all application preferences.

::: callout info "Location export scope"
The JSON location export is not a full backup of application preferences and excludes rebuildable weather caches.
:::

## Android stack

- Kotlin 2.4.21 and Android Gradle Plugin 9.5.3
- Jetpack Compose (BOM 2026.11.01) and Material 3 1.5.0
- Freetime Core 4.0.2 (`com.github.FreetimeMaker.Freetime-Core` artifacts from JitPack)
- Room / SQLite
- Ktor 3.6.2
- Coil 3
- WorkManager
- AndroidX Glance for widgets and AndroidX Wear Tiles 1.6.2 for the watch Tile

## Backend

The current app’s `ApiConstants` defines Open-Meteo weather endpoints, not subscription endpoints. The legacy `SubscriptionPlans` client expected `GET /v2/geoweather/subscriptions/plans`, but [commit `06843a925f67`](https://github.com/FreetimeMaker/GeoWeather/commit/06843a925f67937b41ab7433d6e7ded559a34143) removed that client together with accounts, code redemption and subscription lookup. Remaining strings/changelog entries do not establish active subscription support.

In the previously reviewed revision, the [All API](../all-api/index.md) source mounted no GeoWeather router in either [v1](https://github.com/FreetimeMaker/All-API-Node/blob/f743d19fd760a7a337e23e1af8ddff9fa1c3708b/src/v1/index.js) or [v2](https://github.com/FreetimeMaker/All-API-Node/blob/f743d19fd760a7a337e23e1af8ddff9fa1c3708b/src/v2/index.js). Historical client expectations are not evidence that plans, redemption or current-subscription endpoints are available; no successful subscription integration or live deployment is verified here.

## Distribution

The source lists GitHub Releases, F-Droid, OpenAPK, GitHub Store and Luma Store. See [Installation](./installation.md) for links and verification limits.

## Maintained next steps

- **Use:** complete the saved-location exercise, then configure units, startup behavior and each widget separately.
- **Develop:** keep Ktor response validation, forecast freshness and Room migration behavior explicit; use the [configuration example](./configuration.md#configuration-location-backup-api) for the actual backup boundary.
- **Validate later:** test alerts, widgets, Wear OS sync and foreground-service behavior on a prepared device; a configured interval is not delivery evidence.

## Source review

Reviewed **2026-12-02** against a clean temporary clone of GitHub’s `FreetimeMaker/GeoWeather` at HEAD [`d99915a9e64c27f7d89b1ec8696005f36040d366`](https://github.com/FreetimeMaker/GeoWeather/tree/d99915a9e64c27f7d89b1ec8696005f36040d366). All seven pages were reviewed against the changes since `dff41781a6a8d931eba003983cf6d436551093cd`; current GeoWeather evidence links use the new full revision.

Scope: app 4.7.7/code 96, compile API 37 with minor API level 2 and target 37, wrapper/daemon criteria, AGP 9.5.3/KSP 2.3.14, all six Freetime 4.0.2 JitPack coordinates and the version-scoped settings correction; Ktor 3.6.2, Wear OS transfer and refresh, optional formatting tooling, and unchanged release/F-Droid scripts. Earlier All API route evidence above is historical context only; that repository and deployed services were not re-reviewed.

Static inspection only: no Gradle/build/test tasks, device execution, live API calls, dependency resolution, artifact/channel downloads, CI/container execution or network publication. The AAR rule is source-side filename correction, not evidence of repaired upstream metadata or a successful download. Workflow configuration does not establish successful signing, reproducibility, production F-Droid acceptance or deployment.
