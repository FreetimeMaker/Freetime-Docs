# API Reference

**Source reviewed 2026-12-11:** [All-API-Node `ba49dad`](https://github.com/FreetimeMaker/All-API-Node/tree/ba49dad1e4627dd6ce8ed2e8a206bc328e487a7d) is API **2.8.4**, built with Express and TypeScript. Paths below use the direct backend form; `/api/v1/...` and `/api/v2/...` are also mounted. This is a source review, not a deployment check.

## Entry point and version information

```text
GET /          backend welcome/endpoint summary
GET /v1        legacy version information (deprecated)
GET /v2        v2 version information
```

The old `/v1/v1` and `/v2/v2` information paths are no longer mapped. Discovery JSON is descriptive, not a routing table: its blog examples omit `/v2`. Use the actual paths below. Static files are served under `/assets`.

## Shared routes

Both `/v1` and `/v2` expose these suffixes:

```text
GET    /health
GET    /auth/config
GET    /auth/login
GET    /auth/login/:provider
POST   /auth/login
POST   /auth/logout
GET    /auth/me
GET    /auth/linked-accounts
POST   /auth/link-account
DELETE /auth/link-account/:accountId
GET    /auth/callback
POST   /auth/callback
GET    /wallora/wallpapers
GET    /wallora/wallpapers/:id
POST   /wallora/wallpapers/:id/purchase
POST   /wallora/wallpapers
```

`GET /v2/health` returns `{"status":"ok"}`; v1 also returns `service`, a UTC `timestamp` and `checks`. Both versions use the same auth and Wallora handlers. Health does not verify Supabase connectivity.

### Shared handler behavior

| Routes (after `/v1` or `/v2`) | Request / authorization |
| --- | --- |
| `GET /auth/config` | Public configuration booleans (`configured`, `hasUrl`, `hasAnonKey`), including generic-project fallback settings; not a connectivity check |
| `GET /auth/login`, `GET /auth/login/:provider`, `POST /auth/login` | Start generic-project OAuth; GET redirects, JSON POST returns redirect information; see [callback setup](./authentication.md#authentication-start-a-generic-oauth-login) |
| `GET /auth/me`, `GET /auth/linked-accounts` | Generic-project user bearer token; returns current Supabase identities |
| `POST /auth/link-account` | User token; JSON `provider` and optional `redirectTo` only; returns a Supabase identity authorization URL |
| `DELETE /auth/link-account/:accountId` | User token; `accountId` must be the actual Supabase `identity_id` UUID on the caller's record |
| `POST /auth/logout` | Requires a valid user bearer token; calls Supabase global logout; clear the client session too |
| `GET /auth/callback`, `POST /auth/callback` | Browser callback page / user token validation; not a Luma submission endpoint |
| `GET /wallora/wallpapers`, `GET /wallora/wallpapers/:id` | Public reads; list supports exact `category` filtering |
| `POST /wallora/wallpapers/:id/purchase` | Generic-project user token; records a purchase, returns 201; duplicate purchase returns 400 |
| `POST /wallora/wallpapers` | Generic-project user token; upserts supplied JSON with `created_by` set to the authenticated user, returns 201 |

Wallora price presentation uses Android detection plus `x-app-id` (or `x-requested-with`) equal to `com.freetime.wallora` to show zero cost and retain `original_cost`. These client-supplied headers are not authentication or payment verification. The purchase handler records a row; it does not implement a payment-provider checkout. Database permissions remain relevant to writes.

## Luma Store — v2

All paths in this section are relative to `/v2/lumastore`.

### Public catalog and profiles

```text
GET /apps
GET /apps/:id
GET /developers/:id
GET /apps/:id/ratings
GET /apps/:id/reviews
```

`/apps` returns an array, excludes archived apps, and accepts `category` (category ID) and `search` (case-insensitive name matching). The catalog retains Android, Windows and Linux platform rows. The case-insensitive `platform` filter selects a matching row and excludes nonmatching apps from the list. App details still return the app with null selected download fields if there is no match. Without a filter, Android is preferred, then the first supported row. No `/package-formats` route or `package_format` filter is implemented.

App details query the store app ID directly. Rating, review and per-app favorite handlers instead resolve either an app UUID or a package name. Do not assume package-name lookup is supported by the app detail handler. Unlike the list, the detail query does not itself filter `archived_at`; catalog exclusion is not an authorization guarantee.

Ratings return `app_id`, `average` and `count`. Reviews return up to 100 non-empty reviews with `rating`, `review_text` and `updated_at`; supported sort branches include `newest` (default), `oldest` and `highest`. Download counts use the public `luma_app_download_count` RPC, not raw download-event access.

Catalog reads enrich listings from developer profiles and GitHub Fastlane without writing to the database. The importer reads all valid Android locale directories at one Git commit, uses a complete preferred locale for missing translated fields, and looks for the requested version-code changelog before `default.txt`. The bounded metadata cache lasts five minutes on success; failed refreshes fall back to stored content and retry after one minute.

### Metadata database webhook

```text
POST /metadata/webhook
```

This server-to-server endpoint requires `Authorization: Bearer <LUMASTORE_METADATA_WEBHOOK_SECRET>`, not a user or forge token. It accepts a database event with `schema: "public"`, `table` equal to `store_apps`, `luma_submissions` or `store_app_platforms`, `type` equal to `INSERT` or `UPDATE`, and a UUID `record.id`. It rereads database rows using that identity; payload metadata/ownership is not trusted.

Missing webhook-secret configuration returns 503, invalid authorization 401 and invalid event shape 400. Successful synchronization returns JSON with `ok: true` and synchronization details; inactive records or records without Android artifacts can be reported as skipped. Failed/incomplete synchronization returns 503 and asks the caller to retry. Responses use `Cache-Control: no-store`. The server also needs `LUMASTORE_SUPABASE_SERVICE_ROLE_KEY` for writes. This is distinct from the frontend's status webhook. Webhooks run after the database write, always fetch fresh metadata and are not a publication gate. Pending submissions do not overwrite older published releases. App and platform updates are separate writes; retry failed deliveries rather than assuming automatic retry. The backend body limit is 5 MiB for this endpoint and 100 KiB for ordinary requests.

For manual repair, `node dist/lib/sync-luma-metadata.js` (after `npm run build`) previews published app changes. Append `--apply` to write changes with the dedicated Luma service-role key. Routine synchronization uses the webhook, not the repair command.

### Authenticated user data

```text
GET    /favorites/me
GET    /apps/:id/favorite/me
PUT    /apps/:id/favorite/me
DELETE /apps/:id/favorite/me
GET    /ratings/me
GET    /apps/:id/rating/me
PUT    /apps/:id/rating/me
DELETE /apps/:id/rating/me
```

Send the Luma Store Supabase access token as a bearer token. Rating writes accept JSON such as `{"rating":5,"review_text":"Useful app"}`. The rating must be an integer from 1 to 5; trimmed review text may contain at most 2,000 characters. Developers cannot rate their own app. Successful rating/favorite deletion returns **204**, without a JSON body.

### Tracked release sources

```text
GET /sources/resolve?url=<https-url>&platform=Android
```

Supported forge hosts are `github.com`, `gitlab.com` and `codeberg.org`; other HTTPS URLs are treated as direct downloads. URLs must use the default HTTPS port and contain no user credentials. Forge lookup requests the latest release. Only assets whose names end in `.apk` survive the current Android-only filter. MSIX and AppImage are not recognized by the release-asset classifier. Non-APK direct URLs can therefore resolve successfully with an empty asset list. This filter is separate from selection of existing desktop catalog rows.

The response contains `source_url`, `provider`, `version`, `title`, `published_at` and `assets`. Provider credentials are optional; see [Authentication](./authentication.md).

### Games catalog and publishing

Games use the separate `public.games` catalog, not the app catalog above. The Luma Store Website's existing Games migrations must already be applied.

| Method and path (under `/v2/lumastore`) | Result |
| --- | --- |
| `GET /games` | `{ "games": [...] }`, published games only |
| `GET /games/:id` | `{ "game": {...} }`; 404 for missing or unpublished games |
| `POST /games` | Creates a game (201), or updates an owned game when `id` is supplied (200), returning `{ "game": {...} }` |

List filters: `id` (UUID), `platform` (`browser`, `mobile`, `desktop`), `category` (`arcade`, `puzzle`, `action`, `strategy`, `sports`, `other`), `search` (title/description, up to 200 characters), `limit` (1–100, default 100) and `offset` (nonnegative, default 0). Results are ordered by `created_at` descending, then `id` ascending. Passing `status` does not expose drafts.

Publishing requires a Luma user bearer token and the server's dedicated `LUMASTORE_SUPABASE_SERVICE_ROLE_KEY`. Send `title`, `description`, `instructions`, `category`, `status` (`draft` or `published`), and optionally `platform` (default `browser`), `id`, `play_url`, `download_url`, `cover_url` and `source_url`. Title is limited to 120 Unicode characters; description and instructions to 5,000 each. Updates are full replacements: omitted optional URLs become null. Browser games require `play_url` and cannot have `download_url`; mobile/desktop games cannot have `play_url` and require `download_url` when published. URLs must pass public HTTPS URL validation; the API does not fetch them. The server derives ownership from the session, rejects unknown/read-only fields, and returns 404 for an inaccessible update. Invalid input returns 400, an invalid session 401, and missing publishing configuration 503. These routes do not expose gameplay services such as saves or leaderboards.

## MD-Blog — v2

```text
GET /v2/blog/posts
GET /v2/blog/posts/:slug
GET /v2/blog/categories
```

The router reads Markdown from the MD-Blog repository. Lists return `{posts: [...]}` ordered by descending `releaseTimestamp`; `category` accepts comma-separated names and requires all requested categories (case-insensitive). Each summary contains `slug`, `title`, `releaseTimestamp` and `categories`; details add `markdown`. Categories return `{categories: [...]}`. Invalid/missing post slugs return 404; upstream loading failures return 502.

## Public response caching

Eligible unauthenticated HTTP 200 JSON responses for blog, app, developer, public ratings/reviews and game GET routes receive `Cache-Control: public, max-age=15` and `Vercel-CDN-Cache-Control: public, s-maxage=60`. For those routes, requests with an Authorization header, errors, responses setting cookies and responses marked private/no-cache/no-store receive `no-store`. These headers do not establish that a CDN is active.

## Separate frontend routes

These handlers are on the separate Next.js origin, not the Express backend. The [local frontend checkout](./index.md#all-api-source-review) matches the previously reviewed pin.

| Method | Next.js path | Behavior |
| --- | --- | --- |
| GET | `/api/health` | Checks `API_BASE/v2/health` with a three-second abort timer. An upstream HTTP response is wrapped in HTTP 200 JSON with `ok`, `status` and `body`; a fetch failure returns HTTP 503. |
| GET, POST, PUT, DELETE, PATCH | `/api/proxy/[...path]` | Forwards to `API_BASE` with the captured path and query string. Most paths require a successful `/v2/health` precheck. |
| POST | `/api/luma/status-webhook` | Frontend Luma status notification handler, distinct from the backend metadata sync webhook. |
| POST | `/api/support` | Support ticket submission handler. |
| POST | `/api/payment/verify` | Solana payment verification handler. |

The frontend README mentions `/api/luma/apps` and `/api/luma/submissions`, but neither has a handler in the inspected route tree. For the backend catalog, use `/v2/lumastore/apps`.

The separately inspected Luma website has its own submission handler; see [App submissions](../luma-store/submissions.md).

## Errors

Check HTTP status and handle empty/204 responses before parsing JSON. Error mapping is handler-specific: some database failures are returned as 401 or 404 as well as genuine authentication/missing-resource errors. Read `error` and `message` where present; do not infer the underlying cause from status alone.
