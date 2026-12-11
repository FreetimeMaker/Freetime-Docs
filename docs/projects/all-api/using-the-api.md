# Using All API

These examples target the Express/TypeScript backend (API **2.8.4**), reviewed at [`ba49dad`](https://github.com/FreetimeMaker/All-API-Node/tree/ba49dad1e4627dd6ce8ed2e8a206bc328e487a7d) on **2026-12-11**. The deployed revision was not verified.

## Base URL

Use the backend deployment origin or `http://localhost:3000` after starting the backend with `npm run dev` or `npm run build` followed by `npm start`.

Append the documented `/v1` or `/v2` path. The backend also accepts `/api/v1` and `/api/v2` aliases; these are not routes on the separate Next.js origin. Previously inspected clients use `https://api.free-time.me`; production routing was not verified.

## Versioning

Use v2 for Luma Store (including Games) and MD-Blog. `GET /v2` returns version information; `GET /v2/health` is a lightweight health check. Replace old discovery URLs `/v1/v1` and `/v2/v2` with `/v1` and `/v2`. The current backend does not mount Sol Arcade, GeoWeather or F-Port APIs. Do not silently rewrite v1 resource paths to v2.

## Shared request helper

```js
const API_BASE = 'http://localhost:3000' // Replace with your deployed backend origin when needed.

async function api(path, options = {}) {
    const response = await fetch(API_BASE + path, {
        ...options,
        headers: { Accept: 'application/json', ...options.headers },
    })
    const body = await response.json().catch(() => null)
    if (!response.ok)
        throw Object.assign(
            new Error(
                body?.message || body?.error || `HTTP ${response.status}`
            ),
            { status: response.status, body }
        )
    return body
}
```

The helper is a documentation integration example derived from the [mounted handlers](https://github.com/FreetimeMaker/All-API-Node/blob/ba49dad1e4627dd6ce8ed2e8a206bc328e487a7d/src/v2/lumastore/store.ts), not a copied SDK or a live-tested request. It returns `null` for empty/non-JSON bodies and includes the parsed error body when available. Add cancellation/timeouts and runtime response validation appropriate to your application.

## Authentication

Protected routes accept the signed-in user's bearer token:

```http
Authorization: Bearer <access-token>
```

Use a generic-project token for Auth and Wallora, and a Luma-project token for personal Luma data and game publishing. Never substitute server credentials for a user token in a distributed client. Existing integrations should update [linked-identity and logout calls](./authentication.md#authentication-linked-identities-and-logout) before switching backends.

## Luma Store example

```js
const apps = await api('/v2/lumastore/apps?platform=Android')
// Use a real catalog ID rather than a fictional package name.
const first = apps[0]
const details = first
    ? await api(`/v2/lumastore/apps/${encodeURIComponent(first.id)}`)
    : null
const ratings = first
    ? await api(`/v2/lumastore/apps/${encodeURIComponent(first.id)}/ratings`)
    : null
```

The catalog retains Android, Windows and Linux platform rows. The case-insensitive `platform` filter selects a matching row and excludes nonmatching apps from the list. App details still return the app with null selected download fields if there is no match. Without a filter, Android is preferred, then the first supported row. No `/package-formats` route or `package_format` filter is implemented. Ratings accept a UUID or package name; app details use the store app ID.

For JSON writes, set `Content-Type: application/json` and serialize the body. The helper tolerates empty responses, including successful 204 deletes. Protected Luma routes require a token from Luma Store's Supabase project.

## Luma Games example

```js
const { games } = await api('/v2/lumastore/games?platform=desktop&limit=20')
const selected = games[0]
    ? await api(`/v2/lumastore/games/${encodeURIComponent(games[0].id)}`)
    : null
const game = selected?.game ?? null
```

Games have a separate response shape and support browser, mobile and desktop platforms. Public reads only show published games. `POST /v2/lumastore/games` creates a game or replaces an owned game's editable fields when `id` is supplied. See the [Games contract](./api-reference.md#api-reference-luma-store-v2-games-catalog-and-publishing) before sending writes.

## MD-Blog example

```js
const { posts } = await api('/v2/blog/posts')
const post = posts.length
    ? await api(`/v2/blog/posts/${encodeURIComponent(posts[0].slug)}`)
    : null
const { categories } = await api('/v2/blog/categories')
```

The posts endpoint can filter categories and returns posts ordered by release timestamp. Post details include the Markdown body.

## Compatibility

Ignore unknown optional response fields, validate fields your feature requires and handle HTTP errors separately from successful empty results.
