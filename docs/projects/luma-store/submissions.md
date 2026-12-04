# App submissions

The standalone website's [submission handler](https://github.com/FreetimeMaker/Luma-Store-Website/blob/8d96f3c824d71fc466c2b6b2c08cef1264c08633/app/api/luma/submissions/route.ts) implements developer draft, final submission and archive operations. It is separate from the submission API in [All-API-FrontEnd](https://github.com/FreetimeMaker/All-API-FrontEnd).

Use the website dashboard for the full publishing workflow. At its historical 2026-11-25 pin, the [Desktop Developer Console](./linux.md) could submit a hosted Android APK and resubmit eligible metadata edits through the website API; its current checkout/HEAD/status were not revalidated. The [Android client](./android.md) can display submissions but no longer edits or resubmits them.

The 2026-12-04 website diff reformats the submission handler; the documented Android/APK boundary remains in place. [Games](./browser-games.md) use a separate publishing flow without APK submission or review. This was not a live publishing test; see [review scope](./index.md#luma-store-source-review).

## Authentication and platform requirements

`POST /api/luma/submissions` requires a Supabase user bearer token. Forge authorization is passed separately through `x-github-token`, `x-gitlab-token` or `x-codeberg-token` when needed for repository verification.

The handler retains only platform entries with `platform: "Android"`, `packageType: "apk"` and a valid HTTP/HTTPS download URL. A final submission without such an entry is rejected. Windows/Linux entries are not accepted as a substitute. Closed-source submissions and a `Proprietary` license type are rejected.

## Before submitting

Prepare the package identity, public source repository, license, display metadata/screenshots and an Android APK download. Use the dashboard form for its full evolving payload rather than guessing a minimal JSON submission from a route name. The endpoint expects a `submission` object; draft and edit controls are separate request fields. HTTP success confirms that save operation, not approval or catalog publication.

## Drafts

Draft saves use `draft: true` and can persist incomplete metadata without final forge verification. Draft progress is clamped to steps 1–3. Updating an existing draft is scoped to the authenticated user's row with status `Draft`.

## Final repository verification

Final submissions require a public repository on GitHub, GitLab or Codeberg. Verification checks the authenticated forge identity's ownership or sufficient write permissions; a public URL alone is not proof of control. Reauthorize the relevant forge if a required provider token is missing or expired.

When separate platform repositories are enabled, the handler also validates repository URLs and complete per-platform metadata/screenshots. This retained data structure does not override the current Android-only platform filter.

## Android Fastlane listing

The website's [Fastlane loader](https://github.com/FreetimeMaker/Luma-Store-Website/blob/8d96f3c824d71fc466c2b6b2c08cef1264c08633/app/dashboard/page.tsx) requires a positive integer Android `versionCode` and a GitHub repository. It tries locales `en-US`, `en-GB`, `de-DE`, `en` and `de`. At least one locale must provide all of the following:

```text
fastlane/metadata/android/<locale>/
  title.txt
  short_description.txt
  full_description.txt
  changelogs/<versionCode>.txt   (or changelogs/default.txt)
  images/phoneScreenshots/      (at least one image)
```

The feature graphic is optional. This layout describes the inspected loader, not a guarantee that a remote repository was fetched successfully. The website's GitHub-only import restriction is narrower than the final API's supported forge verification. Backend read-time enrichment is another implementation with its own caching and pinned-commit behavior; see the [ASP.NET Core Fastlane metadata service](https://github.com/FreetimeMaker/All-API-Node/blob/4f08d3d11ba011501079f0aad2293bec9d592803/Api/Metadata/FastlaneMetadataService.cs).

## Review and updates

Successful final saves enter `Pending`. An existing submission can be resubmitted from `Draft`, `Rejected`, `Approved` or `Changes Requested`; updates are scoped to the user and expected current status. Other edit states return a conflict.

The dashboard provides status/history and reviewer information, Fastlane metadata assistance and published-app metadata editing. Treat the persisted review/publication state as authoritative, not merely the presence of a submission row. A pending update is not proof that the public store has changed.

## Metadata and archiving

Keep display/localized store metadata distinct from version, APK download and release metadata. Updates should retain their association with the existing store app.

The handler also includes authenticated deletion/archive logic. Archiving a published store app sets `archived_at`; the public catalog list excludes archived rows. Do not equate every removal operation with permanent deletion of all related data.

## Visibility troubleshooting

If an app is present in the dashboard but absent from the catalog, inspect review state, publication into store tables, archive state and Android platform metadata before investigating client rendering. The separate All API frontend's previously documented public `/api/luma/apps` route selected `Approved` submission rows; the ASP.NET Core catalog reads `store_apps` instead.

:::callout info Separate frontend not revalidated
`All-API-FrontEnd` was unavailable locally on 2026-11-20. References to its submission feed or proxy describe earlier documentation, not a current source-verified contract.
:::
