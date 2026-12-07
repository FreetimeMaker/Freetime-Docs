---
title: JavaScript port
---

# JavaScript port

The separate `Freetime-Core-NPM` checkout ports Kotlin SDK 4.1.0 to dependency-free JavaScript ES modules. The package manifest declares `freetime-core` **1.0.0**. It is not a Kotlin/JS build of the original SDK.

## Runtime and platform scope

- **Node.js 22+:** the Node entry point adds synchronous JSON-file preferences; the parent directory must exist, and concurrent processes are not coordinated.
- **Browsers:** the portable entry point contains no Node built-ins. Browser-aware bundlers select it automatically; native ESM can map `freetime-core` to `index.js`. Preferences default to memory unless you supply storage such as `webPreferencesStorage(window.localStorage)`. Store requests need Fetch and Web Streams, and live requests depend on server CORS policy.
- **Electron:** use the portable entry point in the renderer and the Node entry point in the main process. Desktop notification delivery needs a host adapter.

## What it implements

- **Core and Design:** results, SDK metadata, preferences and theme selection. `registerFreetimeComponents()` adds browser theme, surface and floating navigation elements. Glass defaults to navigation; content surfaces opt in. These elements do not reproduce all Compose components or templates.
- **Browser, Donations and FreetimeWarn:** URL validation and host-supplied routing; donation links, wallet URIs and QR payloads; warning visibility and acknowledgement state. The host owns browser launches, clipboard, wallet handling, QR rendering and warning UI. Warning persistence requires a supplied store.
- **Store, Updater and Games:** read-only public Store data, Android version-code checks (JavaScript safe integers), and game services delegated to a host backend. No APK download, installer, authentication service or game server is bundled.
- **Notifications:** GitHub, F-Droid and developer blog feeds, a process/page-bound poller and browser or host-supplied delivery. The first successful check is silent by default. A service-worker registration can display browser notifications but does not keep the polling timer running after the page exits. Permissions, secure context and CORS still apply.

## Source versus npm publication

For local browser integration, load `index.js` with its `src/` directory intact. For package-based integration, use `freetime-core` in imports once the package is available to your project, for example from a local tarball produced with `npm pack`. The manifest's version and exports are not evidence that `freetime-core@1.0.0` is available on the public npm registry.

Reviewed local HEAD [`ae62a07`](https://github.com/FreetimeMaker/Freetime-Core-NPM/tree/ae62a07cedc26269a5169cb89e47994c24a88b3b) on **2026-12-07**. That commit adds the port, including separate Node and portable exports, notification polling and Web Components. No tests, registry checks or JavaScript application runs were performed.
