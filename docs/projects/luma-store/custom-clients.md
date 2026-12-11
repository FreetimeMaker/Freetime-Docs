# Building custom Luma Store clients

A custom mobile, desktop, CLI or web client can browse the public catalog without reusing the official UI. The backend catalog exposes Android, Windows and Linux platform rows; that is not a claim about support in each official client.

The app API below was rechecked at the 2026-12-07 backend pin. Game listings are separate from the app catalog. The [standalone games routes](./browser-games.md#games-standalone-backend-api) and the website compatibility route have different read contracts. The [website games API](./browser-games.md#games-website-api) lists only browser games on GET, but accepts browser, mobile and desktop listings on authenticated POST. See [review scope](./index.md#luma-store-source-review).

## Source code

- [All-API-Node](https://github.com/FreetimeMaker/All-API-Node/blob/ba49dad1e4627dd6ce8ed2e8a206bc328e487a7d/src/v2/lumastore/store.ts) — backend contract.
- [Luma-Store-Android](https://github.com/FreetimeMaker/Luma-Store-Android/tree/59287a49d3b225fc5cd4387bb949e6813b66aa4a) — native client and F-Droid adapters.
- [Luma-Store-Website](https://github.com/FreetimeMaker/Luma-Store-Website/tree/56537c0df7e755e308d9def947c7cd41368c9a58) — web client and developer workflow.

## Public API

Use the explicit backend paths below. The Express backend also accepts the same routes with an `/api` prefix (for example, `/api/v2/lumastore/apps`).

```text
GET /v2/lumastore/apps
GET /v2/lumastore/apps/:id
GET /v2/lumastore/developers/:id
GET /v2/lumastore/apps/:id/ratings
GET /v2/lumastore/apps/:id/reviews
```

The [backend handlers](https://github.com/FreetimeMaker/All-API-Node/blob/ba49dad1e4627dd6ce8ed2e8a206bc328e487a7d/src/v2/lumastore/store.ts) define the contract. The list endpoint returns an array and accepts `category` (category ID), `platform` and `search` (name matching). It excludes archived apps and keeps Android, Windows and Linux rows. A case-insensitive `platform` filter selects matching download metadata; without it, Android is preferred, then the first supported row. Detail requests also accept `platform`, but do not exclude the app for a missing match. `/package-formats` and `package_format` are not implemented.

App detail requests require the catalog's store app ID. Ratings, reviews and per-app favorites resolve either a UUID or a package name. Do not apply that flexible identifier contract to app details.

## Data model

Preserve app ID, package name, developer, description, category, media, repository/license data and the returned platform metadata. App normalization supplies a category name plus selected `platform`, `download_url` and `file_size_mb`. Keep optional fields optional and tolerate additional JSON fields.

The catalog includes public aggregate download counts. Do not request raw download-event rows as a replacement for that metric.

## Ratings and saved apps

Public rating summaries contain `app_id`, `average` and `count`. Reviews support `sort=newest`, `oldest` or `highest` and return at most 100 non-empty review entries.

With the `/v2/lumastore` prefix, use `GET /ratings/me` and `GET /favorites/me` for lists, and `GET`, `PUT` or `DELETE` on `/apps/:id/rating/me` or `/apps/:id/favorite/me` for a single app. Keep these user-owned resources separate from public summaries; deleting one user's rating is not deleting an app's aggregate.
Send a user bearer token from the Luma Store Supabase project. A rating write accepts `{"rating":5,"review_text":"Useful app"}` as JSON: integer rating 1–5, optional trimmed text up to 2,000 characters. Developers cannot rate their own app. Successful deletion returns 204 without JSON.

## Architecture and security

Keep catalog/source adapters, normalized models, application state, UI and platform download/install integration separate. F-Droid data and Luma API responses need their own adapters; the separate All API frontend does not implement `/api/luma/apps` at the checked pin.

Public catalog browsing does not need privileged credentials. Never embed service-role keys or email/webhook secrets in a client. Distinguish Supabase user tokens from forge provider tokens used by [tracked sources](./sources.md).

Validate HTTP status, tolerate empty bodies and preserve stable IDs. Installing an APK is Android-specific; only offer download or install actions supported by the returned platform metadata and your client.
