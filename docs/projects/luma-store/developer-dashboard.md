# Developer Dashboard

The [Luma Store Website](https://github.com/FreetimeMaker/Luma-Store-Website) combines public Discover pages with the authenticated developer experience. The app workflow was reviewed at local HEAD [`56537c0`](https://github.com/FreetimeMaker/Luma-Store-Website/tree/56537c0df7e755e308d9def947c7cd41368c9a58); see [review scope and limits](./index.md#luma-store-source-review). It is separate from the developer pages in [All-API-FrontEnd](https://github.com/FreetimeMaker/All-API-FrontEnd).

The [Android developer area](./android.md) shows published-app analytics and submission details, but no longer edits or resubmits listings.

## Stack

- Next.js 16.5.1
- React 19.3.1
- TypeScript
- Tailwind CSS (`^4.3.5`)
- Supabase SSR (`^0.12.7`) / Supabase JavaScript client (`^2.120.0`)

## Sign-in and repository verification

The developer login supports GitHub, GitLab and Codeberg through Supabase, alongside Luma Store's first-party account flow where applicable.

Repository submissions support public repositories on:

- GitHub
- GitLab
- Codeberg

The submission backend verifies that the signed-in forge account owns the repository or has sufficient write access. Codeberg OAuth requests `openid profile email read:user read:repository write:repository`; repository verification checks ownership or push/admin permission.

Provider tokens are used for the matching forge only. A missing or expired provider authorization requires signing in with that provider again.

The public navigation's **Developers** link opens `/login?next=/dashboard`. Its **Help** menu provides FAQs on browsing, source tracking, developer sign-in, submissions, updates, funding and privacy. Codeberg guidance explicitly asks developers to sign in with Codeberg and grant repository access for ownership/Write-access verification. This is source/UI guidance, not a verified OAuth or production-permissions test.

## Publish a game

Open **Games** from the dashboard to publish a browser, mobile or desktop listing with an external play or download URL. This is self-publishing, not app submission or review. Edit a saved listing to view its game-service counts. See [Games](./browser-games.md) for URL rules, visibility and service limits.

## A practical publishing path

1. Open **Developers**, sign in, and create a draft before collecting all release data.
2. Prepare the public repository, platform package/version data and download. Repository verification is a server-side check, not merely a successful sign-in.
3. Import Android Fastlane metadata or enter desktop listing metadata manually, then submit for review. The current dashboard loader is GitHub-only even though the final submission API verifies GitHub, GitLab and Codeberg repositories.
4. Read the saved review status/history. After a requested change, update and resubmit rather than assuming a local form edit updates the public catalog.

The [submission guide](./submissions.md) explains the metadata layout, accepted states and archive behavior.

## Dashboard capabilities

Developers can submit and maintain Android, Windows and Linux listings, inspect submission state/history, edit published metadata and manage developer-wide funding. The submission and upload handlers accept Android APK, Windows EXE/MSI and Linux DEB/RPM. The accepted server formats are not necessarily all exposed in every form.

The dashboard requires a Supabase session. Drafts can be saved before final repository verification; final submissions enter `Pending` review. See [App Submissions](./submissions.md) for validation and resubmission rules.

The dashboard also provides app/developer download analytics, profile/avatar management, verification status, review/status information and README download badges.

## Tracked app sources

The website also exposes a separate **Tracked sources** page for APKs distributed directly through GitHub, GitLab, Codeberg or a direct HTTPS download URL. It currently fixes the requested platform to Android and stores the source list in browser local storage. This does not require a developer submission.

When signed in with the matching forge, release checks use the user's provider token rather than anonymous forge API access. See [Sources](./sources.md).

## Developer funding

Funding is stored once on the developer profile and reused by the developer's public apps. Support includes a donation URL, Liberapay, OpenCollective and cryptocurrency/network wallet fields. Crypto funding uses one address per network, not a separate address per token; legacy `coin::network` values remain readable. The public `/support` page loads the Freetime Maker developer's funding configuration.

## Public Discover

Discover remains separate from developer authentication. Public app and developer pages can expose ratings, downloads, developer information and funding data without private dashboard controls. App pages let visitors select an available platform and show downloads for that platform.

## Local development

Configure `.env.local` from the repository's public `.env.example` first; see [Getting Started](./getting-started.md#getting-started-website-and-developer-dashboard). The website package is named `luma-store-website` (version `1.0.0`). Lefthook runs Prettier on staged files and stages the formatting fixes. The Supabase CLI is no longer an npm dependency; obtain it separately if your migration workflow needs it. The package declares these scripts:

```bash
npm install
npm run dev
npm run type-check
npm run lint
npm run build
```
