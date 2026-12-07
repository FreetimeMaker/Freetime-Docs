---
title: Windows port
---

# Windows port

Freetime Core for Windows is a native C#/WinUI 3 library based on Kotlin SDK 4.1.0. It is separate from the original [desktop JVM target](./getting-started.md#getting-started-local-sample-targets): it does not require Java, and it is not a port of Compose or Material You.

## What it implements

- **Core and Design:** app metadata, JSON preferences, Fluent theme binding and Acrylic floating navigation with accessibility fallbacks. The host owns app-private storage and UI lifecycle. Compose templates and glass shaders are not ported.
- **Browser and Donations:** external browser or host callback routing, optional embedded WebView2 (requires its runtime; JavaScript is off by default), plus donation UI, clipboard and wallet actions. The host supplies QR rendering.
- **Store and Games:** read-only Luma Store catalog, app details and ratings; game-service contracts backed by the host's own implementation and authentication. No installer or game backend is bundled.
- **Notifications:** in-process polling with Windows app notifications or injected delivery. The host registers for native notification delivery and handles activation. Polling stops when the process exits; optional F-Droid metadata is not a Windows update feed.
- **Updater:** checks host-provided Windows release metadata and package identity. It does not download or install updates; Luma Store Android versions and APK links do not determine Windows updates.

`FreetimeWarn` is not included.

## Build target and package

The [project file](https://github.com/FreetimeMaker/Freetime-Core-Windows/blob/3f657254b4e04b30a4e11713e0c2214572eb1f2b/Freetime-Core-Windows.csproj) targets `net10.0-windows10.0.26100.0`, declares a minimum platform version of `10.0.17763.0`, and references Windows App SDK `2.7.0`. The minimum is a project setting, not a verified runtime compatibility floor. Use a Windows build environment with the .NET 10 SDK and a compatible WinUI 3 host; the host configures Windows App Runtime deployment.

The NuGet identity is `Freetime.Core.Windows` **1.0.0**. The source route is to reference the project or pack it locally:

```sh
dotnet pack Freetime-Core-Windows.csproj -c Release -o Output/nuget
```

Point NuGet at `Output/nuget` for the local package, or use a feed only after confirming it hosts the package. The local `v1.0.0` tag and package metadata do not verify publication to NuGet.org.

## Source review

Reviewed local HEAD [`3f657254`](https://github.com/FreetimeMaker/Freetime-Core-Windows/tree/3f657254b4e04b30a4e11713e0c2214572eb1f2b) on **2026-12-07**. The latest commit renames the `0.0.0` npm tooling manifest and lockfile to `freetime-core`; it does not change the .NET package identity or replace the [JavaScript port](./javascript.md). The preceding commit updates NuGet installation documentation. No build, package resolution, or runtime checks were performed.
