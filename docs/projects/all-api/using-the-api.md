# Using All API

All API exposes versioned HTTP contracts for Freetime Maker services. These examples target the ASP.NET Core / .NET 10 replacement (API **2.8.2**), reviewed **2026-12-04** at [`4f08d3d`](https://github.com/FreetimeMaker/All-API-Node/tree/4f08d3d11ba011501079f0aad2293bec9d592803) against `cfc6f9c`.

## Base URL

Use the backend deployment origin or `http://localhost:3000` for a default local run. Docker Compose maps host port 3000 to container port 8080. To run directly, use `dotnet run --project Api/AllApi.csproj` with the .NET 10 SDK and exported configuration; `dotnet run` does not automatically load `.env`. Compose loads `.env` through `env_file`. The former Node start command no longer applies.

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

The helper is a documentation integration example derived from the [mounted handlers](https://github.com/FreetimeMaker/All-API-Node/blob/4f08d3d11ba011501079f0aad2293bec9d592803/Api/Features/LumaEndpoints.cs), not a copied SDK or a live-tested request. It returns `null` for empty/non-JSON bodies and includes the parsed error body when available. Add cancellation/timeouts and runtime response validation appropriate to your application.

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

The current catalog exposes Android platform rows only. Linux/Windows filtering does not return matching apps, and `/package-formats` / `package_format` are not implemented. Ratings accept a UUID or package name; app details use the store app ID.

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
