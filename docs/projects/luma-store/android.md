# Android client

The Luma Store Android application is the native mobile store client. The inspected source declares **4.4.3** (version code **33**). See the [F-Droid repository guide](../repositories/f-droid.md#f-droid-apps-in-the-main-repository) for the separately checked package index.

Source code: [Luma-Store-Android at `a9936572f7749dccbd188f2098f5d3510a088256`](https://github.com/FreetimeMaker/Luma-Store-Android/tree/a9936572f7749dccbd188f2098f5d3510a088256), a clean local checkout reviewed on **2026-11-30**. The earlier documented pin was [`4ea4c29121531d7b1e9e1296888d175674c98d2a`](https://github.com/FreetimeMaker/Luma-Store-Android/tree/4ea4c29121531d7b1e9e1296888d175674c98d2a), whose only delta was removal of the JitPack group filter. See [review scope](./index.md#luma-store-source-review).

## Platform

- Application ID: `com.freetime.lumastore`
- Minimum SDK: 24
- Compile SDK: 37, minor API level 2; target SDK: 37
- Kotlin: 2.4.21
- Android Gradle Plugin: 9.5.3
- Compose BOM: 2026.11.01
- Freetime Core: **4.0.2**

## UI

The Compose client depends on Freetime Core/Design 4.0.2. Source configuration is not a visual validation of the running interface; no device or emulator was used in this review.

## Discover and app details

Discover supports trending, recommended, recently viewed, new and updated collections. Users can open complete collection views, use advanced filtering and sorting, and see ratings and download metrics.

App details include developer information, ratings, downloads, update information and developer funding methods.

## Developer area

The Android developer experience includes:

- public developer profiles, avatars and verified status
- profile and funding management
- developer donation links and supported cryptocurrency networks
- per-app download analytics for today, this month, this year and lifetime, where data is available
- profile image selection and Supabase Storage upload
- developer notifications

Authentication and developer metadata use Supabase. **Download analytics for published apps** lists the signed-in developer’s non-archived store apps, including apps without a linked submission. Counts come from `get_my_luma_download_stats`. Zero is a valid count; missing periods are not shown as zero. Dashboard totals are shown only when every listed app has a value for that metric. The UI distinguishes an empty published-app list from a load failure and offers retry on failure.

**Submissions** is separate. Android still displays submission details, review information, scans and available artifact metadata, but no longer offers editing/resubmission, artifact addition/removal or platform metadata editing. The removal action remains for Draft, Rejected and Changes Requested submissions; Approved entries offer archival. Use the [website dashboard](./developer-dashboard.md) to edit and resubmit.

## Sources and updates

The default enabled catalog is `https://api.free-time.me/v2/lumastore/apps?platform=android`. Built-in Freetime F-Droid, F-Droid and IzzyOnDroid sources are optional and disabled by default. The repository layer also supports custom sources, search, installed-app management and update workflows.

APK installation is handled by the platform integration in `install/ApkInstaller.kt`. Developer notification synchronization uses Android `JobService` (`NotificationSyncJobService`), not WorkManager. A saved developer session is required to load dashboard notifications.

Eligible operations can fall back to Supabase during an API outage. Android 4.4.3 recognizes HTTP 402 as disabled hosting when `X-Vercel-Error` is `DEPLOYMENT_DISABLED` or the body contains that marker on its own line. An ordinary 402 or an authorization failure does not qualify; see [Troubleshooting](./troubleshooting.md).

## Build dependencies

The wrapper selects Gradle **9.9.3**, and daemon criteria request JDK **21**. Ktor is **3.6.2** and the Kotlin serialization library is **1.13.0**. In the current pin, `settings.gradle.kts` declares `https://jitpack.io` as a Maven repository without a `content`/`includeGroup(...)` filter; commit [`a9936572f7749dccbd188f2098f5d3510a088256` “Remove JitPack Group Filter”](https://github.com/FreetimeMaker/Luma-Store-Android/commit/a9936572f7749dccbd188f2098f5d3510a088256) removed the filter that restricted JitPack to `com.github.FreetimeMaker.Freetime-Core` at the earlier pin. No Freetime Maven repository is configured in this checkout. The app uses `Core`, `Design` and `FreetimeWarn` from that group at **4.0.2**; `Notifications` is declared in the catalog but is not a direct app dependency. The [component metadata rule](https://github.com/FreetimeMaker/Luma-Store-Android/blob/a9936572f7749dccbd188f2098f5d3510a088256/settings.gradle.kts) covers Core, Design, Browser, Donations, FreetimeWarn and Notifications, but does not add them as dependencies. For version 4.0.2 only, it replaces files in `androidApiElements-published` and `androidRuntimeElements-published` with `<module>-4.0.2-android.aar`. Dependency resolution/publication was not tested. JDK 21 is the daemon requirement; the app's Java source/target compatibility is separately set to Java 11.

## Release CI

The release workflow uses Android Build Tools 35.0.0 to align the APK for 16 KiB page boundaries before signing, then verifies the signature and alignment. A separate step scans and attempts an unsigned test build of the checked-out commit in the official F-Droid buildserver image, with pinned `fdroidserver` tooling and no signing keystore in the container. This is a CI check, not proof of reproducibility against a published APK or of F-Droid acceptance.

## Build

```bash
./gradlew assembleDebug
```

The build requires a compatible Android SDK/JDK and the repository's Gradle configuration. No Android build or device installation was executed for this documentation update; the command above is a build instruction, not a validation result.
