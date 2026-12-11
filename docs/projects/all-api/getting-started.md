# Getting Started

## Prerequisites

| Scope | Prerequisite |
| --- | --- |
| Required | Git, Node.js 26.x (per `package.json`), npm, curl and a free local port. |
| Optional | Supabase configuration for database and auth features; a browser for the separate frontend. |

## Start the backend

```bash
git clone https://github.com/FreetimeMaker/All-API-Node.git
cd All-API-Node
git checkout --detach ba49dad1e4627dd6ce8ed2e8a206bc328e487a7d
npm ci
npm run dev
```

The server loads `.env` via dotenv and listens on `0.0.0.0:3000` by default. Set `PORT` to an integer from 1 to 65535 to override it. For a compiled start, use `npm run build` followed by `npm start`.

```bash
curl -i --max-time 5 http://localhost:3000/v2/health
```

Expect HTTP **200** and `{"status":"ok"}`. This check requires no credentials and does not verify Supabase.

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

`vercel.json` selects Express and invokes `npm run build`. Confirm host support for the manifest’s Node.js `26.x` requirement; the README still says 24. Hosting was not tested.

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
