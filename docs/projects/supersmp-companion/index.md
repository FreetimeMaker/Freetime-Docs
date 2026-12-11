---
title: SuperSMP Companion
---

# SuperSMP Companion

An unofficial Android companion for the SuperSMP community.

[Get started](./getting-started.md) · [Source code](https://github.com/FreetimeMaker/SuperSMP-Companion-App)

SuperSMP Companion is a free, open-source **unofficial** Android companion for the SuperSMP Minecraft server. It is not affiliated with or endorsed by the server.

## Verified source baseline

| Setting | Inspected value |
| --- | --- |
| App version | **2.0.1** (code **23**) |
| Platform / package | Android API 26+ / `com.freetime.ssmpc` |
| Compile / target SDK | 37.2 / 37 |
| Gradle daemon / bytecode | JDK 21 / JVM 17 |
| Kotlin / AGP / KSP | 2.5.0 / 9.5.3 / **2.3.15** |
| Freetime libraries | **4.2.0**, six JitPack modules including Notifications |

Evidence: [version catalog](https://github.com/FreetimeMaker/SuperSMP-Companion-App/blob/915814c24fbbeea8d4297111af70a14715529a7a/gradle/libs.versions.toml) · [Android build](https://github.com/FreetimeMaker/SuperSMP-Companion-App/blob/915814c24fbbeea8d4297111af70a14715529a7a/app/build.gradle.kts) · [daemon criteria](https://github.com/FreetimeMaker/SuperSMP-Companion-App/blob/915814c24fbbeea8d4297111af70a14715529a7a/gradle/gradle-daemon-jvm.properties).

These values describe the reviewed source, not the latest distributed release.

## Choose your route

- [Getting Started](./getting-started.md): build/install and save a local coordinate, independently of remote services.
- [Development](./development.md): build targets, UI/data boundaries and a source-backed API example.
- [Troubleshooting](./troubleshooting.md): distinguish WebView, status API, Room and build failures.

## Features present in source

- home screen with server status retrieved through the mcsrvstat.us API
- voting-platform links and community links
- embedded official shop at `https://store.supersmp.fun`
- embedded map at `https://map.supersmp.fun/`
- server-command reference screen
- locally saved coordinates with name, X/Y/Z, dimension and description, backed by Room
- settings, changelog and donation screens
- Expressive Material 3 theming and Compose bottom navigation
- opt-in delivery of app update and release-note notifications

::: callout info "Remote service availability"
Shop, map and voting pages are remote services, not native implementations of those services. Their availability depends on the upstream sites.
:::

## Android stack

Compose/Material 3 and Navigation Compose render the app. Ktor/OkHttp with Kotlin serialization retrieves status; Room stores coordinates. The build retains WorkManager; that dependency alone does not establish background server-status polling. Release notifications are separate and configured in `SuperSMPApplication.onCreate()`.

Core, Design, Browser, Donations, FreetimeWarn and Notifications use version `4.2.0` (no `v` prefix) under `com.github.FreetimeMaker.Freetime-Core` from [JitPack](https://jitpack.io/).

## Distribution

The README links to [GitHub Releases](https://github.com/FreetimeMaker/SuperSMP-Companion-App/releases/latest), [F-Droid](https://f-droid.org/packages/com.freetime.ssmpc), OpenAPK and GitHub Store. The separate [Freetime F-Droid index](../repositories/f-droid.md) lists `2.0.2` (code `24`) and `2.0.1` (code `23`). The newer indexed version is not the version declared by this checkout, and neither listing verifies a hosted download.

## Maintained next steps

- **Use:** complete the [local coordinate exercise](./getting-started.md#getting-started-build-and-save-a-first-coordinate) before testing remote status, map or shop.
- **Develop:** preserve saved coordinates while diagnosing Room/input errors; handle status API failures separately from WebViews.
- **Enable release alerts:** use [App notifications](./getting-started.md#getting-started-enable-release-notifications) in Settings.

## Source review

The clean local `../SuperSMP-Companion-App` checkout is at [`915814c`](https://github.com/FreetimeMaker/SuperSMP-Companion-App/tree/915814c24fbbeea8d4297111af70a14715529a7a). Its configured fetch and push origin is `https://github.com/FreetimeMaker/SuperSMP-Companion-App.git`. No remote fetch was performed.

The [November 30 pin](https://github.com/FreetimeMaker/SuperSMP-Companion-App/tree/db5e57408f608e7f1aaf51479d8201271eace4f0) documented the former `4.0.2` rule. HEAD uses Freetime `4.2.0` and applies the filename correction to that version. The app still declares `2.0.1` (code `23`); the intervening release CI change adds an F-Droid reproducibility gate, not a version bump.

This was a static, read-only source review. No dependency resolution, builds/tests, device runs, live feed or API checks, release downloads, or notification delivery tests were performed. Dependency declarations and metadata overrides do not establish artifact availability or runtime compatibility.
