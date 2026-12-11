# Installation & Build

## Install the app

The app README lists [GitHub Releases](https://github.com/FreetimeMaker/GeoWeather/releases/latest), [F-Droid](https://f-droid.org/packages/com.freetime.geoweather/), [OpenAPK](https://www.openapk.net/de/geoweather/com.freetime.geoweather/), [GitHub Store](https://github-store.org/app?repo=FreetimeMaker/GeoWeather) and [Luma Store](https://luma.free-time.me/com.freetime.geoweather). For the separate Freetime-hosted F-Droid channel, see the [checked-in package inventory](../repositories/f-droid.md). These links do not verify downloads, channel versions or deployment success. The Android package is `com.freetime.geoweather`; the local source requires API 26+. The `4.7.8` source no longer includes a Wear OS app, Tile or transfer setup.

## Build requirements

- Android SDK API 37 with minor API level 2 for compilation; the app targets API 37
- JDK 21 for the Gradle daemon, as requested by `gradle/gradle-daemon-jvm.properties`
- The repository's Gradle 9.9.3 wrapper; the local catalog pins AGP 9.5.3 and Kotlin 2.5.0

Kotlin emits JVM 11 bytecode. This does not mean Gradle runs on JDK 11.

## Build from source

```bash
git clone https://github.com/FreetimeMaker/GeoWeather.git
cd GeoWeather
./gradlew :app:assembleDebug
```

On Windows, run `.\gradlew.bat :app:assembleDebug` from the cloned repository. The standard APK output is under `app/build/outputs/apk/debug/`.

The local build declares version 4.7.8 (code 97). Release availability in individual distribution channels may differ from the local checkout.

## Project layout

There is one Android `:app` module and no shared multiplatform module. See [Architecture](./architecture.md) for the runtime stack and [Configuration](./configuration.md#configuration-android-and-build-toolchain) for the dependency pins and JitPack settings.

## Build and integration targets

| Goal | Target / boundary |
| --- | --- |
| Debug APK | `./gradlew :app:assembleDebug`; install/launch checkpoints in [Getting Started](./getting-started.md) |
| Local unit tests | `./gradlew :app:testDebugUnitTest`; source includes planner, rain-policy and notification-configuration tests |
| Weather integration | Ktor/Open-Meteo data layer; the legacy subscription client is removed |
| UI/background checks | Prepared API 26+ device; verify permissions, widget locations and freshness independently |

Targets are documented from source, not executed in this review. Release signing/distribution is outside the debug setup goal.

## Release CI and F-Droid compatibility

The [release workflow](https://github.com/FreetimeMaker/GeoWeather/blob/3f9bc4995d12fc97b7fd8606610cdb3b36cf7a01/.github/workflows/build_and_co.yml) checks 16 KB APK alignment without rewriting the APK, then signs it while preserving Gradle’s ZIP layout. Before publishing a new GitHub release, it runs source scanning and an unsigned build with binary scanning in the official F-Droid buildserver container. CI caches the buildserver image by digest. The check uses a clean clone of the exact commit and the signed reference APK, not the signing keystore.

The [container script](https://github.com/FreetimeMaker/GeoWeather/blob/3f9bc4995d12fc97b7fd8606610cdb3b36cf7a01/.github/scripts/fdroid-build.sh) copies the release signature onto the F-Droid-built APK and verifies the reconstructed APK with `apksigner`. Failures block publication; the `fdroid-build-results` artifact can contain logs, the image digest, the generated recipe and APK comparison reports. This tests signature reproduction against the workflow’s reference APK, not against an already-published F-Droid package. It does not verify production F-Droid acceptance or replace the separately maintained `fdroiddata` recipe. Do not run the container script directly on your host.

Source check at `3f9bc499`: the pinned workflow/scripts above, [build configuration](https://github.com/FreetimeMaker/GeoWeather/blob/3f9bc4995d12fc97b7fd8606610cdb3b36cf7a01/app/build.gradle.kts) and [settings](https://github.com/FreetimeMaker/GeoWeather/blob/3f9bc4995d12fc97b7fd8606610cdb3b36cf7a01/settings.gradle.kts). No build, container, download or publication was executed; CI configuration is not a passed CI result. See the [review limits](./index.md#geoweather-source-review).
