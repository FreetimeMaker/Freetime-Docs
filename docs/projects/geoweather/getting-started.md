# Getting Started

GeoWeather is an Android app for API 26+. The local source declares version **4.7.6** (code 95).

## Prerequisites

| Scope           | Requirement                                                                  | Purpose                                                                                                 |
| --------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Required        | Git checkout, Android SDK API 37 (minor API level 2) and configured SDK path | Build the single `:app` module.                                                                         |
| Required        | Repository Gradle 9.9.2 wrapper and JDK 21 available to the daemon           | Daemon criteria request 21; Kotlin bytecode targets JVM 11.                                             |
| Required        | Running API 26+ emulator or USB-debugging device and SDK Platform Tools      | Install and launch; `adb devices` should show one authorized target as `device`.                        |
| Required        | Network access                                                               | Resolve dependencies initially and search/fetch weather from Open-Meteo on first use.                   |
| Optional        | Android Studio                                                               | Import the checkout and run the app through the IDE.                                                    |
| Optional        | Notifications and a launcher supporting widgets                              | Explore alerts and widgets after the basic forecast check. Configure each widget's location separately. |
| Publishing only | Distribution-account access and release-signing setup                        | Not needed for this debug-build walkthrough; no publishing credentials are required here.               |

## Build and save a first location

Goal: install the debug app, save a city and distinguish a fresh forecast from cached content. Prepare the checkout, SDK/JDK and device first; initial dependency downloads, compilation and network response times have no fixed budget.

1. Obtain the source if necessary (before building):

   ```bash
   git clone https://github.com/FreetimeMaker/GeoWeather.git
   cd GeoWeather
   ```

2. From the checkout root, build, install and launch:

   ```bash
   ./gradlew :app:assembleDebug
   adb install -r app/build/outputs/apk/debug/app-debug.apk
   adb shell am start -n com.freetime.geoweather/.MainActivity
   ```

   On Windows, use `.\gradlew.bat :app:assembleDebug`. Expected checkpoints are `BUILD SUCCESSFUL`, an APK at the install path and adb's `Success`. These commands were not executed during this source review.

3. Complete or skip onboarding if shown. Tap the search button at the bottom right of the overview, enter **Berlin**, and select the result whose region/country matches your intended location. Expected UI: search results show city names with region/country (or coordinates); selecting one saves it and returns from search.
4. Open the saved location's forecast. Expected UI after a successful fetch: the selected location's name, weather/temperature data and an update timestamp. Verify that timestamp rather than assuming any visible forecast is fresh. Exact temperatures and result ordering depend on the live service and are not fixed test values.

If search, installation or refresh fails, follow [Troubleshooting](./troubleshooting.md). A successful build alone does not verify weather service availability.

## First-use settings and dependency notes

Choose units and startup/display preferences in Settings. Saved forecasts remain readable offline, but check their update timestamps. Configure notifications and each widget's location separately when using those features.

The dependency catalog currently pins Freetime Core **4.0.1** under `com.github.FreetimeMaker.Freetime-Core`, resolved through JitPack. Do not substitute library versions as part of this walkthrough. All six modules (Core, Design, Browser, Donations, FreetimeWarn and Notifications) use that version and group. Keep the version-scoped Android API/runtime AAR correction in `settings.gradle.kts`; it selects `<Module>-4.0.1-android.aar` while retaining module metadata. If resolution fails, diagnose repository availability and the rule before changing the pin. Do not copy Core's separate 4.0.2 Maven setup into this app.

## Next steps

Source check **2026-11-30**: [Android build](https://github.com/FreetimeMaker/GeoWeather/blob/dff41781a6a8d931eba003983cf6d436551093cd/app/build.gradle.kts) and [repository/metadata rules](https://github.com/FreetimeMaker/GeoWeather/blob/dff41781a6a8d931eba003983cf6d436551093cd/settings.gradle.kts). The walkthrough was not executed and JitPack availability was not tested; see the [review limits](./index.md#geoweather-source-review).

Continue with [Installation & Build](./installation.md), [Features](./features.md), [Architecture](./architecture.md), [Configuration](./configuration.md) and [Troubleshooting](./troubleshooting.md).
