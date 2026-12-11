---
title: Freetime Core
---

# Freetime Core

Modular Kotlin Multiplatform building blocks for Android and desktop JVM applications. Adopt only the libraries you need; no Freetime account or Luma Store installation is required. The project uses open-source dependencies and is licensed under [GPL-3.0](https://github.com/FreetimeMaker/Freetime-Core/blob/09ed762aad52205e4260159fc71c369584004cd9/LICENSE).

[Get started](./getting-started.md) · [Source code](https://github.com/FreetimeMaker/Freetime-Core)

## Choose an implementation

- **Kotlin Multiplatform:** the original SDK for Android API 24+ and desktop JVM. Start with [Getting Started](./getting-started.md) and [Modules](./modules.md). It has no iOS or web target.
- **[Windows port](./windows.md):** separate native C#/WinUI 3 library, with Fluent UI and Windows-specific update checks. NuGet identity: `Freetime.Core.Windows` 1.0.0.
- **[JavaScript port](./javascript.md):** separate ES module library for Node.js 22+, browsers and Electron. Package identity: `freetime-core` 1.0.0.

The ports are based on Kotlin 4.1.0, not 4.2.0, and have independent package versions and platform-specific behavior. Package identities describe local source, not verified registry listings.

## Verified source baseline

| Setting | Inspected value |
| --- | --- |
| Library version | **4.2.0** (KMP release line; replaces Android-only 3.2.0) |
| Platforms | Android API 24+ and desktop JVM; no supported iOS/web targets |
| Android compile / sample target SDK | 37.2 / 37 |
| Toolchain | Gradle wrapper 9.9.3; Gradle daemon JDK 25; JVM toolchain/output 17 |
| Android Compose catalog pins | Compose BOM 2026.12.00; Material 3 1.5.0 |
| Plugins | Kotlin 2.5.0, AGP 9.5.3, Compose Multiplatform 1.13.0 |
| Android sample | `:Sample-android`, version code 9; version name follows the SDK |

Evidence: [version catalog](https://github.com/FreetimeMaker/Freetime-Core/blob/09ed762aad52205e4260159fc71c369584004cd9/gradle/libs.versions.toml) · [Android build](https://github.com/FreetimeMaker/Freetime-Core/blob/09ed762aad52205e4260159fc71c369584004cd9/Sample/androidApp/build.gradle.kts) · [wrapper properties](https://github.com/FreetimeMaker/Freetime-Core/blob/09ed762aad52205e4260159fc71c369584004cd9/gradle/wrapper/gradle-wrapper.properties) · [daemon criteria](https://github.com/FreetimeMaker/Freetime-Core/blob/09ed762aad52205e4260159fc71c369584004cd9/gradle/gradle-daemon-jvm.properties).

::: callout warning "Publication is not verified"
4.2.0 is the current source version and the local `v4.2.0` tag resolves to the reviewed commit, but neither establishes Maven availability. The [build workflow](https://github.com/FreetimeMaker/Freetime-Core/blob/09ed762aad52205e4260159fc71c369584004cd9/.github/workflows/build.yml) builds and validates a local Maven tree before its tag step; it does not upload packages. The [Notifications guide](https://github.com/FreetimeMaker/Freetime-Core/blob/09ed762aad52205e4260159fc71c369584004cd9/Notifications/README.md) records the incomplete historical 4.0.0 upload. Upstream classifies versions below 4.0.1 as unsupported and JitPack-only; hosting was not checked. Prefer local samples until a complete publication is verified.
:::

## What changed since 4.1.0

- **Browser:** visible Android WebView progress and errors, Retry, history-aware Back and renderer recovery. Desktop still uses the external browser and now surfaces launch failures.
- **Core and Design:** explicit local diagnostics, adaptive navigation, shared status UI and accessibility settings for participating components.
- **Sample:** an adaptive catalog with examples for all nine libraries. See [local sample targets](./getting-started.md#getting-started-local-sample-targets).
- **Tooling:** CI reads the release version as TOML; formatting switched to `prettier-android` 2.0.0. Android SDK, Gradle, Kotlin, AGP and Compose pins are unchanged.

## Choose a module

| Module | Purpose |
| --- | --- |
| `Core` | Models, results, SDK metadata and platform preferences |
| `Design` | Expressive theme, Material You on Android and floating navigation glass |
| `Browser` | URL routing; Android WebView or desktop external-browser action |
| `Donations` | Donation UI, wallet and clipboard helpers; host-owned QR encoding |
| `FreetimeWarn` | Configurable warning UI and persistent acknowledgements |
| `Notifications` | Local GitHub/F-Droid update, changelog and developer-blog polling |
| `Store` | Public Luma Store catalog, app details and ratings |
| `Updater` | Check Android release metadata from Luma Store or a host-supplied source |
| `Games` | Game-scoped player services with a host-supplied backend |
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

Reviewed **2026-12-11** against local `Freetime-Core` HEAD [`09ed762`](https://github.com/FreetimeMaker/Freetime-Core/tree/09ed762aad52205e4260159fc71c369584004cd9) using the [diff from `v4.1.0`](https://github.com/FreetimeMaker/Freetime-Core/compare/b97382d07475c4a35bf4a40c4ee7c5223f855c6b...09ed762aad52205e4260159fc71c369584004cd9). The Windows and JavaScript ports have separate source histories; no remotes were fetched.

Static inspection only: no Gradle/build/test tasks, device or desktop execution, live API requests, artifact resolution/downloads, CI execution or network publication. Upstream-reported build and release results were not independently verified. Source coordinates, staging logic and documentation changes do not establish Maven/JitPack availability, corrected hosted metadata or runtime compatibility.
