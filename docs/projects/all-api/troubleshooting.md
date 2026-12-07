# Troubleshooting

These are suggested checks, not runtime results from the 2026-12-07 review. Use your configured ports/origins and never include credentials in shared logs.

## 404 or outdated endpoint examples

**Check:** Compare the failing URL with the versioned API route. For a local backend:

```bash
curl -i --max-time 5 http://localhost:3000/v2/health
```

**Expected:** The directly mounted health route returns HTTP 200 and `{"status":"ok"}`; frontend-only routes must be requested from Next.js, not Express.

**Fix:** The Express backend maps `/v1` and `/v2` and accepts `/api/v1` and `/api/v2` as aliases. It does not map unversioned `/lumastore`, GeoWeather, F-Port, Sol Arcade or Luma `/package-formats`. Luma Store Games use `/v2/lumastore/games`. Consult the [API Reference](./api-reference.md) before debugging deployment routing.

The inspected Next.js source does not define `/api/luma/apps`, even though the frontend README lists it. Use `/v2/lumastore/apps` on the backend origin for the catalog.

## API returns 401

**Check:** Inspect the failed request in browser developer tools or your client: confirm a `Bearer` user access token is sent, without copying it into an issue. Check the response message and backend logs.

**Expected:** A protected request uses an unexpired user token from the correct Supabase project. Forge authorization does not authenticate a Supabase user.

**Fix:** Send a current Supabase user access token for protected operations. For Luma ratings/favorites it must belong to the dedicated Luma Store project. A forge OAuth token used for source resolution is not a substitute. For a metadata webhook, use its configured bearer secret instead of a user token.

## App details fail but ratings work

**Check:** Compare the identifier in the failed details URL with the `id` returned by the catalog.

**Expected:** Details use a store app ID; success on a package-name rating lookup does not prove the detail URL is valid.

**Fix:** App details query by store app ID. Ratings, reviews and per-app favorites additionally accept a package name. Read the catalog ID rather than applying package-name lookup to every handler.

## Empty catalog or source results

**Check:** Inspect the requested platform and the latest release asset names. On a configured local backend:

```bash
curl -i --max-time 20 "http://localhost:3000/v2/lumastore/apps?platform=Android"
```

**Expected:** A successful catalog request returns JSON containing the available Android entries; no particular entry count is guaranteed. A source needs an APK asset to survive filtering.

**Fix:** The app catalog supports Android, Windows and Linux rows, but the tracked-source resolver still keeps only APK assets. For forge sources, check the latest release, rate limits and token permissions. Games are a separate catalog.

## OAuth returns to an unmounted callback

**Check:** Inspect the login response's `redirectTo` or the browser redirect destination, without sharing token fragments.

**Cause:** The default `/api/v1/auth/callback` now works on the backend. If it returns 404, check that the redirect reaches Express and that the reverse proxy preserves the path. A rejected redirect may instead indicate an origin mismatch or allowlist issue.

**Fix:** Verify the callback origin and scheme, especially behind TLS termination. Configure `TRUSTED_PROXIES` for actual proxy IPs if they supply forwarded headers. For a custom `redirectTo`, check the API origin rules and Supabase redirect allowlist. See [Authentication](./authentication.md#authentication-start-a-generic-oauth-login).

## Frontend proxy returns 503

If the proxy returns HTTP 503 with `API not reachable`, check `API_BASE` and call `/v2/health` from the frontend server's environment. The precheck requires a successful upstream HTTP status and has a two-second abort timer. It is skipped for paths containing `health` or ending in a recognized static asset extension, so `/api/proxy/v2/health` can work even when another proxied path fails the precheck.

The forwarding fetch has a separate 15-second abort timer; a thrown forwarding error returns HTTP 500 with `Proxy failure`. For `/api/health`, inspect the JSON `ok` and `status` fields rather than relying on HTTP 200 alone. A successful backend `/v2/health` does not test database access.

## Supabase operations fail

**Check:** Compare server environment variable names with [Getting Started](./getting-started.md), then inspect the failing database/RPC error and policies in the intended project. Do not print secrets.

**Expected:** The selected project contains the schema/RPCs used by that handler and permits the operation for the requesting user.

**Fix:** Verify project-specific server configuration, schema, RPCs and Row Level Security policies. For Games, also verify that the Luma project has the website’s Games migrations. Never resolve permission errors by exposing a service-role key to a client.

## Backend does not start or health is unreachable

Check `node --version` against the manifest’s `26.x` requirement. Verify `PORT` and the startup log. `npm start` requires `dist/index.js`; run `npm run build` first or use `npm run dev`.

## Documentation and deployment differ

**Check:** Record the source revision and local changes in each relevant checkout:

```bash
git rev-parse HEAD
git status --short
```

Compare them with the revision recorded by your deployment.

**Expected:** A full commit SHA and either an empty status (clean) or a list of local changes. Matching docs does not establish matching deployment routing.

**Fix:** These pages describe the [inspected source revisions](./index.md#all-api-source-review). Docs versions, local revisions and deployed services may differ. Compare the [backend](https://github.com/FreetimeMaker/All-API-Node/tree/42671ec787bb85b4714478257d6314aeaa07d04d) and [frontend](https://github.com/FreetimeMaker/All-API-FrontEnd/tree/81d030be5a3715b4e1ec53b78f898072c1fe9436) revisions with the deployed artifacts; aliases and production availability were not tested.
