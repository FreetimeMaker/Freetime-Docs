# Troubleshooting

These checks follow the reviewed 4.0.2 source. Expected results below are diagnostic targets, not claims that builds, installations or public artifact requests were executed during this review. Run shell commands from the Freetime Core checkout unless noted.

## Gradle fails before compilation

**Check:** inspect the wrapper, daemon requirement and SDK path without starting a build:

```bash
java -version
cat gradle/wrapper/gradle-wrapper.properties
cat gradle/gradle-daemon-jvm.properties
cat local.properties
```

**Expected:** the wrapper points to `gradle-9.9.2-bin.zip`; the criteria file requests `toolchainVersion=25`; Android SDK 37 is installed and the SDK path is configured. A missing `local.properties` is not itself an error if the SDK is configured through the environment. The launcher JDK shown by `java -version` is not necessarily the daemon JDK selected by Gradle.

**Fix:** make JDK 25 available to the daemon/toolchain resolver and configure the SDK in Android Studio or a local, untracked `sdk.dir` entry. Java output target 17 does not mean the daemon should run on JDK 17. Use the checked-in wrapper, not a system Gradle installation.

## A consumer cannot resolve a library

**Check:** compare repository, root artifact names and variant metadata with [Getting Started](./getting-started.md). The source rejects the legacy remote uploader; 4.0.2 public availability is not verified. The root README no longer carries its old 4.0.0 warning, while the Notifications guide retains the historical incomplete-upload notice. Neither observation verifies repaired or republished artifacts.

**Expected:** a usable KMP publication includes `.module` metadata and both Android/desktop artifacts, not just a POM/root JAR. Android/desktop selection comes from the root coordinate, not a separately named target package.

**Fix:** use local projects/sample until a complete release is verified. Keep Gradle Module Metadata enabled and align module versions. Do not fall back to unsupported 4.0.0, add publisher credentials to public consumers, or interpret a working local sample as proof of Maven availability.

## Notifications are silent or delayed

**Check:** await initialization, inspect `checkNow(context).failures` from a coroutine, and check app-wide permission, each category/channel and persistent category overrides. Verify that update sources describe the installed app and contain a newer comparable version.

**Expected:** the first successful check is silent by default. GitHub changelogs require a newer release with a nonblank body; F-Droid has no changelog alerts. `requestCheck` only queues best-effort work. Periodic checks default to six hours and can be delayed by Android.

**Fix:** let the host Activity request Android 13+ permission after user opt-in, supply a valid host icon and localized channels, and handle reported source failures/rate limits without aggressive retries. Use suspending `checkNow` for a foreground check, not a promise of a posted notification. Do not clear app data to bypass intentional deduplication; `stop` retains history and overrides. See [Notifications](./modules.md#modules-notifications).

## The sample does not install or open

**Check:** after a successful sample build:

```bash
adb devices
ls Sample/androidApp/build/outputs/apk/debug/
adb shell am start -n com.freetime.sample/.MainActivity
```

**Expected:** one authorized target marked `device`, a debug APK, and the sample activity opening on API 24+. See the [first-success checkpoints](./getting-started.md#getting-started-local-sample-targets).

**Fix:** start or authorize the device, select a target with adb's `-s` option if several are attached, and install the actual APK filename. If installation reports an incompatible signing certificate, use a separate emulator or back up data before uninstalling the older app; do not clear data as a first diagnostic step.

## Old components are unresolved, or the theme draws no navigation

**Check:** compare imports and calls against `Design/src/commonMain/kotlin/com/freetime/design/Theme.kt` and `Sample/src/commonMain/kotlin/com/freetime/sample/SampleApp.kt`.

**Expected:** `AppTheme` wraps host-owned composables. It does not create navigation, a preferences controller or a `FreetimeApp` shell.

**Fix:** replace removed API usage with Material 3 components and explicit host state. Start with the minimal text example in [Getting Started](./getting-started.md), then follow [Design & Liquid Glass](./design.md) for the backdrop root and floating bar. Glass is deliberately limited to floating bottom navigation; flat cards and dialogs are not a rendering failure.

## A saved preference does not update the visible UI

**Check:** inspect the value returned by `FreetimePreferences.from(context).read()` and the state actually passed to `AppTheme`. Verify that reads and writes use the same preferences name.

**Expected:** the preference store exposes `read()`, `update { ... }` and `reset()`, not an observable UI controller. Stored accessibility flags do not automatically affect every component.

**Fix:** keep observable state in the host, update it after preference changes, and map stored modes and flags into theme/component arguments. Do not reset all preferences just to force recomposition.

## Desktop integrations fail or polling stops after exit

**Check:** distinguish desktop compilation from GUI execution. Inspect returned browser/wallet/clipboard failures, AWT tray support, the private notification storage directory and whether `initialize()`/`resume()` ran after startup.

**Expected:** desktop has no Material You, embedded browser engine or OS background notification scheduler. The Context-free browser facade is desktop-capable, but Android shared UI must use the remembered launcher. A desktop process that has exited cannot keep polling.

**Fix:** run GUI integrations in a supported graphical session, show returned failures to the user, use one notification instance per directory and call suspending `shutdown()` on UI teardown. Do not call blocking `close()` on the AWT event thread or promise delivery while the app is closed.

Source check **2026-12-02**: [root README](https://github.com/FreetimeMaker/Freetime-Core/blob/06a4b7523cf087659b1c727a3464da376fea27a6/README.md), [Notifications guide](https://github.com/FreetimeMaker/Freetime-Core/blob/06a4b7523cf087659b1c727a3464da376fea27a6/Notifications/README.md) and [publication tasks](https://github.com/FreetimeMaker/Freetime-Core/blob/06a4b7523cf087659b1c727a3464da376fea27a6/build.gradle.kts). Diagnostic commands were not run; see the [review limits](./index.md#freetime-core-source-review).
