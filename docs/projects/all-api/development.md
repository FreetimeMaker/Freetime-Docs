# Development

## Source code and stack

- [All-API-Node](https://github.com/FreetimeMaker/All-API-Node/tree/ba49dad1e4627dd6ce8ed2e8a206bc328e487a7d): API **2.8.4**, Express **5**, TypeScript and Node.js **26.x** per the manifest.
- [All-API-FrontEnd](https://github.com/FreetimeMaker/All-API-FrontEnd/tree/81d030be5a3715b4e1ec53b78f898072c1fe9436): package **2.2.0**, Next.js **16.4.6** App Router, React **19.3.1**, TypeScript ^7, Tailwind CSS 4, Supabase SSR ^0.12.7 and Supabase JavaScript ^2.120.0.

## Backend runtime

`npm run dev` watches `src/index.ts`. `npm run build` compiles TypeScript to CommonJS in `dist/` and copies assets to `dist/assets` and `public/assets`; `npm start` runs `dist/index.js`. The entry point mounts the versioned routers directly and under `/api`, enables CORS and Helmet, and serves `/assets`. Ordinary JSON requests are limited to 100 KiB; the metadata webhook allows 5 MiB.

`src/lib/supabase.ts` separates the generic and Luma projects. Game publishing authenticates the Luma user, enforces ownership and writes with the dedicated Luma service role. Games use the website’s `public.games` schema. The platform-support commit also reformats existing migrations; no migrations were applied or validated.

### Luma Fastlane metadata

Public app reads enrich stored Android listings without writing to Supabase. The loader reads valid locales from `fastlane/metadata/android` in an HTTPS GitHub repository at one immutable commit. Missing translated fields fall back to a complete preferred locale. Changelogs prefer the requested `<versionCode>.txt`, then `default.txt`. Successful imports are cached for five minutes, failures for one minute; unavailable metadata leaves stored listing content in place. Webhook sync fetches fresh metadata, including same-version updates.

For bulk repair, use the commands below from the backend root. The default preview scans non-archived store apps and may make Supabase and GitHub requests; it does not write. `--apply` requires the dedicated Luma service-role key. The command exits when finished and returns a nonzero status on failure.

```bash
node dist/lib/sync-luma-metadata.js
node dist/lib/sync-luma-metadata.js --apply
```

Run `npm run build` before using the CLI. It loads `.env` via dotenv.

For ongoing synchronization, configure Supabase `INSERT` and `UPDATE` webhooks for `public.luma_submissions`, `public.store_apps` and `public.store_app_platforms`. Send events to `POST /v2/lumastore/metadata/webhook` over HTTPS with `Authorization: Bearer <LUMASTORE_METADATA_WEBHOOK_SECRET>`. The server also needs the dedicated Luma service-role key. The handler reads current rows and awaits synchronization. Webhooks run after the database write, not as a publication gate. App and platform updates are separate requests, not a transaction; monitor failed deliveries and retry incomplete syncs. See [API Reference](./api-reference.md) for the endpoint contract.

### Backend tests

```bash
npm run typecheck
npm test
```

`npm test` builds the project and runs `node --test dist`. The Luma store regression suite checks that the tracked-release classifier returns `Other` for `.msix` and `.appimage` (including case variants), while existing catalog rows with Windows `.exe`/`.msi` and Linux `.rpm`/`.deb` URLs remain selectable. This is test coverage for two separate paths, not expanded tracked-source support. These commands were not run in this review.

## Separate frontend

Run `npm run lint` for ESLint and `npm run type-check` for `tsc --noEmit`. `npm run build` builds the Next.js app; `npm start` serves the production build. The package declares no test script. See [Getting Started](./getting-started.md#getting-started-optional-accountdashboard-frontend) for local configuration and [API Reference](./api-reference.md#api-reference-separate-frontend-routes) for the route inventory.

Use `package.json` for dependency and script declarations and the route tree for implemented endpoints. The checked-in `.env.example` covers only the backend origin and Supabase settings; see [frontend configuration](./getting-started.md#getting-started-optional-accountdashboard-frontend) for additional settings read by the code. The frontend README references `supabase/migrations/20260910_luma_submission_updates.sql` and `/dashboard/developer/status`, but neither is present at that revision. The [Luma website setup](../luma-store/getting-started.md#getting-started-website-and-developer-dashboard) is for a separate project.

## Secrets

Keep service-role credentials, OAuth client secrets, email credentials and webhook secrets out of public configuration and source control. Never copy real local environment files into documentation.
