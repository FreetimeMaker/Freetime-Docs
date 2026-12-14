# Authentication

The Express backend uses Supabase Auth exclusively; it does not issue its own JWTs or maintain local accounts, sessions or linked identities. Distinguish Supabase user access tokens from forge provider tokens and server-only secrets.

## User authentication

Both versioned routers expose login, logout, callback, current-user and linked-account routes. See the [API Reference](./api-reference.md) for methods and paths.

Protected operations expect:

```http
Authorization: Bearer <supabase-access-token>
```

Generic auth and Wallora validate against the generic Supabase project. Luma Store ratings, favorites and game publishing validate against the dedicated Luma project. A valid token from another project is not sufficient. User-scoped writes (including ratings, favorites and Wallora) forward the validated user's token to Supabase; game publishing instead uses a dedicated Luma service key after authenticating the user and enforcing ownership. Auth compatibility endpoints use `Cache-Control: no-store`.

## Start a generic OAuth login

`GET /v2/auth/login?provider=github` and `GET /v2/auth/login/github` initiate a browser redirect. `POST /v2/auth/login` accepts JSON with `provider`, optional `redirectTo` and `next`; a non-HTML request receives `redirectUrl` and `redirectTo`. Provider availability still depends on the generic Supabase project's configuration.

The default callback is `/api/v1/auth/callback`, including when login starts through v2. That legacy URL now works directly on the backend. The base comes from `SUPABASE_DEFAULT_REDIRECT` or the request origin. Allow the actual callback URL in Supabase. For HTTP(S) redirects, the API permits its own origin, the origin of `SUPABASE_DEFAULT_REDIRECT`, and origins listed in `SUPABASE_ALLOWED_REDIRECT_ORIGINS` (comma separated); it also supports the existing `geoweather://` deep link. Configure only trusted destinations. The login helper appends `next` automatically only for the legacy callback URL when it does not already have a `next` parameter.

`GET /auth/callback` serves the browser callback page. `POST /auth/callback` validates `access_token` with Supabase and returns it with the user and any supplied `refresh_token`; it does not refresh the session. Both suffixes exist under both versions. The browser callback hands tokens off in the destination fragment, not browser local storage. Manage sessions with the Supabase SDK.

## Linked identities and logout

- `GET /auth/me` returns `{ user, linkedAccounts }`; `GET /auth/linked-accounts` returns `{ count, accounts }`. Both read the current Supabase user's `identities`.
- `POST /auth/link-account` accepts only `provider` and optional `redirectTo`, and returns `message`, `provider` and `redirectUrl`. Complete the authorization flow at `redirectUrl`; no identity is created locally. Enable manual identity linking and the provider in Supabase, and allow the redirect in Supabase and All API.
- `DELETE /auth/link-account/:accountId` requires the actual Supabase `identity_id` UUID on the authenticated user's record. Old `acct_*` IDs and payload fields such as `accountId`, `providerUserId` and `metadata` are not supported. Old in-memory links were not migrated. A Supabase identity is not proof of write access to a forge repository.
- `POST /auth/logout` now requires a valid bearer token and reports success only after Supabase confirms global logout. Clear the SDK session on the client too; already issued access tokens may remain valid until expiry.

## VCS provider tokens

The public Luma source resolver can optionally receive a forge OAuth token:

```http
Authorization: Bearer <provider-token>
X-VCS-Provider: github
```

The resolver forwards the token only when `X-VCS-Provider` matches the detected source provider. Supported providers are GitHub, GitLab and Codeberg; `custom:codeberg` also matches Codeberg. This is separate from authenticating a user for ratings/favorites. Anonymous release requests remain possible and may be subject to forge rate limits.

## Developer submissions

Submission verification is implemented separately in the web applications. The standalone Luma website requires a Supabase user bearer token and accepts forge credentials through `x-github-token`, `x-gitlab-token` or `x-codeberg-token`. These headers are not the source resolver's `X-VCS-Provider` contract.

Final submissions require a public supported repository and verify ownership or sufficient write access. Codeberg OAuth requests `openid profile email read:user read:repository write:repository`; the verification path checks ownership or push/admin permission.

## Server-to-server secrets

The backend metadata webhook expects `Authorization: Bearer <LUMASTORE_METADATA_WEBHOOK_SECRET>`. The standalone website's status webhook instead expects `x-luma-webhook-secret` matching `LUMA_STATUS_WEBHOOK_SECRET`. These secrets are neither user sessions nor forge credentials. See the [metadata webhook contract](./api-reference.md#api-reference-luma-store-v2-metadata-database-webhook).

## Client security

Public clients may contain public/publishable Supabase configuration, never service-role credentials, OAuth client secrets, email keys or webhook secrets. Send provider tokens only to the intended trusted endpoint and only for the provider involved.

## Source code

Backend auth routes and configuration were rechecked in the [2026-12-07 local review](./index.md#all-api-source-review). Website submission claims retain their separate pinned review.

- [Backend auth endpoints](https://github.com/FreetimeMaker/All-API-Node/blob/5cb5a5b812e537f9baef0b558619b38177a50b61/src/v2/auth/supabase.ts) and [Supabase configuration](https://github.com/FreetimeMaker/All-API-Node/blob/5cb5a5b812e537f9baef0b558619b38177a50b61/src/lib/supabase.ts)
- [Account/dashboard frontend](https://github.com/FreetimeMaker/All-API-FrontEnd/tree/81d030be5a3715b4e1ec53b78f898072c1fe9436)
- [Standalone Luma website](https://github.com/FreetimeMaker/Luma-Store-Website)
