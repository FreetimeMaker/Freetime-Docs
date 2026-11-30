---
title: Multi AI Chat
---

# Multi AI Chat

A JetBrains IDE plugin for sending prompts and selected code to OpenAI, Anthropic Claude or Google Gemini.

[Source code](https://github.com/FreetimeMaker/Multi-AI-Chat) · [Setup](./getting-started.md) · [Development](./development.md) · [Troubleshooting](./troubleshooting.md)

## Version and platform

| Item        | Source declaration                                                                            |
| ----------- | --------------------------------------------------------------------------------------------- |
| Plugin      | 1.2.0; ID `com.freetime.maic`                                                                 |
| Platform    | JetBrains plugin, not a standalone app; IDEA 2026.1 target, source compatibility floor 261    |
| Build       | Kotlin 2.4.20, Gradle wrapper 9.7.1, IntelliJ Platform Gradle Plugin 2.18.1                   |
| Compilation | Java 17 source and target compatibility; check the build-tool runtime requirements separately |
| Defaults    | `gpt-4o`, `claude-3-5-sonnet-20240620`, `gemini-3.6-flash`                                    |

Model IDs are bundled choices, not live provider discovery. A valid key does not guarantee access. See [setup](./getting-started.md) for a non-sensitive test and [development](./development.md) for request and migration behavior.

## Privacy and credential storage

::: callout warning Treat settings and diagnostics as sensitive
The plugin stores keys as plain strings in `MultiAiChatSettings.xml`, not in JetBrains Password Safe. Protect settings exports and backups, and rotate any exposed keys.

Prompts and selected code leave the IDE for the selected provider and may incur charges. Do not send secrets or unauthorized code. The Gemini client puts its key in the request URL query string; redact URLs and error bodies before sharing diagnostics.
:::

The clients send only the current prompt, not the displayed conversation history. **Clear** removes visible text, not saved keys. Gemini buffers the full response before emitting text, so its output is not displayed as it arrives over the network.

## Source review

Reviewed **2026-11-30** (developer-supplied review date) directly in the available `/c/Users/jamie/IdeaProjects/Multi-AI-Chat` checkout. Local HEAD remains [`e233c07776018a3f3969afc3401f0f4c8639a2c7`](https://github.com/FreetimeMaker/Multi-AI-Chat/tree/e233c07776018a3f3969afc3401f0f4c8639a2c7), and `git status --short` was empty. The source was available for review; no unavailable-source assumption or remote-HEAD claim is needed. The inspected wrapper declares **9.7.1**, not 9.9.1.

Pinned evidence: [build declarations](https://github.com/FreetimeMaker/Multi-AI-Chat/blob/e233c07776018a3f3969afc3401f0f4c8639a2c7/build.gradle.kts), [wrapper properties](https://github.com/FreetimeMaker/Multi-AI-Chat/blob/e233c07776018a3f3969afc3401f0f4c8639a2c7/gradle/wrapper/gradle-wrapper.properties), [plugin descriptor](https://github.com/FreetimeMaker/Multi-AI-Chat/blob/e233c07776018a3f3969afc3401f0f4c8639a2c7/src/main/resources/META-INF/plugin.xml), [settings and migration](https://github.com/FreetimeMaker/Multi-AI-Chat/blob/e233c07776018a3f3969afc3401f0f4c8639a2c7/src/main/kotlin/com/freetime/maic/settings/AppSettingsState.kt), [model selector](https://github.com/FreetimeMaker/Multi-AI-Chat/blob/e233c07776018a3f3969afc3401f0f4c8639a2c7/src/main/kotlin/com/freetime/maic/toolWindow/MyToolWindowFactory.kt), [provider clients](https://github.com/FreetimeMaker/Multi-AI-Chat/blob/e233c07776018a3f3969afc3401f0f4c8639a2c7/src/main/kotlin/com/freetime/maic/api/AiClient.kt), and [shell helper](https://github.com/FreetimeMaker/Multi-AI-Chat/blob/e233c07776018a3f3969afc3401f0f4c8639a2c7/build_plugin.sh).

Scoped static inspection covered build declarations, wrapper configuration, plugin registration, settings/migration, provider clients, chat UI/service, Explain Code action, update notification and build helpers. This was not a whole-repository security audit or proof of remote/deployed state. No plugin build, dependency resolution, archive inspection, IDE test, provider call or Marketplace check was performed. No secret files or persisted credentials were read.
