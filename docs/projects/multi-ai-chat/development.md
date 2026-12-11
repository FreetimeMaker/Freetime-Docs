# Development

Local source reviewed at `d5f08d9` on **2026-12-11**. See [Source review](./index.md#multi-ai-chat-source-review) for the pinned commit and validation limits.

Multi AI Chat is a JetBrains IDE plugin rather than a standalone desktop application.

## Toolchain

- Kotlin JVM and serialization plugins 2.4.21
- Gradle wrapper 9.9.3
- Java 21 toolchain (separate from the JDK running Gradle)
- IntelliJ Platform Gradle Plugin 2.20.1
- IntelliJ IDEA 2026.1 target

## Formatting tools

The npm development tooling uses `prettier-android` (`^1.2.0`) in `.prettierrc` in place of the separate Kotlin and YAML Prettier plugins. The manifest also updates Prettier to `^3.10.2` and Lefthook to `^2.3.2`. These dependencies are for repository tooling, not the JetBrains plugin runtime. The Gradle wrapper properties were reformatted but still point to Gradle 9.9.3.

## Networking and data

The build declares OkHttp 5.5.1 and Okio 3.18.2 for HTTP communication, Gson 2.15.0 and org.json 20231013 for JSON processing. These are source declarations, not verified dependency resolution results.

## Providers

Provider-specific clients and settings are kept behind the plugin interface so users can select an AI provider/model without changing the surrounding IDE workflow.

`AppSettingsState` persists provider keys, models, selected provider and the last seen plugin version in `MultiAiChatSettings.xml`. Keys are plain persistent-state strings rather than Password Safe entries; treat this file as sensitive.

`AiClient.kt` implements the provider clients and exposes `Flow<String>` response streams. OpenAI uses `/v1/chat/completions`, Anthropic uses `/v1/messages`, and Gemini uses `v1beta/models/<model>:streamGenerateContent`. All three use authentication headers. Gemini uses `x-goog-api-key` and disables redirects. Redact credentials and error bodies from shared diagnostics. Provider model availability must be checked independently of the bundled defaults.

## Build

Use the Gradle wrapper:

```bash
./gradlew buildPlugin
```

For IDE testing, run `./gradlew runIde`. Installable archives are produced under `build/distributions/`. The build and source descriptor declare plugin version **1.2.1**, and Gradle's `pluginConfiguration.version` explicitly uses `project.version`; check the generated plugin metadata before publishing.

`bash build_plugin.sh` runs `bash ./gradlew clean buildPlugin` and forwards additional arguments. On Windows without Bash, use `gradlew.bat clean buildPlugin`.

## GitHub Actions

Both workflows set up Temurin 21 and 25 (25 is the last configured JDK); the project declares a Java 21 toolchain.

- **Build plugin** runs on pushes to `master` or `v*` tags, or manually on `master`. It reads the version via `printPluginVersion`, builds the plugin and uploads all of `build/` as `multi-ai-chat-plugin`. After upload, a default-branch run can push a missing annotated `v<version>` tag; it does not move an existing tag or publish a GitHub release or Marketplace listing.
- **Test plugin** runs on pull requests and pushes to non-`master` branches, or manually on a non-`master` branch. It passes `test` to the build helper, uploads `build/` as `multi-ai-chat-plugin-test`, and has read-only contents permission. No files under `src/test/` were present at the reviewed commit; the workflow definition alone does not establish test coverage or a passing run.

## Plugin metadata

The plugin ID is `com.freetime.maic` and its display name is **Multi AI Chat**. The tool-window registration ID is `Multi AI Chat`, matching the lookup in `ExplainCodeAction`. The descriptor places **Explain Code** under **Multi AI** in the editor context menu; the action requires a selection. This wiring was inspected but not tested in a running IDE.

The 1.2.1 Gradle change notes and startup update notification describe model refresh, expanded choices, Gemini authentication changes and dependency updates. The notification records the installed version silently on first installation, then notifies when a previously recorded version changes.

## Model discovery

**Refresh Models** fetches the selected provider’s catalog using the configured API key. The catalog client disables redirects and has a 15-second timeout per call. It follows Gemini and Anthropic pagination, filters Gemini to entries supporting `generateContent`, and applies a model-ID filter to OpenAI. These filters do not guarantee chat endpoint compatibility.

Fetched IDs are cached per provider in the tool window, not persisted as a catalog. The selector deduplicates fetched and bundled IDs and keeps the saved model selectable even when it is absent from both lists.

## Gemini migration and response limits

The bundled Gemini choices are `gemini-3.6-flash`, `gemini-3.6-pro` and `gemini-3.1-flash-lite`; the fresh-settings default is `gemini-3.6-flash`. In `AppSettingsState.loadState`, any saved ID starting with `gemini-1.5` is rewritten to `gemini-2.5-flash`, then the following independent check rewrites any `gemini-2.5` prefix to `gemini-3.6-flash`. Both legacy families therefore end at Flash, including old Pro selections. Other prefixes are left unchanged; this is not provider-side model discovery or validation.

Gemini non-success responses include the HTTP status, message and response body as `Gemini API Error`. Successful Gemini responses still use `source.readUtf8()` before parsing the full JSON response, so exposing a `Flow<String>` does not make Gemini output incremental over the network. Requests contain only the current prompt, not the displayed conversation history; Clear only empties the visible text area.

See the [source review and pinned evidence](./index.md#multi-ai-chat-source-review) for the inspected revision and validation limits.
