# Modules

Freetime Core **4.2.0** provides nine selectable Android/desktop JVM libraries. Use case-sensitive `com.freetime:<Module>:4.2.0` coordinates only after complete publication is verified; for now prefer the local sample. [Getting Started](./getting-started.md) covers repositories and KMP metadata.

| Module | Android | Desktop JVM |
| --- | --- | --- |
| `Core` | SharedPreferences and Android helpers | Java Preferences; no Context helper |
| `Design` | Shared Compose UI; Material You on API 31+ | Shared UI with regular color schemes |
| `Browser` | WebView and Context-bound intents | External browser action, not embedded HTML |
| `Donations` | Clipboard and wallet intents | AWT clipboard/registered URI handlers |
| `FreetimeWarn` | Shared UI; SharedPreferences | Shared UI; Java Preferences |
| `Notifications` | WorkManager, DataStore, native channels | In-process polling, atomic JSON, AWT tray |
| `Store` | Public HTTPS catalog, app details and ratings | Same public catalog API |
| `Updater` | Compare an Android release with the installed app | Compare Android releases with explicit installed-version inputs |
| `Games` | Shared game service API; host provides backend | Same backend contract |

## Core

Shared models, result types, SDK metadata, Android helpers and persisted preferences. `FreetimePreferences` stores theme/browser modes, automatic light/dark hours, accessibility flags and the floating-navigation glass setting in SharedPreferences. Applications own the UI state that consumes those values.

`FreetimeDiagnostics.createReport()` returns a local text report with SDK version, Android/Desktop target and statuses for nine built-in modules. Statuses are host assertions (`Available`, `Unavailable` or `Unknown`), not health probes; omitted modules are `Unknown`. Generate on explicit request and let users review before host-controlled export. The SDK does not inspect the device, persist, or transmit the report. See the [diagnostics API](https://github.com/FreetimeMaker/Freetime-Core/blob/09ed762aad52205e4260159fc71c369584004cd9/Core/README.md#manual-privacy-limited-diagnostics).

## Design

The UI foundation is **Material 3 Expressive + Material You**, not a separate Freetime component framework. Use AndroidX Material 3 components directly.

`AppTheme` supplies expressive motion, dynamic colors on Android 12+, regular schemes on older devices and five theme modes. `FloatingBottomNavigationGlassRoot` and `FloatingBottomNavigationBar` provide the dedicated navigation-only glass treatment, with a Material fallback when disabled.

Originally introduced in 3.1.0, the current Design module includes classic Material 3 and Expressive templates in `com.freetime.design.templates.material3` and `com.freetime.design.templates.expressive`. They separate colors, typography, shapes and theme composition; optional Freetime adapters disable navigation glass. Material You is opt-in in the templates.

See [Design & Liquid Glass](./design.md).

## Browser

URL routing and reusable browser UI. Open externally with:

```kotlin
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.*
import com.freetime.browser.BrowserOptions
import com.freetime.browser.rememberBrowserLauncher

// Inside a composable, on either supported platform:
val browser = rememberBrowserLauncher()
var error by remember { mutableStateOf<String?>(null) }
TextButton(onClick = {
    browser.open(
        "https://example.org",
        BrowserOptions(allowedHosts = setOf("example.org")),
    ).onFailure { error = it.message ?: "Could not open browser" }
}) { Text("Open website") }
error?.let { Text(it) }
```

`BrowserMode.IN_APP` accepts a host callback returning whether it handled the URL; otherwise the permitted external fallback applies. Android also has `FreetimeBrowser.openExternal(context, url)`. The Context-free direct external call intentionally fails on Android: use the remembered launcher in shared UI. Android WebView JavaScript is opt-in; desktop screen content offers only an external-browser action.

`FreetimeBrowserScreen` shows WebView progress and main-document network, HTTP and certificate errors on Android. Subresource failures do not replace the page, and certificate errors cannot be bypassed. Stale callbacks are guarded, but Android cannot distinguish every same-URL attempt. Retry reloads a healthy view without clearing history or cookies; after renderer loss it creates a fresh view and cannot recover the old history. Toolbar and system Back consume web history when available. At the root, toolbar Close calls the host and system Back falls through.

**Open in browser** is an explicit, policy-checked action with launch failure feedback on both platforms, separate from automatic routing fallback. Android provider startup can still block the UI thread. See the [Browser source guide](https://github.com/FreetimeMaker/Freetime-Core/blob/09ed762aad52205e4260159fc71c369584004cd9/Browser/README.md#loading-errors-and-navigation) for callback and device-test limits.

## Donations

Reusable donation targets and Material 3 Compose UI for links and wallet addresses. The host controls URL opening, wallet handling, clipboard actions and QR payloads.

## FreetimeWarn

Reusable Material 3 warning dialogs with a required non-blank app name, configurable text and a host-controlled Learn more action. Supports `ONCE`, `ONCE_PER_VERSION` and `ALWAYS`; acknowledgements use private SharedPreferences on Android and Java Preferences on desktop.

See [FreetimeWarn](./freetime-warn.md) for state and dialog examples.

## Notifications

Introduced in 3.2.0, `com.freetime.notifications` exposes an API dependency on `Core` and uses coroutines with platform-specific storage/scheduling. Android uses WorkManager and Preferences DataStore. It polls public sources locally; it is not push delivery and requires no Firebase, UnifiedPush or Freetime account.

### Android initialization

Call the suspending `FreetimeNotifications.initialize` from an application-owned coroutine, with normal host error handling, not `runBlocking` on the main thread. This fragment assumes `context` is the host application context and the host defines the icon resource:

```kotlin
import com.freetime.notifications.FreetimeNotifications

// Inside an application-owned coroutine:
FreetimeNotifications.initialize(context) {
    smallIcon = R.drawable.ic_stat_notification
    checkIntervalMinutes = 360
    notifyOnFirstCheck = false
    maxNotificationsPerCheck = 5
    github(owner = "your-owner", repository = "your-app")
    // Alternative update source: fdroid(packageName = context.packageName)
    developerMessages("Android", "Releases")
}
```

Use repositories/packages for the **installed host app**, not an unrelated app to monitor. The library does not verify repository ownership. Supply a valid app-owned drawable/mipmap small icon. The host must meet WorkManager initialization requirements and request `POST_NOTIFICATIONS` from its Activity on Android 13+; the library declares permissions but never prompts. `hasPermission(context)` checks runtime/app-wide permission, not each channel.

### Desktop lifecycle

Create `DesktopFreetimeNotifications` in `desktopMain` with an app-private storage directory, installed version name/code and app name. Use exactly one instance per directory. Call suspending `initialize { ... }` or `resume()` from the host coroutine scope after startup. `resume()` returns false if no configuration exists.

Desktop uses atomic JSON storage and AWT tray delivery, not WorkManager or native Android channels. It only polls while the process runs; it cannot deliver after exit. Check tray availability with `hasPermission()`. Use suspending `shutdown()` when closing a UI host; blocking `close()` is prohibited on the AWT event thread. Shutdown retains configuration for resume; `stop()` clears configuration but retains seen IDs/category choices.

### Sources and delivery rules

- `github(owner, repository, includePrereleases = false)` reads public GitHub releases, excluding drafts and, by default, prereleases. Numeric/semver-style tags are compared with the installed `versionName`; equal, older or unorderable versions do not alert. A newer release can also produce a separate `CHANGELOGS` alert if its body is nonblank.
- `fdroid(packageName, apiUrl = null)` compares the suggested version code, or highest code when no suggestion exists, with the installed host's long version code. It produces update alerts only, not changelogs. Custom HTTPS per-package APIs, raw `index-v1.json` and `index-v1.jar` are supported. Signatures are not validated; no APK is downloaded or installed.
- `developerMessages(vararg categories)` reads `https://api.free-time.me/v2/blog/posts`. Filters require **all** requested categories, case-insensitively; no categories means all posts. Full text is fetched only for pending deliveries, with a headline fallback on detail-fetch failure. This is a public content API, not a push backend.

`UPDATES`, `CHANGELOGS` and `DEVELOPER_MESSAGES` have independent channels and deduplication. Configure localized `NotificationChannelOptions` through `category(...)`; Android permission, channel settings and user choices remain authoritative. Existing channel importance cannot be changed by reinitializing.

### Checks and persistent controls

- `initialize` saves configuration, creates channels, schedules periodic work and queues an initial best-effort check; it does not wait for a foreground HTTP result.
- Suspending `checkNow(context)` performs a foreground HTTP check on `Dispatchers.IO`, serialized with background checks. `NotificationCheckResult` contains `checkedSources`, `postedNotifications`, per-source `failures` and `permissionGranted`. Source failures do not stop other sources; storage/configuration errors can still throw and cancellation propagates.
- Non-suspending `requestCheck(context)` replaces queued one-time check work with a connectivity-constrained request; it is not an immediate-delivery guarantee.
- Suspending `setCategoryEnabled(context, category, enabled)` and `isCategoryEnabled(context, category)` manage persistent user overrides that survive later initialization. Disabling also cancels that category's posted notifications.
- Suspending `stop(context)` clears configuration, cancels scheduled/queued work and invalidates active checks. It retains seen IDs and category overrides; reinitialization is not a history reset.

Periodic polling defaults to six hours, with a 15-minute minimum, and Android can delay execution. DataStore persists configuration and up to 500 seen IDs per source/category. The first successful check is a silent baseline by default, even for an empty feed; failed fetches do not establish it. Permission/channel-blocked or posting-limit-deferred entries remain pending after that baseline. This bounded history is not a complete archive.

Requests require HTTPS without embedded credentials. Public services receive ordinary network requests and the device's public IP; unauthenticated GitHub rate limits apply. No tracking token is needed. Inspect `failures` instead of interpreting an empty notification tray as proof of no new content. See the pinned [upstream integration guide](https://github.com/FreetimeMaker/Freetime-Core/blob/09ed762aad52205e4260159fc71c369584004cd9/Notifications/README.md) for full configuration and networking limits.

## Sample

`:Sample` contains the shared Compose module catalog and the desktop entry point; `:Sample-android` is the Android application host. Neither is a published library dependency.

## Store

`LumaStoreClient` reads public catalog data from `api.free-time.me` without a Luma Store installation, account or API key. Use `listApps()` to find entries and pass the returned Store ID, not the Android package name, to `getApp()` or `getRating()`. The Android library supplies `INTERNET`. Calls run on an I/O dispatcher; the host handles `LumaStoreHttpException`, network failures and invalid responses. The client does not cache, retry, download or install. See the pinned [Store guide](https://github.com/FreetimeMaker/Freetime-Core/blob/09ed762aad52205e4260159fc71c369584004cd9/Store/README.md).

## Updater

`LumaUpdater` uses `Store` to check Android release metadata. On Android, `checkInstalledApp(context, storeId)` reads the host app identity and version; shared or desktop code can pass explicit inputs to `check(storeId, packageName, installedVersionCode)`. This is not a desktop app updater. Results distinguish a newer version, up-to-date, package mismatch and missing version code. A newer release may not have a download URL. For another metadata source, supply an `AndroidReleaseSource` to `AppUpdater`. The host owns error handling and scheduling; the module does not download, verify or install packages. See the pinned [Updater guide](https://github.com/FreetimeMaker/Freetime-Core/blob/09ed762aad52205e4260159fc71c369584004cd9/Updater/README.md).

## Games

`LumaGames(backend).forGame(gameId)` binds a `GameServices` instance for achievements, revisioned saves, currency, analytics, an in-game inbox, Live Ops, external player links and leaderboards. The host implements `GamesBackend` and `GameServices`; the library ships no HTTP adapter or player-data store. Game binding is not an authorization boundary: enforce game/player authorization and validate writes on the server. Inbox messages are fetched in-app, not delivered as OS push notifications. See the pinned [Games guide](https://github.com/FreetimeMaker/Freetime-Core/blob/09ed762aad52205e4260159fc71c369584004cd9/Games/README.md) and [self-hosted backend contract](https://github.com/FreetimeMaker/Freetime-Core/blob/09ed762aad52205e4260159fc71c369584004cd9/Games/BACKEND.md).

## Independence

No module requires a Freetime account or Luma Store installation. Apps can adopt only the modules they need. Notifications needs network access to its configured public sources; its optional developer-message source defaults to the Freetime blog API, not a notification backend.

Source check **2026-12-11**: [module/platform guide](https://github.com/FreetimeMaker/Freetime-Core/blob/09ed762aad52205e4260159fc71c369584004cd9/README.md). Platform capabilities and examples describe source contracts, not tested runtime behavior or verified downloads; see the [review limits](./index.md#freetime-core-source-review).
