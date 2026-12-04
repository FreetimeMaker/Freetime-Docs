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

On **2026-12-04**, a temporary clone of [FreetimeMaker/Repoitories](https://github.com/FreetimeMaker/Repoitories) confirmed GitHub `main` at [`3b3211bcfd859745e0b6d8f787a963ae7acc28e2`](https://github.com/FreetimeMaker/Repoitories/tree/3b3211bcfd859745e0b6d8f787a963ae7acc28e2). The comparison below uses the previously documented baseline, [`f05f334`](https://github.com/FreetimeMaker/Repoitories/tree/f05f334e7550c3b61d7afa678c740fa969c964b1).

- **APT and RPM:** Release metadata was refreshed; package versions, architectures and the public key files are unchanged. APT still lists `license-gen` `1.3.0` and `xmrigui` `2.2.0`; RPM lists the same versions with release `1.fc45`.
- **F-Droid:** The main index still lists four apps and eight versions with the same anti-feature labels. The obsolete GeoWeather `4.7.2` build recipe was removed, but was already absent from the baseline index. APK files moved to Git LFS, and the F-Droid publishing checkout now enables LFS.
- **Maven:** All six existing modules add `4.1.0` and retain `4.0.1` and `4.0.2`. `Games`, `Store` and `Updater` debut at `4.1.0` and are required by the importer starting with that release. The Maven build now reads `compileSdkMinor` from the tagged version catalog instead of assuming minor version zero.

**Source vs. hosted:** The hosted APT `Packages` list matched both commits. The hosted RPM `repomd.xml` and its referenced primary metadata, F-Droid v2 index, and nine Maven artifact metadata files matched the pinned files byte for byte. These checks do not identify the deployed commit or verify payload availability. The [Pages workflow at the pinned commit](https://github.com/FreetimeMaker/Repoitories/blob/3b3211bcfd859745e0b6d8f787a963ae7acc28e2/.github/workflows/deploy.yml) still uses `git archive HEAD` without an explicit LFS checkout or hydration step, even though the source now tracks APKs as pointers alongside DEBs and RPMs. Payload downloads, signatures, installation and dependency resolution were not tested in this review.
