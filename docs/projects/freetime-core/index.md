---
title: Freetime Core
---

# Freetime Core

Modular Kotlin Multiplatform building blocks for Android and desktop JVM applications. Adopt only the libraries you need; no Freetime account or Luma Store installation is required. The project uses open-source dependencies and is licensed under [GPL-3.0](https://github.com/FreetimeMaker/Freetime-Core/blob/06a4b7523cf087659b1c727a3464da376fea27a6/LICENSE).

[Get started](./getting-started.md) · [Source code](https://github.com/FreetimeMaker/Freetime-Core)

## Verified source baseline

| Setting | Inspected value |
| --- | --- |
| Library version | **4.0.2** (KMP release line; replaces Android-only 3.2.0) |
| Platforms | Android API 24+ and desktop JVM; no supported iOS/web targets |
| Android compile / sample target SDK | 37 / 37 |
| Toolchain | Gradle wrapper 9.9.2; Gradle daemon JDK 25; JVM toolchain/output 17 |
| Android Compose catalog pins | Compose BOM 2026.11.01; Material 3 1.5.0 |
| Plugins | Kotlin 2.4.21, AGP 9.5.3, Compose Multiplatform 1.12.2 |
| Android sample | `:Sample-android`, version code 7 |

Evidence: [version catalog](https://github.com/FreetimeMaker/Freetime-Core/blob/06a4b7523cf087659b1c727a3464da376fea27a6/gradle/libs.versions.toml) · [Android build](https://github.com/FreetimeMaker/Freetime-Core/blob/06a4b7523cf087659b1c727a3464da376fea27a6/Sample/androidApp/build.gradle.kts) · [wrapper properties](https://github.com/FreetimeMaker/Freetime-Core/blob/06a4b7523cf087659b1c727a3464da376fea27a6/gradle/wrapper/gradle-wrapper.properties) · [daemon criteria](https://github.com/FreetimeMaker/Freetime-Core/blob/06a4b7523cf087659b1c727a3464da376fea27a6/gradle/gradle-daemon-jvm.properties).

::: callout warning "Publication is not verified"
4.0.2 is the current source version, not a confirmed public download. The source build stages locally and rejects the legacy remote uploader. The current [root README](https://github.com/FreetimeMaker/Freetime-Core/blob/06a4b7523cf087659b1c727a3464da376fea27a6/README.md) no longer contains the old 4.0.0 upload warning; removing that warning is not evidence that artifacts were repaired or republished. The [Notifications guide](https://github.com/FreetimeMaker/Freetime-Core/blob/06a4b7523cf087659b1c727a3464da376fea27a6/Notifications/README.md) still records the incomplete historical upload. Upstream classifies versions below 4.0.1 as unsupported and JitPack-only; hosting was not checked. Prefer local samples until a complete publication is verified.
:::

## Choose a module

| Module | Purpose |
| --- | --- |
| `Core` | Models, results, SDK metadata and platform preferences |
| `Design` | Expressive theme, Material You on Android and floating navigation glass |
| `Browser` | URL routing; Android WebView or desktop external-browser action |
| `Donations` | Donation UI, wallet and clipboard helpers; host-owned QR encoding |
| `FreetimeWarn` | Configurable warning UI and persistent acknowledgements |
| `Notifications` | Local GitHub/F-Droid update, changelog and developer-blog polling |
| `Sample` / `Sample-android` | Shared sample/desktop entry point and thin Android host |

[Modules](./modules.md) explains platform capabilities and integration contracts.

## Design direction and migration

Material 3 Expressive is the default component system. `AppTheme` supplies expressive motion, Material You on Android 12+, regular schemes elsewhere, SYSTEM/LIGHT/DARK/OLED/AUTO_TIME modes and a default 07:00–19:00 light period. Default Liquid Glass is navigation-only; imported full-glass templates are explicit opt-ins, not automatic restyling.

For 2.x integrations, replace removed generic glass modifiers and containers with Material components. For 3.2.0 integrations, keep the case-sensitive `com.freetime` root artifact names but account for KMP source sets, platform stores/launchers and complete Gradle Module Metadata. See [Getting Started](./getting-started.md) and [Design & Liquid Glass](./design.md).

## Maintained next steps

- **Try locally:** run an Android or desktop [sample target](./getting-started.md#getting-started-local-sample-targets).
- **Integrate:** select modules and use the [platform-aware APIs](./modules.md); do not upgrade GeoWeather or SuperSMP merely to match this library version.
- **Before distribution:** verify all platform artifacts and metadata after an authorized publication; staging/task configuration is not evidence of remote success.
- **Diagnose:** use [Troubleshooting](./troubleshooting.md) before changing toolchain or dependency pins.

## Source review

Reviewed **2026-12-02** in a clean temporary clone of GitHub HEAD [`06a4b7523cf087659b1c727a3464da376fea27a6`](https://github.com/FreetimeMaker/Freetime-Core/tree/06a4b7523cf087659b1c727a3464da376fea27a6). The six project pages pin their source links to this revision.

The [diff from `1d064fa4`](https://github.com/FreetimeMaker/Freetime-Core/compare/1d064fa4a515ed331a52df723a5544907d5a4f10...06a4b7523cf087659b1c727a3464da376fea27a6) changes only `gradle/libs.versions.toml`, bumping AGP from 9.5.2 to 9.5.3. The library remains at 4.0.2 and the Android sample version code remains 7. No API, sample, or publication configuration changes were present in this diff.

Static inspection only: no Gradle/build/test tasks, device or desktop execution, live API requests, artifact resolution/downloads, CI execution or network publication. Upstream-reported build and release results were not independently verified. Source coordinates, staging logic and documentation changes do not establish Maven/JitPack availability, corrected hosted metadata or runtime compatibility.
