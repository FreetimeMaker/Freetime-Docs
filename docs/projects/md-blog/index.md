---
title: MD-Blog
---

# MD-Blog

A static homepage and browser-rendered blog backed by [All API](../all-api/index.md). GitHub Pages serves generated HTML shells; post content requires JavaScript and uses the live API with a bundled Markdown fallback.

[Source code](https://github.com/FreetimeMaker/MD-Blog) · [Build and preview](./getting-started.md) · [Architecture](./architecture.md) · [Troubleshooting](./troubleshooting.md)

## Verified source summary

| Item | Inspected declaration |
| --- | --- |
| Package | `md-blog` 1.0.0; not proof of a published release |
| Build/runtime | Node.js ES modules and npm; Pages workflow selects Node 26 |
| Renderer | Marked 18.3.0 and DOMPurify 3.5.0 in the lockfile |
| Hosting | Static files at the custom-domain root `https://blog.free-time.me` |
| Browser state | Theme preference in local storage; no API credentials configured |

The Pages workflow now installs with `npm install` (previously `npm ci`); the local quickstart still uses `npm ci`. The build generates routes from API discovery and local Markdown under `public/blogs/`. The browser tries the API first and falls back per request to the last build’s bundled local posts. The sources are not merged into one listing. Posts sort newest first, with unknown dates last; category labels and filter-page titles use the same English case-insensitive numeric ordering (for example, `Tag 2` before `Tag 10`). Generated blog shells load `/scripts/blog.js?v=<12-hex SHA-256 prefix>`; that query value is a per-build cache key for the browser script, not a package release version.

## Choose a task

- [Preview or deploy](./getting-started.md): prerequisites, commands and expected checkpoints.
- [Change rendering or routing](./architecture.md): request flow, canonical paths and trust boundaries.
- [Diagnose missing content](./troubleshooting.md): API failures, stale artifacts and HTTP 404 shells.

## Source review

**Local HEAD check, 2026-12-07.** Clean sibling `MD-Blog` HEAD matches the recorded `2636b06` exactly (zero commits ahead or behind). No MD-Blog source facts were replaced. The separately updated [All API blog routes and caching](../all-api/api-reference.md#api-reference-md-blog-v2) describe backend source, not a change to this checkout or proof of deployment. No app, build, tests or live requests were run; no secret files were read.

**Static source review, 2026-11-30** (developer-supplied review date): static, read-only inspection directly in the available `../MD-Blog` checkout. Local HEAD was [`2636b06092833972d00790ec7a48dfcce0b2b018`](https://github.com/FreetimeMaker/MD-Blog/tree/2636b06092833972d00790ec7a48dfcce0b2b018), `git status --porcelain` was empty, and origin was `https://github.com/FreetimeMaker/MD-Blog.git`. This identifies the inspected local source, not the current remote HEAD or deployed site.

Scope: all four pages in this folder re-read against the full tracked delta from [`909baf628cf1e57361a9f88bee8dbba76d845b24`](https://github.com/FreetimeMaker/MD-Blog/tree/909baf628cf1e57361a9f88bee8dbba76d845b24), comprising [`2636b06` (script content hash)](https://github.com/FreetimeMaker/MD-Blog/commit/2636b06092833972d00790ec7a48dfcce0b2b018), [`5fdf271` (sorted category titles)](https://github.com/FreetimeMaker/MD-Blog/commit/5fdf271ffb5f34285fedfbeb592e25697f5a233f), [`59f91c5` (`npm install` in Pages)](https://github.com/FreetimeMaker/MD-Blog/commit/59f91c570277ee8a414183eff67068fec5061984) and [`c685b73` (formatting and November update)](https://github.com/FreetimeMaker/MD-Blog/commit/c685b73761fd4055c7f2f21ada2cefd1f113f09a). Read: [build script](https://github.com/FreetimeMaker/MD-Blog/blob/2636b06092833972d00790ec7a48dfcce0b2b018/scripts/build.js), [browser script](https://github.com/FreetimeMaker/MD-Blog/blob/2636b06092833972d00790ec7a48dfcce0b2b018/public/scripts/blog.js), [package manifest](https://github.com/FreetimeMaker/MD-Blog/blob/2636b06092833972d00790ec7a48dfcce0b2b018/package.json), [Pages workflow](https://github.com/FreetimeMaker/MD-Blog/blob/2636b06092833972d00790ec7a48dfcce0b2b018/.github/workflows/pages.yml), [Lefthook config](https://github.com/FreetimeMaker/MD-Blog/blob/2636b06092833972d00790ec7a48dfcce0b2b018/lefthook.yml), Prettier config/ignore file, tests and the new `public/blogs/update-30.11.2026.md` fallback post. Package version 1.0.0 and the locked Marked 18.3.0 / DOMPurify 3.5.0 versions were unchanged.

No source build, tests, browser session, dependency resolution, live API, DNS or deployment check was run for this review. No secret environment files were read and no remotes were fetched; a clean local HEAD is not evidence of remote HEAD or deployed state.

**Superseded review, 2026-11-30:** Reviewed **2026-11-30** (developer-supplied review date) directly in the available `../MD-Blog` checkout. Local HEAD was [`909baf628cf1e57361a9f88bee8dbba76d845b24`](https://github.com/FreetimeMaker/MD-Blog/tree/909baf628cf1e57361a9f88bee8dbba76d845b24), and `git status --short` was empty. This identifies the inspected local source, not the current remote branch or deployed site.

Scoped static review covered build and browser behavior, local post discovery, sorting, renderer declarations and test structure, plus the preview server and Pages workflow. It was not a whole-repository security audit. Evidence: [build scripts](https://github.com/FreetimeMaker/MD-Blog/tree/909baf628cf1e57361a9f88bee8dbba76d845b24/scripts), [browser scripts](https://github.com/FreetimeMaker/MD-Blog/tree/909baf628cf1e57361a9f88bee8dbba76d845b24/public/scripts), [package manifest](https://github.com/FreetimeMaker/MD-Blog/blob/909baf628cf1e57361a9f88bee8dbba76d845b24/package.json) and [Pages workflow](https://github.com/FreetimeMaker/MD-Blog/blob/909baf628cf1e57361a9f88bee8dbba76d845b24/.github/workflows/pages.yml).

No source build, tests, browser session, dependency resolution, live API, DNS or deployment check was run. Upstream historical live-check claims were not repeated. No secret environment files were read. Statements affected by the 2026-11-30 delta — the Pages install command, versioned script URL, sorted filter titles and formatting hook — are documented above from the newer pin; the evidence links in this paragraph remain pinned to the older revision.
