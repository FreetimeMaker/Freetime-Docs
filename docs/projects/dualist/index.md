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

Reviewed the clean local checkout at [`899a0059bd98cce699fe495d78e4ab937432ed09`](https://github.com/FreetimeMaker/Dualist/tree/899a0059bd98cce699fe495d78e4ab937432ed09). The review covered [build settings](https://github.com/FreetimeMaker/Dualist/blob/899a0059bd98cce699fe495d78e4ab937432ed09/app/build.gradle.kts), [the task UI](https://github.com/FreetimeMaker/Dualist/blob/899a0059bd98cce699fe495d78e4ab937432ed09/app/src/main/java/com/freetime/dualist/ui/DualistApp.kt), [task operations](https://github.com/FreetimeMaker/Dualist/blob/899a0059bd98cce699fe495d78e4ab937432ed09/app/src/main/java/com/freetime/dualist/ui/viewmodel/TaskViewModel.kt) and [Room configuration](https://github.com/FreetimeMaker/Dualist/blob/899a0059bd98cce699fe495d78e4ab937432ed09/app/src/main/java/com/freetime/dualist/data/AppDatabase.kt). No app build, device test or APK installation was performed.
