# Browser games

The Luma Store website lists externally hosted browser games at `/games` and opens individual listings at `/games/<id>`. Browse, search or filter by category without signing in. This catalog is separate from Android apps, APK submissions and tracked release sources.

## Playing a game

The game itself loads only after you choose to load it. The player uses a sandboxed iframe with scripts, pointer lock, forms and fullscreen allowed, but without same-origin privileges. It sends no referrer and does not give the game access to your Luma session. The game host can still receive your IP address and connection information; external cover images may load while browsing, before you choose to play. Use **Unload game** to remove the player frame.

## Publishing a game

1. Host the playable game on an external public HTTPS site that permits iframe embedding. The dashboard does not upload or host games or accept ZIP files.
2. Sign in and open **Browser games** at `/dashboard/games`. Enter a title (up to 120 characters), description and instructions (up to 5,000 characters each), category and play URL. Cover and source URLs are optional. Categories are `arcade`, `puzzle`, `action`, `strategy`, `sports` and `other`.
3. Save as **Draft** to keep the listing out of public results, or choose **Published** to make it public without moderator review. Save a published listing as **Draft** to unpublish it. Published metadata, URLs and the developer identifier are public.

The website validates external HTTPS URLs syntactically, rejecting credentials, custom ports and the website's own origin. It does not resolve or fetch the URLs on the server. A saved URL is not proof that the game can run in the sandbox; test embedding on the intended host.

## Website API

The [Next.js games handler](https://github.com/FreetimeMaker/Luma-Store-Website/blob/7b69d4a21343ba28d1e3dfe17c21566dacd6ad50/app/api/luma/games/route.ts) is not part of All-API-Node's `/v2/lumastore` API.

- `GET /api/luma/games` returns `{ games: [...] }` with up to 100 published rows, newest first. Optional `?id=<uuid>` filters that array; an unpublished or missing game yields an empty array. A malformed ID returns 400.
- `POST /api/luma/games` takes a Luma Supabase user bearer token and a game object, not an APK submission payload. Without `id` it creates a listing (201); with `id` it replaces the editable fields on an owned listing (200). It derives ownership from the verified session and does not accept ownership in the payload. Invalid input returns 400 with field errors when applicable; missing or invalid sessions return 401 and a missing or non-owned update target returns 404.

The [browser games migration](https://github.com/FreetimeMaker/Luma-Store-Website/blob/7b69d4a21343ba28d1e3dfe17c21566dacd6ad50/supabase/migrations/20261201000000_browser_games.sql) adds `browser_games`, with row-level policies for public reads of published games and owner access to their own rows. The website's catalog and dashboard read through Supabase; dashboard saves go through the website handler. Its server-side Supabase client requires the service-role key, which must never be exposed to the browser.

These are source observations from [2026-12-02](./index.md#luma-store-source-review), not a deployed schema or playback check.
