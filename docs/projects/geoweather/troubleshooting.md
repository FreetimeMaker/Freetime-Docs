# Troubleshooting

Expected results below are source-based diagnostic targets, not executed build or live-service checks. Run checkout commands from the GeoWeather repository root. Optional curl checks contact Open-Meteo from your computer; they do not test the Android device's network or the full forecast parser.

## Weather data does not load

**Check:** confirm device connectivity, inspect the forecast update timestamp, and separate Ktor/HTTP errors from forecast-parser validation. For an independent connectivity check, if curl is available:

```bash
curl --fail --show-error --location --max-time 30 'https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m&timezone=auto'
```

**Expected:** HTTP success with JSON containing current temperature data. This minimal request does not validate every field requested by the app. In-app refresh should advance the saved update timestamp; a visible saved forecast alone may be cached.

**Fix:** resolve connectivity, DNS/TLS or upstream HTTP failures first. If HTTP succeeds but the app rejects data, inspect `data/WeatherApiClient.kt` and `data/OpenMeteoForecastParser.kt` for the failing response/field rather than clearing saved locations. Do not treat stale content as proof of a successful refresh.

## City search is empty

**Check:** try a plain city name such as Berlin and verify the device is online. Optionally check geocoding separately:

```bash
curl --fail --show-error --location --max-time 30 'https://geocoding-api.open-meteo.com/v1/search?name=Berlin&count=5&language=en&format=json'
```

**Expected:** a JSON `results` array for that query; the UI lists names with region/country or coordinates. Search availability is separate from forecast availability.

**Fix:** correct the query, choose the intended region, and investigate the geocoding response if it is missing or rejected. A successful desktop request does not establish device connectivity.

## Planner suggestions are missing

**Check:** inspect the location's update time, timezone and required hourly forecast inputs. `WeatherDayPlanner.kt` rejects stale/future-dated timestamps and invalid zones; eligible windows also need suitable consecutive forecast hours and a sufficient score.

**Expected:** data older than two hours is stale, and even fresh data need not produce a recommended window. Missing required inputs can prevent suggestions.

**Fix:** refresh the location and check device time/timezone and the returned forecast zone. If valid fresh data still yields no suitable window, absence of a suggestion is not necessarily a UI failure or something a reset can fix.

## Rain alerts or widgets are delayed

**Check:** verify Android notification permission, location notification settings, smart rain alerts, quiet hours and each widget's own location. Check background restrictions, offline status and Data Saver too.

**Expected:** rain alerts require a genuinely refreshed forecast (timestamp advancing from the prior update and no more than 15 minutes old), a valid location timezone and a qualifying future hourly slot. They have a three-hour per-location cooldown; configured quiet hours suppress them from 22:00 to 07:00 in the device's local hour. Widget location selection is independent. Hourly forecast data cannot promise an exact rain-start time.

**Fix:** enable the relevant permission/settings and correct widget location selection. Adjust OS background restrictions only if appropriate for the device; do not bypass cooldowns or interpret forecast timing as a delivery guarantee.

## Persistent weather notification is missing or stale

**Check:** enable the persistent notification setting, grant Android notification permission and ensure the persistent-weather channel is not disabled. Save at least one location and inspect its weather timestamp.

**Expected:** the service uses the selected location or the first saved location, observes cached weather/unit changes and attempts refresh every 30 minutes. A refresh failure retains cached content; an ongoing notification does not prove a successful fetch.

**Fix:** correct permission/channel settings and inspect `PersistentWeatherNotification` / `WeatherForegroundService` errors for a failed service start or refresh. Freetime Updates/Changelogs/Developer messages are separate category settings and do not enable the weather notification.

## Wear OS weather is missing or stale

**Check:** verify the phone has a saved location, both devices have the same signed APK, and the initial manual transfer completed. For Bluetooth, check pairing, Bluetooth access (Nearby Devices on Android 12+), and that the phone app is open or background Bluetooth sync is running. If using Wi-Fi transfer, check that both devices are on the same IPv4 Wi-Fi network and enter a fresh code within 90 seconds.

**Expected:** opening or refreshing the watch app or Tile can trigger a sync attempt, not a guaranteed update. Direct watch refresh needs transferred coordinates, connectivity and Data Saver disabled in the app. A snapshot with a temperature is considered fresh for 30 minutes for direct fetching; failure can leave the last snapshot visible.

**Fix:** repeat [the initial transfer](./installation.md#installation-build-wear-os) if no snapshot is present or to change the location manually. Re-enable phone background sync after a reboot or force-stop if you need it; otherwise open the phone app or let the watch refresh independently when online.

## Local data behaves unexpectedly

**Check:** inspect Room/bundled SQLite migration and persistence errors before clearing app data. Compare a JSON export's locations and their notification/change-alert/default settings with the saved list.

**Expected:** the export preserves those location settings, not every application preference or rebuildable weather cache.

**Fix:** preserve an export before destructive changes. Backup parsing can skip invalid location entries; compare parsed and exported counts before persisting a restore. Diagnose failed migration/writes rather than assuming import restores all settings; configure application-level preferences separately after restoring locations.

## Build fails

**Check:** inspect the toolchain and dependency pins without starting a build:

```bash
java -version
cat gradle/gradle-daemon-jvm.properties
cat gradle/libs.versions.toml
cat settings.gradle.kts
```

**Expected:** daemon criteria request JDK 21, the app compiles with API 37 and `minorApiLevel = 2`, targets API 37 and emits JVM 11 bytecode, and Freetime Core 4.0.2 uses `com.github.FreetimeMaker.Freetime-Core` coordinates from JitPack. `java -version` shows the launcher, not necessarily Gradle's selected daemon. SDK 26+ is required on the device.

**Fix:** use the repository’s Gradle 9.9.3 wrapper with SDK API 37 (minor API level 2) configured and JDK 21 available. Distinguish repository/dependency-resolution failures from compiler errors. If Gradle reports a missing Freetime Android AAR, check that `settings.gradle.kts` still applies the 4.0.2 metadata correction to `androidApiElements-published` and `androidRuntimeElements-published` for all six modules: Core, Design, Browser, Donations, FreetimeWarn and Notifications. Each corrected filename is `<Module>-4.0.2-android.aar`; a configured rule does not prove that JitPack serves it. Do not bypass Gradle module metadata, silently replace the pinned Core dependency or change the JVM target to match the daemon version.

Source check **2026-12-02**: [version catalog](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/gradle/libs.versions.toml) and [metadata correction](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/settings.gradle.kts). Diagnostic commands, HTTP requests and device checks were not executed; see the [review limits](./index.md#geoweather-source-review).

Return to [Getting Started](./getting-started.md) or see [Installation & Build](./installation.md).
