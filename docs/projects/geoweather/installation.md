# Installation & Build

## Install the app

The app README lists [GitHub Releases](https://github.com/FreetimeMaker/GeoWeather/releases/latest), [F-Droid](https://f-droid.org/packages/com.freetime.geoweather/), [OpenAPK](https://www.openapk.net/de/geoweather/com.freetime.geoweather/), [GitHub Store](https://github-store.org/app?repo=FreetimeMaker/GeoWeather) and [Luma Store](https://luma.free-time.me/com.freetime.geoweather). Previously documented website links also include [Freetime F-Droid repository](../repositories/f-droid.md) and [Luma’s discover page](https://luma.free-time.me/discover/com.freetime.geoweather); the website was not re-reviewed here. These links do not verify downloads, channel versions or deployment success. The README now uses a repository-local Luma Store badge; its destination is unchanged. The Android package is `com.freetime.geoweather`; the local source requires API 26+.

## Wear OS

Install the same signed GeoWeather APK with Wear OS support on the phone and watch. If sideloading on the watch, enable wireless debugging, connect it to `adb`, and use `adb -s WATCH_SERIAL install -r GeoWeather.apk` with the watch serial from `adb devices` and your APK path. No Google Play Services integration is required.

1. Save a weather location on the phone and pair the devices in Android Bluetooth settings.
2. On the phone, open **Settings → Sync Wear OS weather** and select the watch. Open GeoWeather on the watch, tap **Sync Wear OS weather**, and select the phone. Allow Bluetooth access when prompted.
3. Open the watch app or add the **GeoWeather weather** Tile. After the first successful transfer, the watch can try Bluetooth sync when opened or refreshed while GeoWeather is open on the phone. On the phone, choose **Enable background Bluetooth sync** in the sync menu to keep it available when the app is backgrounded. Stop it from the menu or its ongoing notification; it does not restart after reboot or force-stop.

For manual Wi-Fi transfer, connect both devices to the same IPv4 Wi-Fi network. Choose **Sync Wear OS weather → Wi-Fi** on both, then enter the phone’s code on the watch within 90 seconds. Keep the code private: it contains the temporary decryption key. This transfers the location and snapshot once; the watch can then fetch weather for that location independently over Wi-Fi or LTE. See the [upstream setup notes](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/README.md#wear-os).

## Build requirements

- Android SDK API 37 with minor API level 2 for compilation; the app targets API 37
- JDK 21 for the Gradle daemon, as requested by `gradle/gradle-daemon-jvm.properties`
- The repository's Gradle 9.9.3 wrapper; the local catalog pins AGP 9.5.3 and Kotlin 2.4.21

Kotlin emits JVM 11 bytecode. This does not mean Gradle runs on JDK 11.

## Build from source

```bash
git clone https://github.com/FreetimeMaker/GeoWeather.git
cd GeoWeather
./gradlew :app:assembleDebug
```

On Windows, run `.\gradlew.bat :app:assembleDebug` from the cloned repository. The standard APK output is under `app/build/outputs/apk/debug/`.

The local build declares version 4.7.7 (code 96). Release availability in individual distribution channels may differ from the local checkout.

## Project layout

There is one Android `:app` module and no shared multiplatform module. Runtime dependencies include Freetime Core 4.0.2 (`com.github.FreetimeMaker.Freetime-Core` artifacts via JitPack), Ktor, Room/bundled SQLite, Coil, WorkManager, Glance and osmdroid. The six Freetime artifacts are Core, Design, Browser, Donations, FreetimeWarn and Notifications. Retain the 4.0.2-only Android API/runtime AAR filename correction in `settings.gradle.kts`; see [Configuration](./configuration.md). Do not substitute Core’s separate Maven coordinates for GeoWeather’s JitPack coordinates.

## Build and integration targets

| Goal | Target / boundary |
| --- | --- |
| Debug APK | `./gradlew :app:assembleDebug`; install/launch checkpoints in [Getting Started](./getting-started.md) |
| Local unit tests | `./gradlew :app:testDebugUnitTest`; source includes planner, rain-policy and notification-configuration tests |
| Weather integration | Ktor/Open-Meteo data layer; the legacy subscription client is removed |
| UI/background checks | Prepared API 26+ device; verify permissions, widget locations and freshness independently |

Targets are documented from source, not executed in this review. Release signing/distribution is outside the debug setup goal.

## Release CI and F-Droid compatibility

The [release workflow](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/.github/workflows/build_and_co.yml) checks 16 KB APK alignment without rewriting the APK, then signs it while preserving Gradle’s ZIP layout. Before publishing a new GitHub release, it runs source scanning and an unsigned build with binary scanning in the official F-Droid buildserver container. The check uses a clean clone of the exact commit and the signed reference APK, not the signing keystore.

The [container script](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/.github/scripts/fdroid-build.sh) copies the release signature onto the F-Droid-built APK and verifies the reconstructed APK with `apksigner`. Failures block publication; the `fdroid-build-results` artifact can contain logs, the image digest, the generated recipe and APK comparison reports. This tests signature reproduction against the workflow’s reference APK, not against an already-published F-Droid package. It does not verify production F-Droid acceptance or replace the separately maintained `fdroiddata` recipe. Do not run the container script directly on your host.

Source check **2026-12-02**: the pinned workflow/scripts above, [build configuration](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/app/build.gradle.kts) and [settings](https://github.com/FreetimeMaker/GeoWeather/blob/d99915a9e64c27f7d89b1ec8696005f36040d366/settings.gradle.kts). No build, container, download or publication was executed; CI configuration is not a passed CI result. See the [review limits](./index.md#geoweather-source-review).
