# Development

## Source code and stack

- [All-API-Node](https://github.com/FreetimeMaker/All-API-Node/tree/4f08d3d11ba011501079f0aad2293bec9d592803): API **2.8.2**, ASP.NET Core on **.NET 10 LTS**; no third-party .NET runtime packages. The npm manifest is for repository tooling, not the backend runtime.
- [All-API-FrontEnd](https://github.com/FreetimeMaker/All-API-FrontEnd/tree/81d030be5a3715b4e1ec53b78f898072c1fe9436): package **2.2.0**, Next.js **16.4.6** App Router, React **19.3.1**, TypeScript ^7, Tailwind CSS 4, Supabase SSR ^0.12.7 and Supabase JavaScript ^2.120.0.

## Backend runtime

```bash
dotnet build AllApi.slnx --configuration Release
dotnet run --project Api/AllApi.csproj
```

`Api/Program.cs` configures Kestrel, CORS, proxy forwarding, request limits and static `/assets` files. It strips the optional `/api` prefix before routing. `Api/Features/` registers the Auth, Wallora, Blog, Luma apps and Luma Games endpoints; `Api/Metadata/` owns metadata enrichment and synchronization. Ordinary requests are limited to 100 KiB; the metadata webhook allows 5 MiB. See [Getting Started](./getting-started.md) for Compose and configuration.

### Data and services

`Api/Infrastructure/SupabaseRestClient.cs` makes HTTP requests to Supabase Auth and PostgREST, separating the generic and Luma projects and public, user and service credentials. Luma user-scoped operations forward the validated user's token. Game publishing validates the Luma user, enforces ownership and uses the dedicated Luma service-role key. The Games catalog needs the existing `public.games` schema from [Luma Store Website](https://github.com/FreetimeMaker/Luma-Store-Website) in the Luma project; the API revision adds no migration. Games and the Android APK catalog are separate.

### Luma Fastlane metadata

Public app reads enrich stored Android listings without writing to Supabase. The loader reads valid locales from `fastlane/metadata/android` in an HTTPS GitHub repository at one immutable commit. Missing translated fields fall back to a complete preferred locale. Changelogs prefer the requested `<versionCode>.txt`, then `default.txt`. Successful imports are cached for five minutes, failures for one minute; unavailable metadata leaves stored listing content in place. Webhook sync fetches fresh metadata, including same-version updates.

For bulk repair, use the commands below from the backend root. The default preview scans non-archived store apps and may make Supabase and GitHub requests; it does not write. `--apply` requires the dedicated Luma service-role key. The command exits when finished and returns a nonzero status on failure.

```bash
dotnet run --project Api/AllApi.csproj -- --sync-metadata
dotnet run --project Api/AllApi.csproj -- --sync-metadata --apply
```

With Compose and a configured `.env`, use `docker compose run --rm api --sync-metadata` (append `--apply` only to write).

For ongoing synchronization, configure Supabase `INSERT` and `UPDATE` webhooks for `public.luma_submissions`, `public.store_apps` and `public.store_app_platforms`. Send events to `POST /v2/lumastore/metadata/webhook` over HTTPS with `Authorization: Bearer <LUMASTORE_METADATA_WEBHOOK_SECRET>`. The server also needs the dedicated Luma service-role key. The handler reads current rows and awaits synchronization. Webhooks run after the database write, not as a publication gate. App and platform updates are separate requests, not a transaction; monitor failed deliveries and retry incomplete syncs. See [API Reference](./api-reference.md) for the endpoint contract.

### Backend tests

```bash
dotnet run --project Tests/AllApi.Tests.csproj --configuration Release
```

This is a regression executable, not a `dotnet test` project. It uses HTTP fakes and loopback endpoint tests, with no live Supabase or GitHub calls.

## Separate frontend

Run `npm run lint` for ESLint and `npm run type-check` for `tsc --noEmit`. `npm run build` builds the Next.js app; `npm start` serves the production build. The package declares no test script. See [Getting Started](./getting-started.md#getting-started-optional-accountdashboard-frontend) for local configuration and [API Reference](./api-reference.md#api-reference-separate-frontend-routes) for the route inventory.

Use `package.json` for dependency and script declarations and the route tree for implemented endpoints. The checked-in `.env.example` covers only the backend origin and Supabase settings; see [frontend configuration](./getting-started.md#getting-started-optional-accountdashboard-frontend) for additional settings read by the code. The frontend README references `supabase/migrations/20260910_luma_submission_updates.sql` and `/dashboard/developer/status`, but neither is present at that revision. The [Luma website setup](../luma-store/getting-started.md#getting-started-website-and-developer-dashboard) is for a separate project.

## Secrets

Keep service-role credentials, OAuth client secrets, email credentials and webhook secrets out of public configuration and source control. Never copy real local environment files into documentation.
