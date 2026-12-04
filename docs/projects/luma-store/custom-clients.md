# Building custom Luma Store clients

A custom mobile, desktop, CLI or web client can browse the public catalog without reusing the official UI. The host platform does not change the current catalog's Android-only distribution scope.

The Android app API below was rechecked at the 2026-12-04 backend pin. Game listings are separate from the Android app catalog. The [standalone games routes](./browser-games.md#games-standalone-backend-api) and the website compatibility route have different read contracts. The [website games API](./browser-games.md#games-website-api) lists only browser games on GET, but accepts browser, mobile and desktop listings on authenticated POST. See [review scope](./index.md#luma-store-source-review).

## Source code

- [All-API-Node](https://github.com/FreetimeMaker/All-API-Node/blob/4f08d3d11ba011501079f0aad2293bec9d592803/Api/Features/LumaEndpoints.cs) — backend contract.
- [Luma-Store-Android](https://github.com/FreetimeMaker/Luma-Store-Android/tree/59287a49d3b225fc5cd4387bb949e6813b66aa4a) — native client and F-Droid adapters.
- [Luma-Store-Website](https://github.com/FreetimeMaker/Luma-Store-Website/tree/8d96f3c824d71fc466c2b6b2c08cef1264c08633) — web client and developer workflow.

## Public API

Use the explicit backend paths below. The ASP.NET Core backend also accepts the same routes with an `/api` prefix (for example, `/api/v2/lumastore/apps`).

```text
GET /v2/lumastore/apps
GET /v2/lumastore/apps/:id
GET /v2/lumastore/developers/:id
GET /v2/lumastore/apps/:id/ratings
GET /v2/lumastore/apps/:id/reviews
```

The [backend handlers](https://github.com/FreetimeMaker/All-API-Node/blob/4f08d3d11ba011501079f0aad2293bec9d592803/Api/Features/LumaEndpoints.cs) define the contract. The list endpoint returns an array and accepts `category` (category ID), `platform` and `search` (name matching). It excludes archived apps and normalizes platform rows to Android only. Linux/Windows filters do not return matching apps. `/package-formats` and `package_format` are not implemented.

App detail requests require the catalog's store app ID. Ratings, reviews and per-app favorites resolve either a UUID or a package name. Do not apply that flexible identifier contract to app details.

## Data model

Preserve app ID, package name, developer, description, category, media, repository/license data and the returned platform metadata. App normalization supplies a category name plus selected `platform`, `download_url` and `file_size_mb`. Keep optional fields optional and tolerate additional JSON fields.

The catalog includes public aggregate download counts. Do not request raw download-event rows as a replacement for that metric.

## Ratings and saved apps

Public rating summaries contain `app_id`, `average` and `count`. Reviews support `sort=newest`, `oldest` or `highest` and return at most 100 non-empty review entries.

With the `/v2/lumastore` prefix, use `GET /ratings/me` and `GET /favorites/me` for lists, and `GET`, `PUT` or `DELETE` on `/apps/:id/rating/me` or `/apps/:id/favorite/me` for a single app. Keep these user-owned resources separate from public summaries; deleting one user's rating is not deleting an app's aggregate.
Send a user bearer token from the Luma Store Supabase project. A rating write accepts `{"rating":5,"review_text":"Useful app"}` as JSON: integer rating 1–5, optional trimmed text up to 2,000 characters. Developers cannot rate their own app. Successful deletion returns 204 without JSON.

## Architecture and security

Keep catalog/source adapters, normalized models, application state, UI and platform download/install integration separate. F-Droid data and Luma API responses need their own adapters; the separate All API frontend's `/api/luma/apps` feed is not an interchangeable catalog response.

Public catalog browsing does not need privileged credentials. Never embed service-role keys or email/webhook secrets in a client. Distinguish Supabase user tokens from forge provider tokens used by [tracked sources](./sources.md).

Validate HTTP status, tolerate empty bodies and preserve stable IDs. Installing an APK is Android-specific; a desktop browser of this catalog must not advertise Linux package installation merely because it runs on Linux.

:::callout info Separate frontend not revalidated
`All-API-FrontEnd` was unavailable locally on 2026-11-20. References to its submission feed or proxy describe earlier documentation, not a current source-verified contract.
:::
