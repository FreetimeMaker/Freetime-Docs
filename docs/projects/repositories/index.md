# Repositories

[Freetime Repository](https://repo.free-time.me/) hosts packages for Android, Linux, Java and Kotlin. [FreetimeMaker/Repoitories](https://github.com/FreetimeMaker/Repoitories) contains the package trees and publishing workflows. To install packages or resolve dependencies, use the hosted endpoint for your client; you do not need to clone the GitHub repository.

| Client                              | Endpoint                                | Scope                                 |
| ----------------------------------- | --------------------------------------- | ------------------------------------- |
| [F-Droid](./f-droid.md)             | `https://repo.free-time.me/fdroid/repo` | Android apps                          |
| [APT](./apt.md)                     | `https://repo.free-time.me/apt/`        | Debian/Ubuntu, `stable main`, `amd64` |
| [DNF / YUM](./dnf-yum.md)           | `https://repo.free-time.me/yum/x86_64/` | RPM packages for `x86_64`             |
| [Maven / Gradle](./maven-gradle.md) | `https://repo.free-time.me/maven/`      | Java and Kotlin artifacts             |

The repository homepage shows expandable package catalogs and setup instructions. Pages generates the counts and version listings from the same snapshot it deploys: the F-Droid v2 index, APT package lists, RPM primary metadata, and Maven POMs.

## Troubleshooting and publishing

- **Nothing appears after refresh:** confirm that your client uses the endpoint in the table, not the GitHub URL or the repository homepage. For Linux, check the architecture and the first metadata error.
- **Dependency not found:** check the group, case-sensitive artifact name and exact release version. Where available, inspect the artifact's `maven-metadata.xml`.
- **Publishing:** follow the upstream [F-Droid](https://github.com/FreetimeMaker/Repoitories/blob/main/fdroid/README.md), [Linux](https://github.com/FreetimeMaker/Repoitories/blob/main/packaging/linux/README.md) and [Maven](https://github.com/FreetimeMaker/Repoitories/blob/main/packaging/maven/README.md) maintainer guides. Client setup does not grant publishing access.

## Repository review

Static local review on **2026-11-30** (developer-provided review date) at clean HEAD [`2371081a3549bc51f832e2d51561fa65235ee844`](https://github.com/FreetimeMaker/Repoitories/tree/2371081a3549bc51f832e2d51561fa65235ee844). Read all five documentation pages and compared the full tracked tree with the previously documented revision [`28a73c79b4ae9b2d8e383569fbe5f50432f8aefd`](https://github.com/FreetimeMaker/Repoitories/tree/28a73c79b4ae9b2d8e383569fbe5f50432f8aefd). Changes are limited to APT metadata/package replacement, its source-state record and the homepage's split manual APT setup instructions. The checked-in APT package list now replaces `license-gen` 1.1.0 with 1.2.0. Current local snapshot entries are:

| Package       | APT (`stable main`) | DNF / YUM                 |
| ------------- | ------------------- | ------------------------- |
| `license-gen` | `1.2.0` (`all`)     | `1.2.0-1.fc45` (`noarch`) |
| XMRiGUI       | `2.1.0` (`amd64`)   | `2.1.0-1.fc45` (`x86_64`) |

The F-Droid, YUM and Maven trees, workflows and Linux public signing key files are unchanged from `28a73c7`; RPM versions above retain that review's evidence. Rechecked the local homepage/README endpoints, F-Droid configuration fingerprint, both Linux key files with `gpg --show-keys`, the deployment file selection and the `com.freetime:Core:4.0.2` POM. The endpoints and documented fingerprints remain unchanged. See [F-Droid build metadata and index status](./f-droid.md#build-metadata-and-index-status) for Android details.

The previous 2026-11-27 review recorded matching hosted indexes at that time, not current hosted availability. This recheck used local files and Git history only, without fetching remotes, live requests, downloads, builds, package installation or dependency resolution. It does not verify signatures on repository metadata/packages, artifact integrity or reproducibility, or that production serves this snapshot.
