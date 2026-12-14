# Architecture

See [Source review](./index.md#md-blog-source-review) for the inspected revisions and scope.

## Build and request flow

`scripts/build.js` uses `scripts/local-posts.js` to read Markdown recursively from `public/blogs/`. It validates the post routes before removing `dist`, so invalid or conflicting local metadata leaves the previous artifact intact. Later copy or rendering failures can leave a partial artifact.

The build writes post metadata and raw Markdown to `dist/data/local-posts.json`. It renders `public/md/index.md` to HTML, copies browser assets, bundles Marked and DOMPurify locally, and generates blog shells, `404.html`, `CNAME` and `.nojekyll`. Blog shells load `/scripts/blog.js?v=<12-hex SHA-256 prefix>`, computed from the copied script. The query is a script cache key, not a release version or a hash of post content.

The browser fetches `/data/local-posts.json` with credentials omitted, `cache: 'no-store'` and a 20-second timeout. The list and individual posts use the same file; there are no separate category or post detail requests. A failed fetch or invalid route data shows “Blog unavailable”; a missing post in an otherwise valid bundle shows “Post not found”. An empty bundle is valid and shows “No posts found.” on the unfiltered list.

The category list is derived from bundled posts. Filtering is case-insensitive and requires every selected category. Category labels and filter-page titles use English case-insensitive numeric ordering (for example, `Tag 2` before `Tag 10`). The loader derives publication time from `Released on <t:...>` and sorts newest first, undated last, with equal dates ordered by English slug order. The browser sorts newest first and preserves the bundle order for ties.

`server.js` serves only `dist`, accepts GET and HEAD, and serves the generated shell with HTTP 404 for missing paths. Production needs no Node server.

## Routes and canonical URLs

Build and browser share `public/scripts/post-routes.js`. For example, `XMRiGUI Update V2.0.0` becomes `/blog/xmrigui-update-v2-0-0/`. Titles use NFKD normalization, combining-mark removal and ASCII hyphenation. Filename slugs must be portable directory names; duplicate slugs, empty or overlong title paths, and collisions between title paths and aliases are rejected.

Both the title path and `/blog/<filename-slug>/` get generated directories. `/blog/?post=<filename-slug>` also works. The old `/api/blog/<filename-slug>` and `/api/blog.js` URLs on the **blog site** are handled in the browser via `404.html`; they are not API endpoints and retain HTTP 404. A successful post render sets its canonical URL and replaces the address-bar path, stripping the `post` query parameter but preserving unrelated parameters and the fragment. Neither operation changes the initial HTTP status.

Renaming a title changes its canonical path; old title paths are not retained automatically. Filename aliases remain valid if the filename stays the same. Canonical URLs and Back links target `https://blog.free-time.me`, even in local previews.

## Markdown pipeline and trust

Post rendering removes H1 lines and lines containing `Categories:`, transforms Discord timestamps, parses Markdown with Marked, and sanitizes the resulting HTML with DOMPurify before inserting it. Titles and category labels use DOM/text APIs. Sanitization reduces executable-HTML and unsafe-link risks; it does not make all content or linked resources safe.

::: callout warning Homepage Markdown is trusted input
The homepage is rendered by Marked at build time **without DOMPurify**. Raw HTML can become executable deployed content. Restrict write access to `public/md/index.md` and review HTML changes; the browser post sanitizer does not protect this path.
:::

The homepage prose is readable without JavaScript; timestamp labels, the theme toggle and blog content need it. Timestamps use English (`en`) and refresh every 30 seconds. Absolute times use the viewer’s time zone. The theme preference is stored under the local-storage key `theme`.

The generated JSON contains the full Markdown of every bundled post. Do not put drafts, secrets or private content in `public/blogs/`. The stylesheet imports Google Fonts, and Markdown may reference remote resources; local-only sourcing does not prevent those external requests.

## Development checks

Keep route rules shared between build and browser. Use `tests/site.test.js` for routing, browser behavior and post sanitization, and `tests/local-posts.test.js` for local loader cases. See the [build/test sequence](./getting-started.md#getting-started-test-and-formatting).
