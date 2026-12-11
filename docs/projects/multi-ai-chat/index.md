---
title: Multi AI Chat
---

# Multi AI Chat

A JetBrains IDE plugin for sending prompts and selected code to OpenAI, Anthropic Claude or Google Gemini.

[Source code](https://github.com/FreetimeMaker/Multi-AI-Chat) · [Setup](./getting-started.md) · [Development](./development.md) · [Troubleshooting](./troubleshooting.md)

## Version and platform

| Item | Source declaration |
| --- | --- |
| Plugin | 1.2.1; ID `com.freetime.maic` |
| Platform | JetBrains plugin, not a standalone app; IDEA 2026.1 target, source compatibility floor 261 |
| Build | Kotlin 2.4.21, Gradle wrapper 9.9.3, IntelliJ Platform Gradle Plugin 2.20.1 |
| Compilation | Java 21 toolchain; check the build-tool runtime requirements separately |
| Defaults | `gpt-4o`, `claude-3-5-sonnet-20240620`, `gemini-3.6-flash` |

The tool window combines bundled choices with models fetched on demand via **Refresh Models** and retains the saved selection. A valid key or a listed model does not guarantee chat access. See [setup](./getting-started.md) for a non-sensitive test and [development](./development.md) for request and migration behavior.

## Privacy and credential storage

::: callout warning Treat settings and diagnostics as sensitive
The plugin stores keys as plain strings in `MultiAiChatSettings.xml`, not in JetBrains Password Safe. Protect settings exports and backups, and rotate any exposed keys.

Prompts and selected code leave the IDE for the selected provider and may incur charges. Do not send secrets or unauthorized code. Gemini sends its key in the `x-goog-api-key` request header and does not follow redirects. Redact credentials, headers and error bodies before sharing diagnostics.
:::

The clients send only the current prompt, not the displayed conversation history. **Clear** removes visible text, not saved keys. Gemini buffers the full response before emitting text, so its output is not displayed as it arrives over the network.

## Source review

**Local source delta, 2026-12-11.** Clean sibling `Multi-AI-Chat` HEAD [`d5f08d9`](https://github.com/FreetimeMaker/Multi-AI-Chat/tree/d5f08d9d33e1cc0a90dbc9ab11751e09d92625cc) adopts `prettier-android` and reformats Kotlin, Gradle files, the Unix wrapper, YAML and SVGs. The source still declares plugin **1.2.1**; the local `v1.2.1` tag remains at [`b05889d`](https://github.com/FreetimeMaker/Multi-AI-Chat/commit/b05889d054c506ec002636ee51d425fc57d6bc31), not this HEAD. Neither the source version nor the tag establishes which build is available in a release, CI artifact or Marketplace listing.

Previously reviewed **2026-12-02** in a clean temporary clone of the GitHub repository. Its default branch (`master`) was at [31a80f0e9a16a963ce68cc5bea0aa2f3db1a4e7f](https://github.com/FreetimeMaker/Multi-AI-Chat/tree/31a80f0e9a16a963ce68cc5bea0aa2f3db1a4e7f). The previous docs review was dated **2026-11-30** and pinned [e233c077](https://github.com/FreetimeMaker/Multi-AI-Chat/tree/e233c07776018a3f3969afc3401f0f4c8639a2c7); the review compared that baseline with the new HEAD. The build/test workflow split was already present at that baseline.

Pinned evidence: [build declarations](https://github.com/FreetimeMaker/Multi-AI-Chat/blob/d5f08d9d33e1cc0a90dbc9ab11751e09d92625cc/build.gradle.kts), [wrapper properties](https://github.com/FreetimeMaker/Multi-AI-Chat/blob/d5f08d9d33e1cc0a90dbc9ab11751e09d92625cc/gradle/wrapper/gradle-wrapper.properties), [plugin descriptor](https://github.com/FreetimeMaker/Multi-AI-Chat/blob/d5f08d9d33e1cc0a90dbc9ab11751e09d92625cc/src/main/resources/META-INF/plugin.xml), [settings and migration](https://github.com/FreetimeMaker/Multi-AI-Chat/blob/d5f08d9d33e1cc0a90dbc9ab11751e09d92625cc/src/main/kotlin/com/freetime/maic/settings/AppSettingsState.kt), [model selector](https://github.com/FreetimeMaker/Multi-AI-Chat/blob/d5f08d9d33e1cc0a90dbc9ab11751e09d92625cc/src/main/kotlin/com/freetime/maic/toolWindow/MyToolWindowFactory.kt), [provider clients](https://github.com/FreetimeMaker/Multi-AI-Chat/blob/d5f08d9d33e1cc0a90dbc9ab11751e09d92625cc/src/main/kotlin/com/freetime/maic/api/AiClient.kt), [shell helper](https://github.com/FreetimeMaker/Multi-AI-Chat/blob/d5f08d9d33e1cc0a90dbc9ab11751e09d92625cc/build_plugin.sh), [upstream README](https://github.com/FreetimeMaker/Multi-AI-Chat/blob/d5f08d9d33e1cc0a90dbc9ab11751e09d92625cc/README.md), and CI workflows: [build](https://github.com/FreetimeMaker/Multi-AI-Chat/blob/d5f08d9d33e1cc0a90dbc9ab11751e09d92625cc/.github/workflows/build-plugin.yml) and [test](https://github.com/FreetimeMaker/Multi-AI-Chat/blob/d5f08d9d33e1cc0a90dbc9ab11751e09d92625cc/.github/workflows/test-plugin.yml).

Scoped static inspection covered build declarations, wrapper configuration, plugin registration, settings/migration, provider clients, chat UI/service, Explain Code action, update notification, build helpers and CI workflow definitions. This was not a whole-repository security audit or proof of release or deployment state. No fetch, plugin build, dependency resolution, archive inspection, IDE test, provider call, CI run or Marketplace check was performed. No secret files or persisted credentials were read.
