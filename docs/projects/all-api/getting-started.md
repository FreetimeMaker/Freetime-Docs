# Getting Started

## Prerequisites

| Scope | Prerequisite |
| --- | --- |
| Required | Git and either Docker with Compose or a compatible .NET 10 SDK; a terminal, curl, and a free local port. |
| Optional | The separate frontend uses Node.js/npm and a browser. Supabase configuration is needed for database/auth features, not the backend health check. |
| Publishing only | Deployment access and the appropriate server-side credentials, schema and policies. |

## Start the backend

```bash
git clone https://github.com/FreetimeMaker/All-API-Node.git
cd All-API-Node
git checkout --detach 4f08d3d11ba011501079f0aad2293bec9d592803
```

With Docker Compose:

```bash
cp .env.example .env
# Set the Supabase configuration and server secrets needed by your features.
docker compose up --build -d
```

Compose reads `.env` through `env_file` and maps host port 3000 to port 8080 in the container. For local development without Docker, `global.json` requests SDK `10.0.404` with `latestFeature` roll-forward:

```bash
dotnet build AllApi.slnx --configuration Release
dotnet run --project Api/AllApi.csproj
```

Local `dotnet run` does **not** load `.env`; export the required variables or configure them in your IDE. The default listener is HTTP on `0.0.0.0:3000` when no ASP.NET Core listener settings are present. Set `PORT` to change that default, or set `ASPNETCORE_URLS` or `ASPNETCORE_HTTP_PORTS` explicitly.

With the server running, check it from another terminal:

```bash
curl -i --max-time 5 http://localhost:3000/v2/health
```

Expect HTTP **200** and `{"status":"ok"}`. This checks the ASP.NET Core process, not Supabase, release providers or deployment routing. No credentials are needed.

## Configuration

| Setting | Purpose |
| --- | --- |
| `SUPABASE_URL`, `SUPABASE_ANON_KEY` | Generic project for Auth and Wallora; accepts `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` as fallbacks. |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional generic server key; not a substitute for the Luma key. |
| `LUMASTORE_SUPABASE_URL`, `LUMASTORE_SUPABASE_PUBLISHABLE_KEY` | Dedicated Luma project. Source defaults apply when settings are absent; fill in the blank template values for a configured deployment. |
| `LUMASTORE_SUPABASE_SERVICE_ROLE_KEY` | Required for game publishing and metadata writes. |
| `LUMASTORE_METADATA_WEBHOOK_SECRET`, `GITHUB_TOKEN` | Separate webhook bearer secret; optional read-only GitHub token for Fastlane imports. |
| `SUPABASE_DEFAULT_REDIRECT`, `SUPABASE_ALLOWED_REDIRECT_ORIGINS` | Optional OAuth redirect base and comma-separated additional allowed origins. |
| `TRUSTED_PROXIES` | Comma-separated IP addresses of actual reverse proxies when using forwarded headers. |

For production, run the container behind an HTTPS reverse proxy. The old Node/Vercel start and build commands do not apply to this backend.

## Optional account/dashboard frontend

Run [All-API-FrontEnd](https://github.com/FreetimeMaker/All-API-FrontEnd/tree/81d030be5a3715b4e1ec53b78f898072c1fe9436) from its own checkout. With the backend on port 3000, use a different frontend port:

```bash
npm ci
cp .env.example .env.local
# Edit .env.local before starting Next.js.
npm run dev -- --port 3001
```

Set `API_BASE=http://localhost:3000` to use the local backend. If unset, both frontend health and proxy handlers target `https://api.free-time.me`. For sign-in, configure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` for the intended project. The login page hard-codes `https://dashboard.free-time.me/auth/callback`; running on localhost does not change that destination. To test sign-in locally, change the callback in your frontend checkout and allow that URL in Supabase.

The checked-in `.env.example` contains `API_BASE`, the two public Supabase settings above, and the server-only `SUPABASE_SERVICE_ROLE_KEY` used by the admin client. The Luma status webhook still reads `LUMA_STATUS_WEBHOOK_SECRET`, and the email provider still reads `RESEND_API_KEY`, `EMAIL_FROM` and `EMAIL_NOTIFICATION_TO`, even though those four settings are no longer in the template. Add them as needed for those features. Do not deploy with placeholder values. These setup steps were checked against source, not run.

## URL conventions

Use your configured backend origin. Prefer `/v2` for new integrations; `/v1` is deprecated. The backend also accepts `/api/v1` and `/api/v2` as compatibility aliases. `https://api.free-time.me` remains the inspected frontend's default; verify your deployment origin separately. On the Next.js origin, `/api/proxy/v2/health` forwards to the backend's `/v2/health`, while `/api/health` wraps the upstream health result in JSON. Production rewrites/aliases are deployment-specific and were not verified here.

:::callout danger
Never expose service-role credentials, OAuth client secrets, email keys or webhook secrets in browser or Android configuration.
:::

## Next

Use [Using the API](./using-the-api.md) for requests, or [Development](./development.md) for metadata synchronization and backend internals.
