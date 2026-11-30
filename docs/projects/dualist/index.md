---
title: Dualist
---

# Dualist

Dualist is an offline-first Android to-do list. Tasks are stored locally in Room, and the Material 3 interface uses an adaptive list-detail layout for different window sizes.

[Getting Started](./getting-started.md) · [Development](./development.md) · [Source code](https://github.com/FreetimeMaker/Dualist)

## What you can do

- Create tasks with a title, description and category, mark them complete, or delete them.
- Search by title, description or category. Incomplete tasks appear first, with newer entries first within each completion state.
- Export tasks as JSON and import them through Android's document picker. Import adds copies rather than replacing or merging existing tasks.

Core task management does not require an account or network connection. Android backup is enabled in the app manifest; local storage does not mean system backups are disabled.

## Version and distribution

The inspected source declares **1.1.8** (version code **10**), package `com.freetime.dualist`, and Android 7.0 (API 24) or newer. See the [F-Droid repository guide](../repositories/f-droid.md) for indexed versions and anti-feature declarations. The project is licensed under Apache 2.0.

## Source review

On **2026-11-30**, reviewed the clean local `../Dualist` checkout at HEAD [`ff61d6a681794b106aa5df63d83b7338fc59bf2e`](https://github.com/FreetimeMaker/Dualist/tree/ff61d6a681794b106aa5df63d83b7338fc59bf2e). Its configured origin is `https://github.com/FreetimeMaker/Dualist.git`, and `git status --porcelain` was empty. No remote fetch was performed; local HEAD is not proof of the current remote HEAD, a published release or a deployed revision.

Compared the complete tracked diff against the prior reviewed pin [`899a0059bd98cce699fe495d78e4ab937432ed09`](https://github.com/FreetimeMaker/Dualist/tree/899a0059bd98cce699fe495d78e4ab937432ed09). The changes are limited to [Android build settings](https://github.com/FreetimeMaker/Dualist/blob/ff61d6a681794b106aa5df63d83b7338fc59bf2e/app/build.gradle.kts) (compile SDK now `release(37)` with `minorApiLevel = 2`), [the version catalog](https://github.com/FreetimeMaker/Dualist/blob/ff61d6a681794b106aa5df63d83b7338fc59bf2e/gradle/libs.versions.toml) (AGP 9.5.3, Compose BOM 2026.11.01, Material 3 1.5.0, lifecycle 2.11.1, Navigation 3 1.2.2 and Freetime 4.0.2 under `com.github.FreetimeMaker.Freetime-Core`), [Gradle wrapper 9.9.3](https://github.com/FreetimeMaker/Dualist/blob/ff61d6a681794b106aa5df63d83b7338fc59bf2e/gradle/wrapper/gradle-wrapper.properties), [dependency repositories and a version-scoped Android AAR metadata rule](https://github.com/FreetimeMaker/Dualist/blob/ff61d6a681794b106aa5df63d83b7338fc59bf2e/settings.gradle.kts), removal of the checked-in en-US Fastlane changelogs 1–10 and a new Luma Store badge asset. The declared app version (`1.1.8`, code `10`), package, `minSdk` 24, `targetSdk` 37, Java 17 compatibility and JDK 25 daemon criterion remain unchanged in the local source. F-Droid index statements remain historical evidence from the earlier review and were not revalidated here. All three pages in this folder were audited for affected claims; unchanged task UI, task-operation and Room evidence retains the earlier pin.

This was a static, read-only source review. No app build, test, dependency resolution, device run, network fetch, API call, download, deployment or live-service check was performed. Source declarations and the AAR metadata rule do not establish artifact availability, a successful build or runtime behavior.

Prior pinned evidence (commit dated 2026-11-16; build and dependency statements superseded by the 2026-11-30 entry above):

Reviewed the clean local checkout at [`899a0059bd98cce699fe495d78e4ab937432ed09`](https://github.com/FreetimeMaker/Dualist/tree/899a0059bd98cce699fe495d78e4ab937432ed09). The review covered [build settings](https://github.com/FreetimeMaker/Dualist/blob/899a0059bd98cce699fe495d78e4ab937432ed09/app/build.gradle.kts), [the task UI](https://github.com/FreetimeMaker/Dualist/blob/899a0059bd98cce699fe495d78e4ab937432ed09/app/src/main/java/com/freetime/dualist/ui/DualistApp.kt), [task operations](https://github.com/FreetimeMaker/Dualist/blob/899a0059bd98cce699fe495d78e4ab937432ed09/app/src/main/java/com/freetime/dualist/ui/viewmodel/TaskViewModel.kt) and [Room configuration](https://github.com/FreetimeMaker/Dualist/blob/899a0059bd98cce699fe495d78e4ab937432ed09/app/src/main/java/com/freetime/dualist/data/AppDatabase.kt). No app build, device test or APK installation was performed.
