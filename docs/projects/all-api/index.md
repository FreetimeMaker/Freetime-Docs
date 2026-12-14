---
title: All API
---

# All API

All API is the Express backend for shared Freetime Maker services. A separate Next.js frontend provides account and dashboard functionality; its `/api/*` routes are not backend mounts.

## Choose a task

| You want to… | Start here |
| --- | --- |
| Run a local backend | [Getting Started](./getting-started.md) — install, configure and check process health |
| Call a service | [Using the API](./using-the-api.md) — request helper and catalog examples |
| Look up a contract | [API Reference](./api-reference.md) — mounted routes, parameters and responses |
| Authenticate a request | [Authentication](./authentication.md) — user, forge and webhook credentials |
| Change or diagnose the backend | [Development](./development.md) or [Troubleshooting](./troubleshooting.md) |

## Verified scope and versions

| Component | Source declaration / scope |
| --- | --- |
| [All-API-Node](https://github.com/FreetimeMaker/All-API-Node/tree/5cb5a5b812e537f9baef0b558619b38177a50b61) | API **2.8.4**, Express **5**, TypeScript and Node.js **26.x** |
| Backend mounts | `/v1` and `/v2`: health, generic Supabase auth and Wallora; v2 additionally provides Luma Store (including Games); `/api/v1` and `/api/v2` are compatibility aliases |
| [All-API-FrontEnd](https://github.com/FreetimeMaker/All-API-FrontEnd/tree/81d030be5a3715b4e1ec53b78f898072c1fe9436) | Package **2.2.0**, Next.js **16.4.6**, React **19.3.1**; see [frontend setup](./getting-started.md#getting-started-optional-accountdashboard-frontend) |
| Luma distribution | Android, Windows and Linux catalog rows; tracked releases remain APK-only |

Versions are source declarations, not release or deployment claims. The v1 version-info handler marks v1 deprecated; use v2 for new integrations. GeoWeather, F-Port and Sol Arcade are not mounted in the inspected backend.

## Request boundaries

Clients call the backend origin plus an explicit versioned path, for example `/v2/lumastore/apps`. Supabase supplies authentication and database access. Luma Store uses a dedicated project rather than the generic auth project. Public catalog reads, user-scoped writes and server-only metadata synchronization have different credential requirements.

:::callout warning Deployment is a separate check
The Android client uses `https://api.free-time.me/v2/lumastore`; the standalone website uses an unversioned `/lumastore` alias. The unversioned `/lumastore` alias is not mapped by the backend. The repository does not declare a production hostname. Production DNS, rewrites and availability were not tested.
:::

## Source review

**Local source delta, 2026-12-14.** Clean [All-API-Node `5cb5a5b`](https://github.com/FreetimeMaker/All-API-Node/tree/5cb5a5b812e537f9baef0b558619b38177a50b61) removes the MD-Blog router, discovery entries and blog cache matching; it updates Helmet to `^9.0.0` and Lefthook to `^2.3.3`. API 2.8.4 and Node.js 26.x remain unchanged. The frontend revision is unchanged. No live routes or backend tests were run.

**Local source delta, 2026-12-11.** Clean `All-API-Node` HEAD [`ba49dad`](https://github.com/FreetimeMaker/All-API-Node/tree/ba49dad1e4627dd6ce8ed2e8a206bc328e487a7d) updates Helmet to `^8.3.1` and the development dependency Lefthook to `^2.3.2`. The other change since `42671ec` is a regression-test update for Luma release assets and desktop catalog rows; no route implementation changed. API **2.8.4** and Node.js **26.x** remain source declarations. The frontend was not re-reviewed. No fetches, app runs, builds, tests, live requests or secret inspection were performed; the deployed backend revision was not verified.

**Previous local source review, 2026-12-07.** Clean `All-API-Node` HEAD [`42671ec`](https://github.com/FreetimeMaker/All-API-Node/tree/42671ec787bb85b4714478257d6314aeaa07d04d) is six commits ahead of `4f08d3d`, zero behind. Reviewed runtime/build declarations, router mounts, Supabase and auth wiring, Luma platform selection, the tracked-source resolver, metadata tooling and public response caching. The manifest requires Node.js `26.x`; the README still says 24.

The clean `All-API-Frontend` checkout matches `81d030b`. The route tree, health/proxy configuration and login callback were rechecked; the frontend has no `/api/luma/apps` or `/api/luma/submissions` handler. No remotes were fetched, no apps, builds or tests were run, and no secret files, live services or deployments were checked.

### Historical .NET review

**Backend source and setup review, 2026-12-04.** Verified remote HEAD in a clean temporary clone of [All-API-Node `4f08d3d11ba011501079f0aad2293bec9d592803`](https://github.com/FreetimeMaker/All-API-Node/tree/4f08d3d11ba011501079f0aad2293bec9d592803). Checked the .NET project and SDK pin, listener and route mappings, configuration, Docker files, metadata repair and webhook code, and regression runner. This revision replaces the Node/Express runtime with ASP.NET Core; it adds no SQL migrations. The frontend was not re-reviewed and retains its existing pin.

Using .NET SDK `10.0.404` in a container, the Release build and all 46 regression cases passed. Both `/v2/health` and `/api/v2/health` returned HTTP 200 and `{"status":"ok"}` on the local listener. No production deployment, frontend, or live Supabase or GitHub integration was tested.

### Earlier reviews

**GitHub HEAD comparison, 2026-12-02.** Inspected clean temporary clones, read-only.

- [All-API-Node `68258c4907d947ff5e34748dbf65120c15cd6d34`](https://github.com/FreetimeMaker/All-API-Node/tree/68258c4907d947ff5e34748dbf65120c15cd6d34) compared with the prior docs pin `e7010ad906104bd8e597634c6e0cf7718b88fd5e`: only `package.json` and `package-lock.json` changed. The manifest updates `@supabase/supabase-js` to `^2.120.0`; package version, start script and handler source are unchanged.
- [All-API-FrontEnd `81d030be5a3715b4e1ec53b78f898072c1fe9436`](https://github.com/FreetimeMaker/All-API-FrontEnd/tree/81d030be5a3715b4e1ec53b78f898072c1fe9436) compared with the prior docs pin `e2876bcb4728d41edb0504199f07e6649fd695d5`: dependency declarations and the lockfile changed, `.env.example` was shortened, unused starter SVGs were removed, and tracked `supabase/.temp` files were removed and the directory ignored. App Router, proxy, OAuth, and migration source are unchanged.

This was a static source comparison, not a deployment check. No upstream dependency installs, app builds or tests, database operations, or live API requests were run. Other projects were not re-reviewed.

**GitHub HEAD comparison, 2026-12-02.** Inspected clean temporary clones, read-only.

- [All-API-Node `68258c4907d947ff5e34748dbf65120c15cd6d34`](https://github.com/FreetimeMaker/All-API-Node/tree/68258c4907d947ff5e34748dbf65120c15cd6d34) compared with the prior docs pin `e7010ad906104bd8e597634c6e0cf7718b88fd5e`: only `package.json` and `package-lock.json` changed. The manifest updates `@supabase/supabase-js` to `^2.120.0`; package version, start script and handler source are unchanged.
- [All-API-FrontEnd `81d030be5a3715b4e1ec53b78f898072c1fe9436`](https://github.com/FreetimeMaker/All-API-FrontEnd/tree/81d030be5a3715b4e1ec53b78f898072c1fe9436) compared with the prior docs pin `e2876bcb4728d41edb0504199f07e6649fd695d5`: dependency declarations and the lockfile changed, `.env.example` was shortened, unused starter SVGs were removed, and tracked `supabase/.temp` files were removed and the directory ignored. App Router, proxy, OAuth, and migration source are unchanged.

This was a static source comparison, not a deployment check. No upstream dependency installs, app builds or tests, database operations, or live API requests were run. Other projects were not re-reviewed.

**Reviewed 2026-11-20** (terminal date), read-only. Checked package/scripts, entry-point and versioned mounts, auth/Wallora/blog handlers, Supabase configuration, Luma catalog/resolver and metadata synchronization/webhook code at [All-API-Node `f743d19fd760a7a337e23e1af8ddff9fa1c3708b`](https://github.com/FreetimeMaker/All-API-Node/tree/f743d19fd760a7a337e23e1af8ddff9fa1c3708b). The checkout was clean. Client routing and token usage were cross-checked in the [Luma source review](../luma-store/index.md#luma-store-source-review).

**Frontend reviewed 2026-11-25**, read-only in a temporary clone of remote HEAD [All-API-FrontEnd `e2876bcb4728d41edb0504199f07e6649fd695d5`](https://github.com/FreetimeMaker/All-API-FrontEnd/tree/e2876bcb4728d41edb0504199f07e6649fd695d5). Checked package scripts and versions, the environment template, App Router route inventory, health/proxy handlers and OAuth wiring.

**Backend delta reviewed 2026-11-25**, read-only in a temporary clone of remote HEAD [All-API-Node `e7010ad906104bd8e597634c6e0cf7718b88fd5e`](https://github.com/FreetimeMaker/All-API-Node/tree/e7010ad906104bd8e597634c6e0cf7718b88fd5e). Compared with local HEAD `f743d19fd760a7a337e23e1af8ddff9fa1c3708b`: only `CNAME` and `package.json` changed; handler source was unchanged and was not re-reviewed.

**Local backend recheck 2026-11-30** (developer-provided review date), static and read-only at clean HEAD [`e7010ad906104bd8e597634c6e0cf7718b88fd5e`](https://github.com/FreetimeMaker/All-API-Node/tree/e7010ad906104bd8e597634c6e0cf7718b88fd5e). Read all seven pages in this documentation section and checked the current package, entry point, v2 mounts, Supabase configuration, auth callback and Luma route definitions. A full tracked diff from `f743d19` confirms that only `package.json` (Axios ^1.21.1 and dotenv ^18.0.10) and the deleted `CNAME` changed; handler source is unchanged. Existing frontend and other client claims retain the separate historical reviews above; those projects were not re-inspected in this recheck.

**Correction 2026-11-30** (same clean local pin, static only): [`src/lib/sync-luma-metadata.js`](https://github.com/FreetimeMaker/All-API-Node/blob/e7010ad906104bd8e597634c6e0cf7718b88fd5e/src/lib/sync-luma-metadata.js) calls `dotenv.config({ quiet: true })`, so the claim that the synchronization CLI does not load dotenv was wrong in [Development](./development.md). The two generic backend source links in these pages are now pinned to [All-API-Node `e7010ad906104bd8e597634c6e0cf7718b88fd5e`](https://github.com/FreetimeMaker/All-API-Node/tree/e7010ad906104bd8e597634c6e0cf7718b88fd5e). Frontend and other client claims were not re-inspected.

No app builds, app tests, dependency installs, database operations, downloads or live API calls were run for this recheck. No local secret environment files were read. Local HEAD was inspected without fetching remotes; it is not evidence of current remote HEAD or a deployed version.
