# Getting Started

[Project overview](./index.md) · [Development](./development.md)

## Install from F-Droid

Add the [Freetime F-Droid repository](../repositories/f-droid.md), verify its signing fingerprint, and refresh the index. Find **Dualist** (`com.freetime.dualist`) and install a compatible version. The [checked-in index](../repositories/f-droid.md#f-droid-apps-in-the-main-repository) lists versions `1.1.8` and `1.1.7`; it does not verify what your client can download. The app requires Android 7.0 (API 24) or newer.

## Create your first task

1. Open Dualist and use the add button to create a task named `Pack charger`. You can also enter a description and category.
2. Search for `charger`. The task should appear in the filtered list. Open it to view its details.
3. Mark the task complete, clear the search, and reopen the app. The task and its completion state should persist locally.

On wider windows the list and task details can appear side by side; on narrower windows they can occupy separate panes.

## Export and import tasks

Use the task list's export action and choose a destination in the Android document picker. **Clear the search before exporting a full task list**: the export serializes the current task results, which may be filtered by the active query. You can open the JSON file to check that the expected tasks are present.

The import action expects a JSON task list in Dualist's format. It inserts each task with a new ID, keeps existing tasks, and does not deduplicate. Reimporting the same file can create duplicates. Use a disposable test list when trying import for the first time.

Keep a separate export before clearing app data or changing versions. JSON exports contain task details in plain text; store them somewhere appropriate for their contents.
