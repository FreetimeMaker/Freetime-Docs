# F-Droid

Open the [repository homepage](https://repo.free-time.me/) and choose **Add to F-Droid**, or scan the QR code. To add it manually, enter `https://repo.free-time.me/fdroid/repo` in your client's **Repositories** settings. Verify the SHA-256 signing fingerprint before accepting it:

```text
525AAD9B346F70388D96E281C061BC184B5AFEC35872BF1E140AD8063CC2A1C2
```

Refresh the index and search for the app. If you have an old repository URL, add and verify the new entry before removing the old one.

## Apps in the main repository

The main F-Droid repository lists four apps and eight versions. Version codes are in parentheses. The anti-feature labels apply to every listed version of the corresponding app; “None listed” means the index declares no anti-features for those versions.

| App | Package ID | Listed versions (code) | Anti-features |
| --- | --- | --- | --- |
| [Dualist](../dualist/index.md) | `com.freetime.dualist` | `1.1.8` (`10`), `1.1.7` (`9`) | None listed |
| [GeoWeather](../geoweather/index.md) | `com.freetime.geoweather` | `4.7.7` (`96`), `4.7.6` (`95`), `4.7.3` (`92`) | `TetheredNet`: relies on Open-Meteo (`open-meteo.com`). |
| [Luma Store](../luma-store/index.md) | `com.freetime.lumastore` | `4.4.2` (`32`), `4.4.1` (`31`) | `NonFreeNet`: offers Google sign-in for users and GitHub or GitLab sign-in for developer features. Browsing and installing apps do not require an account. |
| [SuperSMP Companion](../supersmp-companion/index.md) | `com.freetime.ssmpc` | `2.0.1` (`23`) | `NonFreeNet`: depends on the SuperSMP server (`supersmp.fun`). |

Source: the [local snapshot's index v2](https://github.com/FreetimeMaker/Repoitories/blob/4425e1f01cfdc75d987186e01e4cbcb2e5b3f21e/fdroid/repo/index-v2.json). The inventory and anti-features match both [`f05f334`](https://github.com/FreetimeMaker/Repoitories/tree/f05f334e7550c3b61d7afa678c740fa969c964b1) and the later [December 4 pin](https://github.com/FreetimeMaker/Repoitories/tree/3b3211bcfd859745e0b6d8f787a963ae7acc28e2). The local index still contains a source-archive reference for GeoWeather `4.7.7` (`96`); the later pin drops it and changes generated presentation assets without adding or removing app versions. GeoWeather `4.7.2` (`91`) was removed from the build recipes but was already absent from the older index. The former separate archive is not part of this list. See the [review limits](./index.md#repositories-repository-review).

## Build CI

- The publishing checkout enables Git LFS to fetch APK contents. All eight indexed APK paths are tracked as LFS pointers in the local snapshot.
- Before staging an automatic metadata update, CI checks the source revisions for enabled new or changed recipes and the candidate current recipe. If their Gradle or TOML configuration references `repo.free-time.me/maven`, CI restores that app's previous metadata and skips its update. This filter applies to F-Droid update CI, not to Maven clients or published artifacts.
- Automatic updates are staged as artifacts. Before writing candidate metadata to `main`, CI scans and test-builds new or changed recipes and the candidate current version in the official F-Droid buildserver container. Scanner errors, build failures, missing APKs, and reference APK mismatches block the batch. Stale or historical updates are checked again before applying them.
- The workflow no longer patches the source scanner to allow the Freetime Maven endpoint. It still pins `fdroidserver`, uses Python `3.12` for APK signature metadata copying, and logs APK ZIP differences when reproducibility verification fails.
- The publishing build still prepares Android SDK platforms listed by `sdkmanager` from API 24 through 37.2, skips extra platform requests outside that range, and installs Build Tools `34.0.0` and `35.0.0`.
