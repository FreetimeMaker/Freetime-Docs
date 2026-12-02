# Repositories

[Freetime Repository](https://repo.free-time.me/) hosts packages for Android, Linux, Java and Kotlin. [FreetimeMaker/Repoitories](https://github.com/FreetimeMaker/Repoitories) contains the package trees and publishing workflows. To install packages or resolve dependencies, use the hosted endpoint for your client; you do not need to clone the GitHub repository.

| Client | Endpoint | Scope |
| --- | --- | --- |
| [F-Droid](./f-droid.md) | `https://repo.free-time.me/fdroid/repo` | Android apps |
| [APT](./apt.md) | `https://repo.free-time.me/apt/` | Debian/Ubuntu, `stable main`, `amd64` |
| [DNF / YUM](./dnf-yum.md) | `https://repo.free-time.me/yum/x86_64/` | RPM packages for `x86_64` |
| [Maven / Gradle](./maven-gradle.md) | `https://repo.free-time.me/maven/` | Java and Kotlin artifacts |

The repository homepage shows expandable package catalogs and setup instructions. Pages generates the counts and version listings from the same snapshot it deploys: the F-Droid v2 index, APT package lists, RPM primary metadata, and Maven POMs.

## Troubleshooting and publishing

- **Nothing appears after refresh:** confirm that your client uses the endpoint in the table, not the GitHub URL or the repository homepage. For Linux, check the architecture and the first metadata error.
- **Dependency not found:** check the group, case-sensitive artifact name and exact release version. Where available, inspect the artifact's `maven-metadata.xml`.
- **Publishing:** follow the upstream [F-Droid](https://github.com/FreetimeMaker/Repoitories/blob/main/fdroid/README.md), [Linux](https://github.com/FreetimeMaker/Repoitories/blob/main/packaging/linux/README.md) and [Maven](https://github.com/FreetimeMaker/Repoitories/blob/main/packaging/maven/README.md) maintainer guides. Client setup does not grant publishing access.

## Repository review

On **2026-12-02**, a temporary clone of [FreetimeMaker/Repoitories](https://github.com/FreetimeMaker/Repoitories) confirmed GitHub `main` at [`f05f334e7550c3b61d7afa678c740fa969c964b1`](https://github.com/FreetimeMaker/Repoitories/tree/f05f334e7550c3b61d7afa678c740fa969c964b1). The tracked tree was compared with the previously documented snapshots:

- `28a73c7` listed APT `license-gen` `1.1.0`. `2371081`, `91882a1` and the per-client citation `83a386a` listed `1.2.0`. All four listed APT `XMRiGUI` `2.1.0` and RPM `license-gen` `1.2.0-1.fc45` and `xmrigui` `2.1.0-1.fc45`.
- HEAD lists APT `license-gen` `1.3.0` (`all`) and `xmrigui` `2.2.0` (`amd64`, now lowercase), and RPM `license-gen` `1.3.0-1.fc45` (`noarch`) and `xmrigui` `2.2.0-1.fc45` (`x86_64`). The Linux package metadata and source-state records were refreshed; the public key files are unchanged.
- The main F-Droid index adds GeoWeather `4.7.7` (`96`) and drops `4.7.2` (`91`), retaining four apps and eight versions. The Maven tree and publishing workflows are unchanged from the documented snapshots.

**Source vs. hosted:** HEAD tracks the two DEBs and two RPMs as Git LFS pointers. The [Pages workflow at HEAD](https://github.com/FreetimeMaker/Repoitories/blob/f05f334e7550c3b61d7afa678c740fa969c964b1/.github/workflows/deploy.yml) still assembles the site with `git archive HEAD` and has no explicit LFS checkout or hydration step. A local archive with Git LFS configured produced a package binary, but this does not verify how the Pages runner handles the pointers. On the review date, the hosted APT, RPM, F-Droid and Maven indexes checked on the client pages matched the pinned files byte for byte. The four hosted Linux payloads were binaries and matched the SHA-256 hashes in the pointers. These checks do not identify the deployed commit or guarantee that future deployments contain the binaries. No repository or package signatures, installations, APK downloads, or dependency resolution were tested.
