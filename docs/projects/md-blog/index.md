---
title: MD-Blog
---

# MD-Blog

A static homepage and Markdown blog for GitHub Pages. The build renders the homepage to HTML and bundles posts from `public/blogs/` into `/data/local-posts.json`. Blog lists, category filters and post bodies are rendered in the browser from that same-origin file and require JavaScript. There is no external blog backend or fallback content source.

[Source code](https://github.com/FreetimeMaker/MD-Blog) · [Build and preview](./getting-started.md) · [Architecture](./architecture.md) · [Troubleshooting](./troubleshooting.md)

## Verified source summary

- Package: `md-blog` 1.0.0. The lockfile pins Marked 18.4.1 and DOMPurify 3.5.1; both are bundled locally.
- Build: Node.js ES modules and npm. Pages CI uses Node 26 and `npm install`; the local quickstart uses `npm ci`.
- Hosting: static files at the custom-domain root `https://blog.free-time.me`. No production Node server or blog credentials are required.
- Posts sort newest first, with undated posts last. Category filters match all selected categories, case-insensitively. Theme preference is stored in local storage.

## Choose a task

- [Build, edit content or deploy](./getting-started.md): commands and deployment checks.
- [Change rendering or routing](./architecture.md): build and browser flow, canonical paths and trust boundaries.
- [Diagnose missing content](./troubleshooting.md): invalid Markdown metadata, stale artifacts and HTTP 404 shells.

## Source review

Static, read-only review on **2026-12-14** of local `../MD-Blog` HEAD [`4386d5f`](https://github.com/FreetimeMaker/MD-Blog/tree/4386d5f7af25291c9788b520a5e419a11c014ef0), including the local-only switch at [`5f74119`](https://github.com/FreetimeMaker/MD-Blog/commit/5f741198dd6171254eb1b55621b6274056a93dee). Reviewed the build and Markdown loader, browser renderer and shared route validator, preview server, test source, dependency lockfile and Pages workflow.

The sibling All API checkout (`../All-API-Node`) at `5cb5a5b` removes the blog router, discovery entries and cache rule. Its regression test expects 404 for former posts, post detail and categories endpoints under both `/v2/blog` and `/api/v2/blog`. These were backend endpoints, distinct from the legacy links that MD-Blog still handles in its static 404 shell.

No source changes were made. No builds, app tests, live requests or deployment checks were run; the local revisions do not establish what is deployed.
