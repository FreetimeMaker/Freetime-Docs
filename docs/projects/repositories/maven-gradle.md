# Maven/Gradle

## Libraries in the Maven repository

Use the case-sensitive `group:artifact` coordinate and append the version, for example `com.freetime:Core:4.1.0`.

| Library | Coordinate | Indexed versions | Purpose |
| --- | --- | --- | --- |
| [Browser](../freetime-core/modules.md#modules-browser) | `com.freetime:Browser` | `4.1.0`, `4.0.2`, `4.0.1` | URL routing and reusable browser UI. |
| [Core](../freetime-core/modules.md#modules-core) | `com.freetime:Core` | `4.1.0`, `4.0.2`, `4.0.1` | Shared models, preferences and platform helpers. |
| [Design](../freetime-core/modules.md#modules-design) | `com.freetime:Design` | `4.1.0`, `4.0.2`, `4.0.1` | Material 3 theming and navigation UI. |
| [Donations](../freetime-core/modules.md#modules-donations) | `com.freetime:Donations` | `4.1.0`, `4.0.2`, `4.0.1` | Donation targets and Compose UI. |
| [FreetimeWarn](../freetime-core/modules.md#modules-freetimewarn) | `com.freetime:FreetimeWarn` | `4.1.0`, `4.0.2`, `4.0.1` | Warning dialogs and acknowledgement handling. |
| [Games](../freetime-core/modules.md#modules-games) | `com.freetime:Games` | `4.1.0` | Shared game services API with a host-provided backend. |
| [Notifications](../freetime-core/modules.md#modules-notifications) | `com.freetime:Notifications` | `4.1.0`, `4.0.2`, `4.0.1` | Local polling of public feeds and notification scheduling. |
| [Store](../freetime-core/modules.md#modules-store) | `com.freetime:Store` | `4.1.0` | Client for the public Luma Store catalog, app details and ratings. |
| [Updater](../freetime-core/modules.md#modules-updater) | `com.freetime:Updater` | `4.1.0` | Checks Android release metadata against an installed version. |

Source: the artifact-level `maven-metadata.xml` files in the [checked-in `com.freetime` repository tree](https://github.com/FreetimeMaker/Repoitories/tree/3b3211bcfd859745e0b6d8f787a963ae7acc28e2/maven/com/freetime). Metadata lists `4.1.0` as the release for all nine artifacts. Compared with `f05f334`, the original six retain both older versions; `Games`, `Store` and `Updater` are new. On **2026-12-04**, all nine hosted `maven-metadata.xml` files matched the pinned files byte for byte. Artifact downloads and dependency resolution were not tested.

## Add the Maven repository

Add this entry to the existing `dependencyResolutionManagement.repositories` block in `settings.gradle.kts`. Keep the other repositories your project needs for dependencies:

```kotlin
maven("https://repo.free-time.me/maven/") {
    content { includeGroup("com.freetime") }
}
```

For example, a compatible Kotlin Multiplatform project can declare `implementation("com.freetime:Core:4.1.0")` in the relevant Gradle source-set dependencies. Check the [Freetime Core setup guide](../freetime-core/getting-started.md) before changing a version pin or choosing a target.

For Maven, add the endpoint under `<repositories>` in `pom.xml`:

```xml
<repository>
  <id>freetime</id>
  <url>https://repo.free-time.me/maven/</url>
</repository>
```

Use the coordinates published for your target. Maven does not select Kotlin Multiplatform variants from Gradle `.module` metadata the way Gradle does.
