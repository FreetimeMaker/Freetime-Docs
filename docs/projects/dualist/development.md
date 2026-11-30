# Development

[Project overview](./index.md) · [Getting Started](./getting-started.md)

## Build from source

Use Android SDK platform 37.2 (`compileSdk` is `release(37)` with `minorApiLevel = 2`) and an IDE compatible with Android Gradle Plugin 9.5.3. The checkout uses Gradle 9.9.3, Kotlin 2.4.21 and KSP 2.3.14. `targetSdk` remains 37 and `minSdk` is 24. Its Gradle daemon criteria request JDK 25; app Java source and target compatibility are 17.

```sh
git clone https://github.com/FreetimeMaker/Dualist.git
cd Dualist
./gradlew :app:assembleDebug
```

On Windows use `gradlew.bat :app:assembleDebug`. The build declares Freetime 4.0.2 modules (`Core`, `Design`, `Browser`, `Donations`, `FreetimeWarn`, `Notifications`) under `com.github.FreetimeMaker.Freetime-Core` from `https://jitpack.io`; the repository content filter is limited to that group, and `https://repo.free-time.me/maven/` is no longer configured in this checkout. A version-scoped rule in `settings.gradle.kts` replaces the published Android variants of all six modules with `<module>-4.0.2-android.aar`. The catalog also moves the Compose BOM to 2026.11.01, Material 3 to 1.5.0, lifecycle artifacts to 2.11.1 and Navigation 3 to 1.2.2. If resolution fails, check the JitPack endpoint, coordinates and metadata rule before changing the pin; other apps use different versions or repositories. These are source declarations, not verified artifact availability or a successful build.

## Code layout

- `MainActivity.kt` starts the edge-to-edge Compose UI. `ui/DualistApp.kt` hosts the adaptive list-detail scaffold.
- `ui/screens/` contains task-list and task-detail screens. The list launches Android document pickers for JSON export and import.
- `ui/viewmodel/TaskViewModel.kt` exposes task results through a `StateFlow` and handles task changes and JSON I/O.
- `data/` contains the Room entity, DAO, database and repository. Room schema version 2 uses destructive fallback if no migration path is available. Back up tasks before testing schema upgrades.
- `reminder/ReminderReceiver.kt` and the view model contain local alarm/notification code. The inspected task UI does not call the scheduling method, so its presence does not establish a usable reminder feature.

## Test changes

Run `./gradlew :app:testDebugUnitTest` for local tests. For instrumentation, connect an emulator or device and run `./gradlew :app:connectedDebugAndroidTest`. For changes to storage or file handling, manually check task persistence, filtered export, repeated import and behavior on small and wide windows. These commands and checks were not executed during the documentation review.
