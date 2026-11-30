# Maven/Gradle

## Libraries in the Maven repository

Use the case-sensitive `group:artifact` coordinate and append the version, for example `com.freetime:Core:4.0.2`.

| Library                                                    | Coordinate                   | Indexed versions | Purpose                                                    |
| ---------------------------------------------------------- | ---------------------------- | ---------------- | ---------------------------------------------------------- |
| [Browser](../freetime-core/modules.md#browser)             | `com.freetime:Browser`       | `4.0.2`, `4.0.1` | URL routing and reusable browser UI.                       |
| [Core](../freetime-core/modules.md#core)                   | `com.freetime:Core`          | `4.0.2`, `4.0.1` | Shared models, preferences and platform helpers.           |
| [Design](../freetime-core/modules.md#design)               | `com.freetime:Design`        | `4.0.2`, `4.0.1` | Material 3 theming and navigation UI.                      |
| [Donations](../freetime-core/modules.md#donations)         | `com.freetime:Donations`     | `4.0.2`, `4.0.1` | Donation targets and Compose UI.                           |
| [FreetimeWarn](../freetime-core/modules.md#freetimewarn)   | `com.freetime:FreetimeWarn`  | `4.0.2`, `4.0.1` | Warning dialogs and acknowledgement handling.              |
| [Notifications](../freetime-core/modules.md#notifications) | `com.freetime:Notifications` | `4.0.2`, `4.0.1` | Local polling of public feeds and notification scheduling. |

Source: the artifact-level `maven-metadata.xml` files in the [checked-in `com.freetime` repository tree](https://github.com/FreetimeMaker/Repoitories/tree/83a386adc6cfdf7a689ab7fe1a622e0e65124996/maven/com/freetime). Metadata lists `4.0.2` as the release for all six artifacts; dependency resolution against the hosted endpoint was not tested.

## Add the Maven repository

Add this entry to the existing `dependencyResolutionManagement.repositories` block in `settings.gradle.kts`. Keep the other repositories your project needs for dependencies:

```kotlin
maven("https://repo.free-time.me/maven/") {
    content { includeGroup("com.freetime") }
}
```

For example, a compatible Kotlin Multiplatform project can declare `implementation("com.freetime:Core:4.0.2")` in the relevant Gradle source-set dependencies. Check the [Freetime Core setup guide](../freetime-core/getting-started.md) before changing a version pin or choosing a target.

For Maven, add the endpoint under `<repositories>` in `pom.xml`:

```xml
<repository>
  <id>freetime</id>
  <url>https://repo.free-time.me/maven/</url>
</repository>
```

Use the coordinates published for your target. Maven does not select Kotlin Multiplatform variants from Gradle `.module` metadata the way Gradle does.
