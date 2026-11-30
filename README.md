# Freetime Docs

English-language documentation for the Freetime Maker ecosystem, built with [docmd](https://docmd.io/). The site uses the Summer template and Sky theme, with a fixed Material 3 Expressive-inspired design, Iconify navigation icons and Git-based page history.

**Website:** [docs.free-time.me](https://docs.free-time.me)

## Development

Use Node.js 26 to match the GitHub Actions runtime. Install the locked dependencies and start the local development server:

```bash
npm ci
npx --no-install docmd dev
```

The CLI reports the local address. To choose a port and prevent the browser from opening automatically:

```bash
npx --no-install docmd dev --port 3000 --no-open
```

The CLI is installed locally through `@docmd/core` (currently declared as `^0.10.2`), alongside matching `@docmd/plugin-iconify` and `@docmd/plugin-git` ranges. A global installation is not required for these commands. Use the committed lockfile for the exact dependency versions and update it together with `package.json`. There are no `dev`, `build` or test scripts in `package.json`; use the docmd CLI directly.

## Formatting

Lefthook runs Prettier before each commit on all staged files, including Markdown. It stages the formatting fixes automatically. Unsupported file types and `.prettierignore` entries are skipped; unstaged changes are not added to the commit.

If the hook is missing after installing dependencies, run `npx --no-install lefthook install` once in your checkout.

Prettier uses `.prettierrc`; `.prettierignore` excludes generated output, caches, dependencies and the npm lockfile.

## Build and validation

```bash
npx --no-install docmd validate
npx --no-install docmd build
```

The static site is generated in `site/`. This directory is ignored by Git and should not be edited manually.

To fail a build when docmd detects missing referenced files or assets:

```bash
npx --no-install docmd build --strict
```

Run the focused relative-timestamp tests with Node's built-in test runner:

```bash
node --test tests/relative-time.test.cjs
```

They cover relative units, future and invalid dates, page-mount events, periodic refresh and repeated script loading. A successful build is not a browser test, accessibility audit or verification of the documented applications and services. There is no general documentation unit-test, typecheck or committed browser-test suite.

## Repository structure

- `docmd.config.json` — Site metadata, template, theme, CSS, versions and plugin configuration.
- `docs/` — Current documentation (`v2`), including the homepage, Getting Started, ten project guides and package-repository documentation.
- `docs-v1/` — Archived documentation (`v1`), including historical project guides.
- `docs/navigation.json` and `docs-v1/navigation.json` — Independent sidebar navigation for each version.
- `assets/images/` — Shared logos and favicons.
- `assets/css/material3.css` — Shared Material 3 Expressive-inspired presentation.
- `assets/css/custom.css` — Sidebar cursor and collapsible hover overrides.
- `assets/js/relative-time.js` — Relative Last updated timestamps, loaded through `theme.customJs`.
- `tests/relative-time.test.cjs` — Focused timestamp behavior tests without external dependencies.
- `.github/workflows/deploy.yml` — GitHub Pages build and deployment.

## Project guides

- [All API](docs/projects/all-api/index.md) — Shared backend APIs and account/dashboard integration.
- [Dualist](docs/projects/dualist/index.md) — Offline Android to-do list with an adaptive interface.
- [Freetime Core](docs/projects/freetime-core/index.md) — Kotlin Multiplatform libraries for Android and desktop JVM.
- [GeoWeather](docs/projects/geoweather/index.md) — Android forecasts, alerts and widgets.
- [License Generator](docs/projects/license-generator/index.md) — Offline Python CLI and PyQt6 license-file generation.
- [Luma Store](docs/projects/luma-store/index.md) — Android app discovery, publishing and developer tools.
- [MD-Blog](docs/projects/md-blog/index.md) — Static Markdown blog with API-backed content and a bundled local fallback.
- [Multi AI Chat](docs/projects/multi-ai-chat/index.md) — Multi-provider chat plugin for JetBrains IDEs.
- [SuperSMP Companion](docs/projects/supersmp-companion/index.md) — Unofficial Android companion for SuperSMP.
- [XMRiGUI](docs/projects/xmrigui/index.md) — Linux desktop frontend for XMRig.

[Repositories](docs/projects/repositories/index.md) documents F-Droid, APT, DNF/YUM and Maven/Gradle setup. Start with the [project directory](docs/projects/index.md) or the [documentation introduction](docs/getting-started/index.md).

Each application has its own dependency baseline. Do not substitute the current Freetime Core library version into an app guide without checking that app's pinned version, repository and platform requirements.

## Design and interactions

The visual layer is implemented with CSS over docmd's existing Summer template, not with a separate Material component framework. It includes:

- Paired tonal colors for light and dark modes, with system appearance enabled by default.
- Expressive heading sizes, rounded and asymmetric surfaces, pill-shaped navigation and buttons.
- Shape transitions on search, buttons and previous/next page links.
- Visible keyboard-focus outlines and reduced-motion overrides.
- Consistent hover colors and hand cursors for collapsible sidebar groups and links.

`theme.customCss` loads `material3.css` and then `custom.css`, so the interaction overrides remain in effect. All styles apply to both documentation versions. Keep ordinary document text selectable; cursor rules should target interactive navigation elements only.

Material color roles are declared as `--md-*` variables and mapped to Summer's `--summer-*` tokens. When changing a background, update and check its paired foreground in both themes. Semantic callout colors remain separate from the primary and tertiary accents.

The light and dark palettes are fixed in `assets/css/material3.css`. There is no dynamic wallpaper-color extraction, manual accent picker or additional design JavaScript. The existing light/dark theme switch remains available. Earlier saved accent-color preferences are no longer read or applied.

## Navigation and Iconify

Navigation is maintained explicitly in each version's `navigation.json`:

- Keep the **Projects** overview link first inside the **Projects** group.
- Sort the remaining project groups alphabetically by title.
- Inside each project group, keep its project overview first and Getting Started next where available; sort the remaining subpages alphabetically by title.
- Preserve version-specific pages rather than copying the current navigation into the archive.
- Give every navigation entry an appropriate icon.

`@docmd/plugin-iconify` is installed as a dependency and enabled in `docmd.config.json`. Navigation entries use Iconify names such as:

```json
{
    "title": "Getting Started",
    "path": "/getting-started/",
    "icon": "iconify:lucide:rocket"
}
```

The plugin resolves icons during the build and embeds SVGs in the generated HTML. Uncached icons require access to `api.iconify.design`; downloaded SVGs are cached under `.docmd/cache/icons/`, which is ignored by Git. The plugin may substitute a fallback icon when an icon cannot be fetched, so a green build alone does not prove that every intended icon was resolved.

## Git metadata and edit links

`@docmd/plugin-git` is configured for `FreetimeMaker/Freetime-Docs` on `main`. It enables edit links, last-updated metadata and page commit history with up to five commits. These describe changes to this documentation repository, not changes to the applications it documents.

`assets/js/relative-time.js` displays the footer's Last updated value in English relative form, such as `2 days ago`. It refreshes every minute, after `docmd:page-mounted` and when returning to a visible tab. The original ISO `datetime` is preserved and the exact date/time remains available as a tooltip; without JavaScript, the generated fixed date stays visible. Pages without Git timestamps do not receive an invented date. Commit history and manually recorded source-review dates are not rewritten.

Build from a Git checkout with history available. The Pages workflow uses `fetch-depth: 0` so the plugin can inspect the full history; a shallow checkout or source archive can limit the available metadata. A page's Git timestamp is not a new technical source review, a successful application test or proof of deployment.

## Documentation versions

Documentation versions are independent from application releases and the package version. The version selector is configured at the top of the sidebar:

- **v2.x (Latest):** `docs/`, published at the site root.
- **v1.x:** `docs-v1/`, published under `/v1/`.

To add a version, prepare a separate source directory with its own navigation and register it in `versions.all` in `docmd.config.json`. Set `versions.current` to the intended current version. Shared assets and CSS affect archived pages too; they are not frozen visual snapshots.

## Maintaining project guides

Update the relevant Markdown files under `docs/projects/<project>/` when the source project changes. Avoid rewriting archived technical instructions unless correcting a historical documentation error.

Project overview pages include manually maintained **Source review** sections with inspected revisions, file links, scope and limitations. A documentation build does not refresh these reviews.

When recording a review:

1. Inspect the source repository and check its working-tree status.
2. Verify the relevant instructions against actual source files and record the full commit ID.
3. State the review date, scope and any unavailable or unverified components. Claim a clean checkout only if it was clean when inspected.
4. Distinguish source declarations from published versions, available artifacts, successful builds and live-service behavior. Record whether a remote fetch was performed; a local HEAD is not proof of the current remote or deployed revision.
5. Keep unavailable clients and earlier live-service checks explicitly historical. Rechecking a backend does not revalidate its separate frontend, desktop client or deployment.
6. Update related setup, configuration and troubleshooting pages when the reviewed changes affect them.

Keep internal links and assets valid, and do not use historical screenshots as evidence of the current UI.

## GitHub Pages deployment

`.github/workflows/deploy.yml` runs on pushes to `main`. It:

1. Checks out the repository with full Git history (`fetch-depth: 0`) and sets up Node.js 26.
2. Installs project dependencies with `npm install`, including the local docmd CLI and configured plugins.
3. Runs `npx docmd build` and uploads `site/` as a Pages artifact.
4. Deploys the artifact in a separate job using the `github-pages` environment.

The current workflow does not run a separate validation or browser-test step. A successful local build does not prove that a deployment has completed.

In repository **Settings → Pages**, select **GitHub Actions** as the deployment source and configure the custom domain as needed. Both `CNAME` and the site URL configuration specify `docs.free-time.me`; `base` is `/`. For deployment under a repository subpath instead, adjust the URL and base configuration rather than assuming root-relative assets will work unchanged.

Network access is needed to install packages, resolve any missing docmd runtime dependencies and download uncached Iconify SVGs. No application API keys are required to build the documentation.
