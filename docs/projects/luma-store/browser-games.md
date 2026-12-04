# Games

The Luma Store website lists published browser, mobile and desktop games at `/games`, with individual listings at `/games/<id>`. Browse, search or filter by platform and category without signing in. This catalog is separate from Android app listings, APK submissions and tracked release sources.

## Playing or downloading a game

A browser game loads only after you choose to load it. The player uses a sandboxed iframe with scripts, pointer lock, forms and fullscreen allowed, but without same-origin privileges. It sends no referrer and does not give the game access to your Luma session. The game host can still receive your IP address and connection information; external cover images may load before you choose to play. Use **Unload game** to remove the player frame.

Mobile and desktop listings link to an external download destination instead of loading an iframe. Listing a game does not make Luma Store its package host or installer.

## Publishing a game

1. Sign in and open **Games** at `/dashboard/games`. Each listing has one platform: **Browser**, **Mobile** or **Desktop**.
2. Enter a title (up to 120 characters), description and instructions (up to 5,000 characters each), and a category (`arcade`, `puzzle`, `action`, `strategy`, `sports` or `other`). Cover and source URLs are optional.
3. Browser games require a play URL even for drafts and do not accept a download URL. Use an external public HTTPS host that permits iframe embedding. Mobile and desktop games do not accept a play URL and require an external public HTTPS download URL to publish; drafts may omit it. The dashboard does not upload or host game files.
4. Save as **Draft** to keep the listing private, or choose **Published** to make it public without moderator review. Save a published listing as **Draft** to unpublish it. Published metadata, URLs and the developer identifier are public.

The website validates URLs syntactically, rejecting credentials, custom ports and the website's own origin. It does not resolve or fetch the URLs on the server. A saved URL does not prove that an embed or download works.

## Website API

The [Next.js games handler](https://github.com/FreetimeMaker/Luma-Store-Website/blob/8d96f3c824d71fc466c2b6b2c08cef1264c08633/app/api/luma/games/route.ts) remains separate from the standalone backend’s versioned games API.

- `GET /api/luma/games` is **browser-only**. It reads the `browser_games` compatibility view and returns `{ games: [...] }` with up to 100 published rows, newest first, in the original response shape (no `platform` or `download_url`). Optional `?id=<uuid>` filters the array; an unpublished, missing or non-browser game yields an empty array. A malformed ID returns 400. The website's full catalog instead reads `games` through Supabase.
- `POST /api/luma/games` takes a Luma Supabase user bearer token and a game object, not an APK submission payload. It writes all three platforms to `games`, defaults an omitted `platform` to `browser`, and enforces the platform-specific URL rules above. Without `id` it creates a listing (201); with `id` it replaces the editable fields on an owned listing (200). Both return `{ game: ... }` with `platform` and `download_url`. Ownership comes from the verified session, not the payload. Invalid input returns 400 with field errors when applicable, missing or invalid sessions return 401, and missing or non-owned update targets return 404.

## Standalone backend API

The [ASP.NET Core games handlers](https://github.com/FreetimeMaker/All-API-Node/blob/4f08d3d11ba011501079f0aad2293bec9d592803/Api/Features/GameEndpoints.cs) use the same `games` table as the website. They accept `/v2/lumastore/games` or `/api/v2/lumastore/games` and require the website’s games schema in the configured Luma Supabase project.

- `GET /v2/lumastore/games` returns `{ games: [...] }` for published games across all three platforms. Optional filters are `id`, `platform`, `category` and `search` (title or description). `limit` defaults to 100 and accepts 1–100; `offset` defaults to 0.
- `GET /v2/lumastore/games/:id` returns `{ game: ... }` for a published listing or 404 if no published listing matches. Unlike the website’s compatibility GET, the versioned responses include `platform` and `download_url`.
- `POST /v2/lumastore/games` validates a Luma Supabase user token, then uses the dedicated server-side `LUMASTORE_SUPABASE_SERVICE_ROLE_KEY` to create a listing (201) or replace editable fields on an owned listing (200). As on the website, omit `id` to create; supply it to update. A missing or non-owned update target returns 404.

## Schema and game services

Apply the [website migrations](https://github.com/FreetimeMaker/Luma-Store-Website/tree/8d96f3c824d71fc466c2b6b2c08cef1264c08633/supabase/migrations) in order before deploying the games pages. The initial migration creates `browser_games`; the platform migration renames the table to `games` while preserving IDs, ownership and row-level policies (public reads of published games and owner access to their own rows). Existing listings remain browser games, and `browser_games` becomes a browser-only compatibility view.

All platforms share eight per-game services: achievement unlocks, save slots, currency transactions, analytics, in-game notifications, Live Ops events, player account links and leaderboard scores. Account links refer to existing Supabase Auth users; they do not implement a separate sign-in flow. In **Developer Dashboard → Games**, edit a saved game to see aggregate counts from `game_service_counts`. The RPC returns counts only for games owned by the signed-in developer. There is no game SDK, iframe bridge, notification delivery or gameplay write API; counts stay at zero until a trusted backend records data.

The platform-neutral migration renames the service tables from `browser_game_*` to `game_*` in place and keeps `browser_game_service_counts` as a compatibility wrapper. Update trusted backends that refer directly to the old table names. Keep service-role credentials server-side, never in a game or browser.

Analytics stores only an event count per game and UTC day in `game_analytics_daily`. The migration aggregates existing events and drops the raw event table, including IDs, names, precise timestamps and payloads. Trusted writers increment the total through the service-role-only `record_game_analytics_event(target_game_id)` RPC. The dashboard total counts events, not unique players; this does not alter external host logs or purge historical backups.

These are source observations from [2026-12-04](./index.md#luma-store-source-review), not a deployed schema, download or playback check.
