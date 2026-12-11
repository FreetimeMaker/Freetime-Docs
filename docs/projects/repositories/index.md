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

The clean local `../Repos` checkout (formerly `../Repoitories`) is at [`0100f867`](https://github.com/FreetimeMaker/Repoitories/tree/0100f867e0b9bc01483bc6c0e2d55e5d698e1867). Its configured fetch and push origin still uses `https://github.com/FreetimeMaker/Repoitories`. The directory rename does not change the remote or client endpoints.

The current indices list four F-Droid apps and nine versions, the same two APT package versions, two RPMs without the earlier `fc45` release suffix, and nine Maven artifacts with `4.2.0` as their release. The client guides link to the corresponding indices.

The [current Pages workflow](https://github.com/FreetimeMaker/Repoitories/blob/0100f867e0b9bc01483bc6c0e2d55e5d698e1867/.github/workflows/deploy.yml) enables Git LFS and packages the checked-out files rather than using `git archive`. It checks the F-Droid v2 index hash against `entry.jar` and the APK hashes against the index. It also builds the public Luma Store catalog and platform catalogs. These are workflow steps, not evidence that Pages deployed them.

### Earlier snapshots

On **2026-12-07**, the clean local sibling checkout was at [`4425e1f01cfdc75d987186e01e4cbcb2e5b3f21e`](https://github.com/FreetimeMaker/Repoitories/tree/4425e1f01cfdc75d987186e01e4cbcb2e5b3f21e), one commit before the [December 4 pin](https://github.com/FreetimeMaker/Repoitories/tree/3b3211bcfd859745e0b6d8f787a963ae7acc28e2). Only generated F-Droid files differ between them; the APT, RPM and Maven trees are identical. The older [`f05f334` baseline](https://github.com/FreetimeMaker/Repoitories/tree/f05f334e7550c3b61d7afa678c740fa969c964b1) shows the following changes:

- **APT:** Release metadata was refreshed; the indexed packages and architectures did not change.
- **RPM:** Repository metadata and the two RPM pointers changed, but the indexed versions, releases and architectures did not. The APT and RPM public key files are unchanged.
- **F-Droid:** The four apps, eight versions and anti-feature declarations are unchanged. APK files moved to Git LFS, and the publishing checkout enables LFS. See [F-Droid](./f-droid.md) for the differences in generated metadata between the two most recent pins.
- **Maven:** The original six modules add `4.1.0` and retain `4.0.1` and `4.0.2`. `Games`, `Store` and `Updater` debut at `4.1.0` and are required by the importer starting with that release. The build reads `compileSdkMinor` from the tagged version catalog rather than assuming zero.

**Source vs. hosted:** This pass inspected local Git objects and checked-in metadata only. The December 4 hosted comparisons are historical, not evidence of what is served now or which commit is deployed. The [earlier Pages workflow](https://github.com/FreetimeMaker/Repoitories/blob/4425e1f01cfdc75d987186e01e4cbcb2e5b3f21e/.github/workflows/deploy.yml) assembled its package tree with `git archive HEAD` and had no explicit LFS checkout or hydration step; the tracked APKs, DEBs and RPMs are LFS pointers. No hosted metadata, payloads, signatures, installation or dependency resolution were checked in this pass.
