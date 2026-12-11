# Configuration

## Android and build toolchain

The local 4.7.8 build uses application ID `com.freetime.geoweather`, minimum API 26, compile SDK API 37 with `minorApiLevel = 2` and target SDK 37. Gradle daemon criteria request JDK 21; Kotlin output targets JVM 11. The bytecode target is not the JDK requirement for running Gradle.

The wrapper uses Gradle 9.9.3. The version catalog pins Kotlin 2.5.0, AGP 9.5.3, KSP 2.3.15 and Freetime Core 4.2.0. Dependency repositories include Google Maven, Maven Central and JitPack. JitPack is no longer filtered to the Freetime group, but the six Freetime modules still use `com.github.FreetimeMaker.Freetime-Core` coordinates. Ktor is pinned to 3.6.2. In [`settings.gradle.kts`](https://github.com/FreetimeMaker/GeoWeather/blob/3f9bc4995d12fc97b7fd8606610cdb3b36cf7a01/settings.gradle.kts), a version-scoped rule corrects the Android API and runtime AAR filenames to include `-android` for six direct Freetime 4.2.0 dependencies and `Updater`, preserving Gradle module metadata and transitive dependencies. `Updater` is declared in the catalog and covered by the rule but is not a direct `:app` dependency. The rule replaces only the files in `androidApiElements-published` and `androidRuntimeElements-published` with `<Module>-4.2.0-android.aar`. Keep the rule version-scoped; remove it only after consistent upstream metadata is verified. It is not an AAR-only dependency workaround or proof of artifact availability.

## User settings

Startup and display settings choose overview (the default), last viewed location or current location, and Compact or Detailed presentation. Legacy `favorite` startup values now fall back to overview. Unit preferences cover temperature, wind and pressure. Location notification settings and smart rain alerts control alert delivery, including quiet hours.

The persistent weather notification is a separate opt-in setting requiring Android notification permission and an enabled notification channel. Freetime notification settings independently control Updates, Changelogs and Developer messages; their configuration requests a 15-minute check interval and a silent first-check baseline, not immediate delivery.

## Networking and persistence

Open-Meteo endpoint definitions live in `ApiConstants`; Ktor requests and forecast parsing belong in the data layer. Room stores structured records and snapshots, while the settings layer stores preferences. Schema changes need a deliberate migration strategy.

## Background execution

WorkManager and Glance support scheduled weather work and widgets. Refreshes must account for connectivity, cached-data freshness and Android background restrictions. Alert and refresh intervals are not exact delivery guarantees.

## Optional contributor formatting

The upstream source includes [Prettier configuration](https://github.com/FreetimeMaker/GeoWeather/blob/3f9bc4995d12fc97b7fd8606610cdb3b36cf7a01/.prettierrc) and a [Lefthook pre-commit job](https://github.com/FreetimeMaker/GeoWeather/blob/3f9bc4995d12fc97b7fd8606610cdb3b36cf7a01/lefthook.yml) that formats and re-stages supported staged files. The [npm development dependencies](https://github.com/FreetimeMaker/GeoWeather/blob/3f9bc4995d12fc97b7fd8606610cdb3b36cf7a01/package.json) include `prettier-android`. These are not prerequisites for the Android Gradle build.

## Location backup API

The following in-app Kotlin fragment uses the actual `data/Backup.kt` functions. `locations` is the caller’s existing `List<LocationEntity>`; parsing returns entities for the host to validate and persist, not a database restore by itself.

```kotlin
import com.freetime.geoweather.data.LocationEntity
import com.freetime.geoweather.data.exportLocationsJson
import com.freetime.geoweather.data.parseLocationsBackup

fun roundTripLocations(locations: List<LocationEntity>): List<LocationEntity> {
    val json = exportLocationsJson(locations)
    return parseLocationsBackup(json)
}
```

Format version 1 stores name, latitude/longitude, notification enable/time, change-alert enable/interval and default-location flag. It excludes application preferences and forecast caches. Malformed JSON or a missing `locations` array throws; invalid entries are skipped, so compare the parsed count before writing. Android file selection is host-registered through `registerFilePickers`; serialization alone does not launch a picker or save a file.

[Backup source](https://github.com/FreetimeMaker/GeoWeather/blob/3f9bc4995d12fc97b7fd8606610cdb3b36cf7a01/app/src/main/java/com/freetime/geoweather/data/Backup.kt) · [Version catalog](https://github.com/FreetimeMaker/GeoWeather/blob/3f9bc4995d12fc97b7fd8606610cdb3b36cf7a01/gradle/libs.versions.toml)

Source check at `3f9bc499`: the pinned sources above and [notification configuration](https://github.com/FreetimeMaker/GeoWeather/blob/3f9bc4995d12fc97b7fd8606610cdb3b36cf7a01/app/src/main/java/com/freetime/geoweather/FreetimeNotificationConfiguration.kt). No build, backup round trip, dependency resolution or delivery test was run; see the [review limits](./index.md#geoweather-source-review).
