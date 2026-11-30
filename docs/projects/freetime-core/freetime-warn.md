# FreetimeWarn

**Available since Freetime Core 1.11.0.**

`FreetimeWarn` is a Kotlin and Compose Multiplatform warning library in Freetime Core. It is inspired by the idea of FreeDroidWarn, but uses Material 3 directly for its UI and deliberately keeps the warning mechanism separate from policy-specific text.

## Dependency

```kotlin
implementation("com.freetime:FreetimeWarn:4.0.2")
```

This is the intended 4.0.2 coordinate after complete publication, not a verified download.

Add [`https://repo.free-time.me/maven/`](../repositories/maven-gradle.md) as described in [Getting Started](./getting-started.md). The current UI uses Material 3 directly, not the removed Freetime-prefixed Design components.

## Required app name

Examples run inside a composable and use `com.freetime.warn` APIs. Replace `1L` with the installed host version code (Android may use `BuildConfig.VERSION_CODE.toLong()`); desktop hosts supply their own stable code. The shared overload resolves `rememberWarningPreferences()` by platform. Android also retains an explicit `context` overload.

Every integration must explicitly provide the user-facing application name:

```kotlin
val warning = rememberFreetimeWarnState(
    appName = "GeoWeather",
    versionCode = 1L,
)
```

`appName` has no default value, so omitting it is a Kotlin compile-time error. A blank runtime value is also rejected with `require`.

This requirement keeps the shared warning reusable while making the final notice identify the integrating app.

## Basic usage

```kotlin
val warning = rememberFreetimeWarnState(
    appName = "GeoWeather",
    versionCode = 1L,
)

FreetimeWarn(
    state = warning,
    onLearnMore = {
        // Open the current information page with the app's browser flow.
    },
)
```

`FreetimeWarn` is the convenience composable. It wires the state's visibility, acknowledgement and dismiss behavior to `FreetimeWarnDialog`.

## Display frequency

`FreetimeWarnFrequency` supports three modes:

| Mode               | Behavior                                                                          |
| ------------------ | --------------------------------------------------------------------------------- |
| `ONCE`             | Shows until acknowledged, then stores the acknowledgement for this app/warning ID |
| `ONCE_PER_VERSION` | Default; shows once for every supplied app version code                           |
| `ALWAYS`           | Does not persist acknowledgement; the host controls when the warning is shown     |

Example:

```kotlin
val warning = rememberFreetimeWarnState(
    appName = "Luma Store",
    versionCode = 1L,
    frequency = FreetimeWarnFrequency.ONCE,
)
```

## Warning IDs

The default warning ID is `android-distribution-notice`. Apps can provide a different `warningId` when they need independent acknowledgement state for another notice:

```kotlin
val warning = rememberFreetimeWarnState(
    appName = "GeoWeather",
    versionCode = 1L,
    warningId = "my-second-notice",
)
```

The persisted key combines the warning ID with the application name.

## State API

`FreetimeWarnState` exposes:

```kotlin
warning.visible
warning.show()
warning.dismiss()
warning.acknowledge()
warning.reset()
```

`acknowledge()` writes the appropriate persistent state for `ONCE` and `ONCE_PER_VERSION`, then hides the dialog. `reset()` removes the stored acknowledgement and makes the warning visible again.

Android persistence uses private SharedPreferences named `freetime_warn`; desktop uses Java Preferences. For isolation or testing, pass an app-owned `WarningPreferences` implementation. Storage failures propagate rather than silently marking acknowledgement as saved. Dismissing only hides the current dialog; it does not acknowledge it.

## Custom content

Warning wording is configurable through `FreetimeWarnContent`:

```kotlin
val content = FreetimeWarnContent(
    title = "Distribution notice",
    message = { appName ->
        "Current information affecting $appName."
    },
    detailsLabel = "Learn more",
    acknowledgeLabel = "I understand",
)

FreetimeWarn(
    state = warning,
    content = content,
)
```

The message receives the mandatory app name, so custom copy can identify the application without duplicating configuration.

## Direct dialog API

Apps that already own their own state can use `FreetimeWarnDialog` directly:

```kotlin
FreetimeWarnDialog(
    appName = "GeoWeather",
    visible = showWarning,
    onAcknowledge = { showWarning = false },
    onDismissRequest = { showWarning = false },
    onLearnMore = { openInfoPage() },
)
```

The direct dialog API also requires a non-blank `appName`.

## Material 3 presentation

The dialog uses Material 3 `AlertDialog`, `Text`, `TextButton` and `MaterialTheme`. It inherits the host's Material theme and does not use Liquid Glass. Navigation glass is a separate Design-module feature.

## Browser independence

`onLearnMore` is a callback rather than a hard-coded URL opener. The host app can therefore use Freetime Browser, an external browser, an in-app browser or its own navigation flow.

## Keeping warning text current

FreetimeWarn intentionally does not make persistence/UI depend on one permanent policy statement. Platform and distribution requirements can change over time. Apps should keep their user-facing warning text and Learn more destination current for the information they intend to communicate.

[Shared warning API](https://github.com/FreetimeMaker/Freetime-Core/blob/1d064fa4a515ed331a52df723a5544907d5a4f10/FreetimeWarn/src/commonMain/kotlin/com/freetime/warn/FreetimeWarn.kt) · [Integration setup](./getting-started.md)

Source check **2026-11-30** at the revision linked above. Examples and persistence contracts were inspected statically, not compiled or exercised; dependency hosting was not checked. See the [review limits](./index.md#freetime-core-source-review).
