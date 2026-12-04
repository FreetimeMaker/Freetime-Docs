# Getting Started

## Prerequisites

| Scope | Prerequisite |
| --- | --- |
| Required | For the quick start: an already installed Android client on Android API 24+, network access and a reachable, configured public catalog. |
| Optional | For Android source builds: Git and the repository-compatible Gradle JDK/Android SDK (compile SDK 37, minor API level 2). For website development: Node.js/npm, a browser and configured public Supabase values. |
| Publishing only | A developer Supabase session, a supported public forge repository with verified ownership/write access, Android APK data and the dashboard/backend schema and policies. Deployment/email/webhook operations also need their corresponding server-only credentials. |

## First success in five minutes

**Goal: browse the Android catalog without a developer account.** This estimate assumes the client is already installed, any APK downloads are complete and the public service is available. Installing SDKs, building from source, creating accounts and publishing an app are not five-minute steps.

1. If the client is not installed, consult the [Android source repository](https://github.com/FreetimeMaker/Luma-Store-Android) for distribution information, or follow the source-build steps below. This review did not verify a published APK or installer.
2. Open the client and browse the Luma catalog. It is enabled by default; built-in F-Droid/community sources are not.
3. Open an available catalog entry. Expect an app detail screen for that entry; the actual entries depend on the live catalog. Public browsing does not require developer sign-in. An empty catalog is not proof of a working end-to-end integration.

If the list is empty or details fail, use [Troubleshooting](./troubleshooting.md). For source setup instead, continue below; these build instructions are not a guarantee of a five-minute build.

## Android client

Source: [Luma-Store-Android](https://github.com/FreetimeMaker/Luma-Store-Android).

```bash
git clone https://github.com/FreetimeMaker/Luma-Store-Android.git
cd Luma-Store-Android
./gradlew assembleDebug
```

The inspected app is **4.4.3**, targets SDK 37, compiles against SDK 37 minor API level 2, and supports Android API 24 or later. The wrapper selects Gradle 9.9.3 and daemon criteria request JDK 21. Install the required Android SDK before building. See [Android build dependencies](./android.md#android-client-build-dependencies) for the current unfiltered JitPack declaration and declared Freetime Core coordinates.

## Website and Developer Dashboard

Source: [Luma-Store-Website](https://github.com/FreetimeMaker/Luma-Store-Website).

```bash
git clone https://github.com/FreetimeMaker/Luma-Store-Website.git
cd Luma-Store-Website
cp .env.example .env.local
npm install
npm run dev
```

The website uses Next.js **16.5.0**, React **19.3.1**, TypeScript and Tailwind CSS 4. Configure:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Public Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Public client key |
| `NEXT_PUBLIC_SITE_URL` | Site URL configuration |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side privileged API operations |

The example no longer lists `RESEND_API_KEY`, `EMAIL_FROM` or `LUMA_STATUS_WEBHOOK_SECRET`. The email provider and status webhook still read those server-only settings; configure them separately if you use those features.

Use the same intended Supabase project across clients and dashboard. Public discovery and developer operations rely on the corresponding schema, policies and RPCs; installing dependencies does not provision those automatically. To use `/games` or `/dashboard/games`, apply the [website migrations in order](./browser-games.md#games-schema-and-game-services) to that project. The website no longer ships the Supabase CLI as an npm dependency.

Never place privileged values in `NEXT_PUBLIC_*` variables.

## Public store API

The versioned Android catalog routes below were rechecked at the [2026-12-04 backend pin](./index.md#luma-store-source-review). The website serves a separate [games API](./browser-games.md#games-website-api).

The [All API backend](https://github.com/FreetimeMaker/All-API-Node/blob/4f08d3d11ba011501079f0aad2293bec9d592803/Api/Features/LumaEndpoints.cs) mounts:

```text
GET /v2/lumastore/apps?platform=Android
GET /v2/lumastore/apps/:id
GET /v2/lumastore/developers/:id
```

App details use the catalog's store app ID. The current normalized catalog is Android-only and has no `/package-formats` route. The separate [All API frontend](https://github.com/FreetimeMaker/All-API-FrontEnd) was previously documented as implementing `/api/luma/apps` as a manually reviewed submission feed; do not assume the two responses are interchangeable.

The standalone website also uses `https://api.free-time.me/lumastore` for API calls. The ASP.NET Core backend also accepts `/api/v2/lumastore`, but neither versioned prefix defines the website’s unversioned alias. That alias still depends on deployment routing.

### Run the optional standalone backend

Follow the [pinned backend README](https://github.com/FreetimeMaker/All-API-Node/blob/4f08d3d11ba011501079f0aad2293bec9d592803/README.md) for Docker Compose or `dotnet run --project Api/AllApi.csproj` with a compatible .NET 10 SDK. Local defaults use port 3000; `dotnet run` does not load `.env` automatically. Configure the intended Luma Supabase project; keep its service-role key server-side for game publishing and metadata writes. The backend no longer uses `npm start`.

## Developer access

The website dashboard's `AuthGate` requires a Supabase session and redirects unauthenticated visitors to login. It does not enforce an invite check in that gate. Final submissions additionally verify a supported public repository and require Android APK data. Public Discover browsing does not require developer sign-in.

## Next

For publishing, continue with [Developer Dashboard](./developer-dashboard.md). To integrate the catalog rather than operate the official clients, use [Custom Clients](./custom-clients.md).

:::callout info Separate frontend not revalidated
`All-API-FrontEnd` was unavailable locally on 2026-11-20. References to its submission feed or proxy describe earlier documentation, not a current source-verified contract.
:::
