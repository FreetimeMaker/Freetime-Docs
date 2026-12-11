---
title: Luma Store
---

# Luma Store

Luma Store combines an Android app-store client, public web discovery, a multi-platform games catalog and an authenticated developer dashboard. Published catalog records, developer submissions and personally tracked release URLs are separate workflows—not three names for the same feed.

## Choose a task

| You want to… | Start here |
| --- | --- |
| Browse apps or set up a checkout | [Getting Started](./getting-started.md) |
| Play, download or publish a game | [Games](./browser-games.md) |
| Explore the Android client | [Android](./android.md) |
| Publish an app | [Developer Dashboard](./developer-dashboard.md), then [App submissions](./submissions.md) |
| Follow releases without submitting an app | [Sources](./sources.md) |
| Build another client | [Custom clients](./custom-clients.md) |
| Diagnose a failure | [Troubleshooting](./troubleshooting.md) |

## Source baselines and versions

| Component / source | Evidence scope |
| --- | --- |
| [Luma-Store-Android](https://github.com/FreetimeMaker/Luma-Store-Android) | **4.4.4 (34)**; Android API **24+**, compile **37** minor API level **2**, target **37**; Kotlin Compose plugin **2.5.0**, AGP **9.5.3**, Freetime Core **4.2.0** |
| [Luma-Store-Website](https://github.com/FreetimeMaker/Luma-Store-Website) | Package **1.0.0**; Next.js **16.5.1**, React **19.3.1**; discovery, browser/mobile/desktop games, tracked sources and developer dashboard |
| [All-API-Node](https://github.com/FreetimeMaker/All-API-Node/tree/ba49dad1e4627dd6ce8ed2e8a206bc328e487a7d) | **2.8.4**, Express/TypeScript, Node.js **26.x**; app catalog, profiles, ratings/reviews, favorites, APK resolver and separate games routes |
| [All-API-FrontEnd](https://github.com/FreetimeMaker/All-API-FrontEnd) | Separate frontend; `81d030b` has no public `/api/luma/apps` or `/api/luma/submissions` handler |

The backend catalog and website app listings support Android, Windows and Linux. The tracked-source resolver is still APK-only. Source support does not verify published packages.

## How the pieces fit

The Android client enables the hosted Android JSON catalog by default and can additionally read F-Droid-compatible repositories. It provides discovery collections, app details, ratings and download metrics, APK installation and developer profile/funding tools. The developer area lists published-app analytics separately from submissions. Developer notification synchronization uses Android `JobService`.

The website separates public app/developer pages from session-protected dashboard tools. Developers save drafts, verify a public forge repository, submit Android, Windows or Linux package metadata for review, inspect status/history and manage profile/funding information. A `Pending` submission does not mean a published catalog record has changed.

Browser, mobile and desktop games are listed separately at `/games` and self-published from `/dashboard/games`. Browser listings embed externally hosted games; mobile and desktop listings point to external downloads. They are not `store_apps` records or app submissions.

Tracked sources instead follow a latest forge release or a direct HTTPS APK URL. The website keeps this list in browser local storage; it is not the Android client's repository list or a submitted store listing.

:::callout warning Security and deployment boundaries
Use a Luma Supabase user token for user-scoped operations, a matching forge token for repository access, and server-only credentials for privileged work. The website's unversioned `/lumastore` API alias depends on deployment routing outside the inspected Express route mappings. No live availability was checked.
:::

## Source review

**2026-12-11, static local source review.** The reviewed repositories had clean working trees.

- **Android:** [`59287a4…1fae35f`](https://github.com/FreetimeMaker/Luma-Store-Android/compare/59287a49d3b225fc5cd4387bb949e6813b66aa4a...1fae35fd6d8db338f23cf53fa795329133f34469) advances to 4.4.4 (34), switches the built-in catalog to a JSON feed, removes direct Supabase store fallbacks and updates dependencies and German resources.
- **Website:** [`8d96f3c…56537c0`](https://github.com/FreetimeMaker/Luma-Store-Website/compare/8d96f3c824d71fc466c2b6b2c08cef1264c08633...56537c0df7e755e308d9def947c7cd41368c9a58) advances the documented pin. It adds Windows/Linux app listings and submission/upload support, upgrades Next.js to 16.5.1 and adds SQL, Markdown table and YAML formatting tools. The earlier games and tracked-source contracts are retained.
- **Backend:** [`42671ec…ba49dad`](https://github.com/FreetimeMaker/All-API-Node/compare/42671ec787bb85b4714478257d6314aeaa07d04d...ba49dad1e4627dd6ce8ed2e8a206bc328e487a7d) updates dependencies and adds tests for unsupported MSIX and AppImage assets without changing route implementation. The separate frontend remains at `81d030b`.
- **Catalog CLI:** Local HEAD `612615d` adds official and self-hosted static catalog generation; see [Sources](./sources.md#sources-generate-a-static-catalog).

No apps, builds, upstream tests, migrations or live requests were run. These source checks do not verify deployments or release availability.

**Local source review, 2026-12-07.** Clean `All-API-Node` HEAD [`42671ec`](https://github.com/FreetimeMaker/All-API-Node/tree/42671ec787bb85b4714478257d6314aeaa07d04d) advances the `4f08d3d` review by six commits. The catalog now retains Windows and Linux rows alongside Android; the resolver still filters to APKs. See [All API review scope](../all-api/index.md#all-api-source-review).

- Clean `Luma-Store-Android` HEAD `a993657` predates the recorded `59287a4` review. The newer object is absent locally; retain the pinned localization review below.
- Clean `Luma-Store-Website` HEAD `7b69d4a` is the baseline recorded for `8d96f3c` below. The reviewed object is absent locally; retain website behavior at that pin.
- Clean `All-API-Frontend` matches `81d030b`; its route tree has no public `/api/luma/apps` or `/api/luma/submissions` handler.

No fetches, app runs, builds, migrations, live requests or secret reads. Local source does not establish deployed behavior.

**2026-12-04, backend-only follow-up.** Compared [`cfc6f9c…4f08d3d`](https://github.com/FreetimeMaker/All-API-Node/compare/cfc6f9cb67719b4716ea78e0fea8623ebf2103e9...4f08d3d11ba011501079f0aad2293bec9d592803) in a clean temporary clone from the local All-API-Node repository, whose HEAD matched the requested SHA. Backend version **2.8.2** replaces Express with ASP.NET Core on .NET 10, keeps Supabase and does not change backend SQL migrations. The [entry point](https://github.com/FreetimeMaker/All-API-Node/blob/4f08d3d11ba011501079f0aad2293bec9d592803/Api/Program.cs) keeps `/v2/lumastore` and also accepts `/api/v2/lumastore`; `/v2` discovery lists selected routes, not the full contract. The [catalog handlers](https://github.com/FreetimeMaker/All-API-Node/blob/4f08d3d11ba011501079f0aad2293bec9d592803/Api/Features/LumaEndpoints.cs) retain the Android-only platform rows and APK-only resolver. The backend adds [versioned games endpoints](./browser-games.md#games-standalone-backend-api) distinct from the website handler. Generic account and identity flows delegate to Supabase Auth; protected Luma operations validate users against the dedicated Luma project. Android and website pins below are unchanged and were not re-reviewed. No upstream build, tests, migrations, OAuth or live deployment checks were performed.

**2026-12-04, earlier static source review.** Compared each documented baseline with the requested revision in a clean, detached temporary clone. The Android target was fetched by SHA from GitHub into its temporary clone; the other two targets were available from local clones. These are pinned comparisons, not deployment or remote branch-tip checks.

- **Android:** [`a993657…59287a4` comparison](https://github.com/FreetimeMaker/Luma-Store-Android/compare/a9936572f7749dccbd188f2098f5d3510a088256...59287a49d3b225fc5cd4387bb949e6813b66aa4a), ending at [`59287a49d3b225fc5cd4387bb949e6813b66aa4a`](https://github.com/FreetimeMaker/Luma-Store-Android/tree/59287a49d3b225fc5cd4387bb949e6813b66aa4a). Two localization commits change only `app/src/main/res/values-de/strings.xml`. Version 4.4.3 (33), the build configuration and the catalog implementation are unchanged.
- **Website:** [`7b69d4a…8d96f3c` comparison](https://github.com/FreetimeMaker/Luma-Store-Website/compare/7b69d4a21343ba28d1e3dfe17c21566dacd6ad50...8d96f3c824d71fc466c2b6b2c08cef1264c08633), ending at [`8d96f3c824d71fc466c2b6b2c08cef1264c08633`](https://github.com/FreetimeMaker/Luma-Store-Website/tree/8d96f3c824d71fc466c2b6b2c08cef1264c08633). Adds browser/mobile/desktop listings, platform-neutral game services and daily aggregate analytics. The full web catalog reads `games`; legacy GET stays browser-only, while authenticated POST accepts all three platforms. The diff also includes broad formatting and tooling changes: Next.js is 16.5.0; React 19.3.1 and Supabase JS `^2.120.0` remain unchanged.
- **Backend:** [`68258c4…cfc6f9c` comparison](https://github.com/FreetimeMaker/All-API-Node/compare/68258c4907d947ff5e34748dbf65120c15cd6d34...cfc6f9cb67719b4716ea78e0fea8623ebf2103e9), ending at [`cfc6f9cb67719b4716ea78e0fea8623ebf2103e9`](https://github.com/FreetimeMaker/All-API-Node/tree/cfc6f9cb67719b4716ea78e0fea8623ebf2103e9). Only the README and package manifests changed. Axios moves to `^1.22.0`, and esbuild scripts are allowed. Package version 2.8.1, Supabase JS `^2.120.0`, Express routes and the Android-only catalog/resolver contract are unchanged.

The separate All-API-FrontEnd was not rechecked. No upstream builds, dependency resolution, migrations, live API/OAuth, downloads or playback were verified.

**2026-12-02 (GitHub source review), static and read-only.** Compared the previous documented pins with the default-branch HEADs in two clean temporary GitHub clones:

- **Website (`main`):** [`ff8504f…7b69d4a` comparison](https://github.com/FreetimeMaker/Luma-Store-Website/compare/ff8504f3d54ffa3cd2ac6035f94c342dc7acbca4...7b69d4a21343ba28d1e3dfe17c21566dacd6ad50), ending at [`7b69d4a21343ba28d1e3dfe17c21566dacd6ad50`](https://github.com/FreetimeMaker/Luma-Store-Website/tree/7b69d4a21343ba28d1e3dfe17c21566dacd6ad50). The delta adds browser games, removes email/webhook entries from `.env.example` without removing those settings from the handlers, adds staged Prettier formatting via Lefthook, and removes the npm Supabase CLI dependency. Next.js 16.4.6 and React 19.3.1 are unchanged; Supabase JS is now `^2.120.0`.
- **Backend (`master`):** [`e7010ad…68258c4` comparison](https://github.com/FreetimeMaker/All-API-Node/compare/e7010ad906104bd8e597634c6e0cf7718b88fd5e...68258c4907d947ff5e34748dbf65120c15cd6d34), ending at [`68258c4907d947ff5e34748dbf65120c15cd6d34`](https://github.com/FreetimeMaker/All-API-Node/tree/68258c4907d947ff5e34748dbf65120c15cd6d34). Only `package.json` and `package-lock.json` changed: Supabase JS `^2.119.0` → `^2.120.0` with a lockfile sync. Package version 2.8.1, the Express route implementation and the Android-only catalog/resolver contract did not change in the source diff.

Android and the separate All-API-FrontEnd were not rechecked. No source builds, dependency installation, migration application, live API, OAuth or browser playback checks were performed. Verified GitHub HEADs do not identify deployed revisions.

**2026-11-30 (previous local source pass), static and read-only.** All nine Luma Store pages were reread. Local HEADs, configured Git origins and `git status --porcelain` were checked for the two locally available source repositories. These are local HEADs, not independently verified latest remote HEADs or deployed revisions; no fetch was performed.

- **Android:** `../Luma-Store-Android`, HEAD [`a9936572f7749dccbd188f2098f5d3510a088256`](https://github.com/FreetimeMaker/Luma-Store-Android/tree/a9936572f7749dccbd188f2098f5d3510a088256), origin `https://github.com/FreetimeMaker/Luma-Store-Android.git`, clean working tree. The complete delta from the previous documented full pin [`4ea4c29121531d7b1e9e1296888d175674c98d2a`](https://github.com/FreetimeMaker/Luma-Store-Android/tree/4ea4c29121531d7b1e9e1296888d175674c98d2a) is the single commit [`a9936572f7749dccbd188f2098f5d3510a088256` “Remove JitPack Group Filter”](https://github.com/FreetimeMaker/Luma-Store-Android/commit/a9936572f7749dccbd188f2098f5d3510a088256): [`settings.gradle.kts`](https://github.com/FreetimeMaker/Luma-Store-Android/blob/a9936572f7749dccbd188f2098f5d3510a088256/settings.gradle.kts) removed `content { includeGroup("com.github.FreetimeMaker.Freetime-Core") }`, leaving JitPack declared without a group filter. The [app build](https://github.com/FreetimeMaker/Luma-Store-Android/blob/a9936572f7749dccbd188f2098f5d3510a088256/app/build.gradle.kts), [version catalog](https://github.com/FreetimeMaker/Luma-Store-Android/blob/a9936572f7749dccbd188f2098f5d3510a088256/gradle/libs.versions.toml), [wrapper](https://github.com/FreetimeMaker/Luma-Store-Android/blob/a9936572f7749dccbd188f2098f5d3510a088256/gradle/wrapper/gradle-wrapper.properties) and [daemon JVM criteria](https://github.com/FreetimeMaker/Luma-Store-Android/blob/a9936572f7749dccbd188f2098f5d3510a088256/gradle/gradle-daemon-jvm.properties) were rechecked: version 4.4.3 (33), min SDK 24, compile SDK 37.2, target SDK 37, Kotlin 2.4.21, AGP 9.5.3, Freetime Core 4.0.2, Gradle 9.9.3 and daemon JVM 21 are unchanged. The component metadata rule is also unchanged; it still rewrites version-4.0.2 Android variant files to `<module>-4.0.2-android.aar` for the listed Freetime modules. That is a declaration, not proof of dependency resolution or artifact publication.
- **Website:** `../Luma-Store-Website`, HEAD [`ff8504f3d54ffa3cd2ac6035f94c342dc7acbca4`](https://github.com/FreetimeMaker/Luma-Store-Website/tree/ff8504f3d54ffa3cd2ac6035f94c342dc7acbca4), origin `https://github.com/FreetimeMaker/Luma-Store-Website.git`, clean working tree. This is unchanged from the earlier documented pin. [Package declarations](https://github.com/FreetimeMaker/Luma-Store-Website/blob/ff8504f3d54ffa3cd2ac6035f94c342dc7acbca4/package.json) were reread: Next.js 16.4.6, React 19.3.1 and Supabase JS `^2.119.2`. Dashboard, submissions and tracked-source descriptions retain evidence at this unchanged source pin, not a new end-to-end verification.
- **Backend, historical only:** [`e7010ad906104bd8e597634c6e0cf7718b88fd5e`](https://github.com/FreetimeMaker/All-API-Node/tree/e7010ad906104bd8e597634c6e0cf7718b88fd5e). No All-API-Node checkout was available in this pass. Backend/API statements retain the previous review, not a 2026-11-30 backend HEAD, status or deployment check. See the [All API reference](../all-api/api-reference.md).
- **Separate frontend, historical only:** No All-API-FrontEnd checkout was available in this pass. Its HEAD, status and current implementation are unverified; references to its submission feed or proxy remain historical.

No client or website builds/tests, dependency resolution, Gradle configuration cache use, app installation, database changes, live API/OAuth checks or secret environment inspection were performed. Local source declarations do not establish remote HEADs, published artifacts, deployed routing, installer availability or runtime behavior. The earlier 2026-11-30 Android pin and its JitPack group-filter statement are superseded by this pass; that entry is retained below as historical evidence.

**2026-11-30 (earlier pass), static and read-only.** All nine existing Luma documentation pages were audited. Local HEADs, configured Git origins and clean working-tree status were checked for the two requested Luma source repositories. These are local HEADs, not independently verified latest remote HEADs; no fetch was performed.

- **Android:** `../Luma-Store-Android`, HEAD [`4ea4c29121531d7b1e9e1296888d175674c98d2a`](https://github.com/FreetimeMaker/Luma-Store-Android/tree/4ea4c29121531d7b1e9e1296888d175674c98d2a), origin `https://github.com/FreetimeMaker/Luma-Store-Android.git`. The complete tracked diff from the previous documented full pin [`4ca4752c99d0d95fae5c92cc16d925050d187b91`](https://github.com/FreetimeMaker/Luma-Store-Android/tree/4ca4752c99d0d95fae5c92cc16d925050d187b91) changes only the [version catalog](https://github.com/FreetimeMaker/Luma-Store-Android/blob/4ea4c29121531d7b1e9e1296888d175674c98d2a/gradle/libs.versions.toml) (AGP 9.5.3, Ktor 3.6.2) and [wrapper](https://github.com/FreetimeMaker/Luma-Store-Android/blob/4ea4c29121531d7b1e9e1296888d175674c98d2a/gradle/wrapper/gradle-wrapper.properties) (9.9.3). The [app build](https://github.com/FreetimeMaker/Luma-Store-Android/blob/4ea4c29121531d7b1e9e1296888d175674c98d2a/app/build.gradle.kts) and [JitPack/AAR configuration](https://github.com/FreetimeMaker/Luma-Store-Android/blob/4ea4c29121531d7b1e9e1296888d175674c98d2a/settings.gradle.kts) were also inspected: version 4.4.3 (33), SDK 37.2/37, three direct Freetime dependencies at 4.0.2 and Notifications catalog-only. Unchanged runtime and CI descriptions retain the earlier pinned static evidence.
- **Website:** `../Luma-Store-Website`, HEAD [`ff8504f3d54ffa3cd2ac6035f94c342dc7acbca4`](https://github.com/FreetimeMaker/Luma-Store-Website/tree/ff8504f3d54ffa3cd2ac6035f94c342dc7acbca4), origin `https://github.com/FreetimeMaker/Luma-Store-Website.git`. This is the same full pin as the prior review. [Package declarations](https://github.com/FreetimeMaker/Luma-Store-Website/blob/ff8504f3d54ffa3cd2ac6035f94c342dc7acbca4/package.json) were reread: Next.js 16.4.6, React 19.3.1, Supabase JS ^2.119.2. Dashboard, submissions and tracked-source behavior retains evidence at this unchanged pin; a clean checkout is not a new end-to-end verification.
- **Backend, historical only:** [`e7010ad906104bd8e597634c6e0cf7718b88fd5e`](https://github.com/FreetimeMaker/All-API-Node/tree/e7010ad906104bd8e597634c6e0cf7718b88fd5e). Backend/API statements retain the previous review, not a 2026-11-30 backend HEAD or status check. See the [All API reference](../all-api/api-reference.md).

No client or website builds/tests, CI, dependency resolution, app installation, database changes, live API/OAuth checks or secret environment inspection were performed. Pinned source/configuration does not establish artifact publication, deployed routing, installer availability or runtime behavior.
