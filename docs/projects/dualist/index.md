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

Reviewed the clean local sibling checkout at [`ff61d6a681794b106aa5df63d83b7338fc59bf2e`](https://github.com/FreetimeMaker/Dualist/tree/ff61d6a681794b106aa5df63d83b7338fc59bf2e) on **2026-12-07**. This is the November 30 pin. The later [December 4 pin](https://github.com/FreetimeMaker/Dualist/tree/e2e7f3509ea224ec18f60bba22e0805f97288c16) is not present in this checkout, so its previously reported launcher art changes were not revalidated and are not part of the local baseline.

The [diff from the November 16 pin](https://github.com/FreetimeMaker/Dualist/compare/899a0059bd98cce699fe495d78e4ab937432ed09...ff61d6a681794b106aa5df63d83b7338fc59bf2e) updates the Android build toolchain and moves the six Freetime dependencies to JitPack, with a version-scoped Android AAR filename rule. It also removes the checked-in English Fastlane changelogs 1–10 and adds a Luma Store badge asset. The app version, task UI and Room source are unchanged in that diff. See [Development](./development.md) for the build settings and [F-Droid](../repositories/f-droid.md) for the separate repository inventory.

Static inspection only. No remote fetch, app build, test, device run or dependency resolution was performed. Local HEAD is not proof of a published release or deployed revision.
