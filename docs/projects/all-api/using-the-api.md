# Using All API

All API exposes versioned HTTP contracts for Freetime Maker services.

## Base URL

Use the origin of your backend deployment, or `http://localhost:3000` for the default local backend. Append the documented `/v1` or `/v2` path, without an `/api` prefix. The inspected clients use `https://api.free-time.me`, but the backend repository no longer declares that hostname in `CNAME`. Production routing was not verified.

## Versioning

Use v2 for new Luma Store and MD-Blog integrations. The current backend does not mount Sol Arcade, GeoWeather or F-Port. Do not silently rewrite a v1 route to v2; treat versions as separate contracts.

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
            { body }
        )
    return body
}
```

The helper is a documentation integration example derived from the [mounted handlers](https://github.com/FreetimeMaker/All-API-Node/blob/cfc6f9cb67719b4716ea78e0fea8623ebf2103e9/src/v2/lumastore/store.js), not a copied SDK or a live-tested request. It returns `null` for empty/non-JSON bodies and includes the parsed error body when available. Add cancellation/timeouts and runtime response validation appropriate to your application.

## Authentication

Protected routes accept the signed-in user's bearer token:

```http
Authorization: Bearer <access-token>
```

Never substitute server credentials for a user token in a distributed client.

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
