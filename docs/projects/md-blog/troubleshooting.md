# Troubleshooting

These checks are based on the local source, not on a live deployment. See [Source review](./index.md#md-blog-source-review) for scope.

## Build cannot discover posts

**Check:** Run `npm run build` from the MD-Blog root and read the first error. Check that `public/blogs/` exists and the Markdown files are readable. The loader walks subdirectories and reads `.md` files case-insensitively.

**Action:** Fix missing inputs or invalid metadata. There is no network discovery or alternate post source. Validation runs before `dist` is replaced, so a failed build can leave old output in place; later failures can leave partial output. Deploy only after a successful rebuild.

## Invalid or conflicting routes

**Check:** Compare the filenames and headings behind the slugs or paths named in the error. Filename stems must be portable directory names and unique ignoring case, even in separate subdirectories. Title paths must normalize to non-empty ASCII and be at most 180 characters. A title path cannot collide with another post’s title path or filename alias.

**Action:** Fix the filenames or headings and rebuild rather than removing validation. See [routing rules](./architecture.md#architecture-routes-and-canonical-urls).

## Content edits do not appear

**Check:** Compare `public/md/index.md` with `dist/index.html`, or compare the post in `public/blogs/` with `dist/data/local-posts.json`. For a deployed site, check whether the browser receives the latest bundle.

**Action:** Stop and rerun `npm run dev` locally; there is no watcher. For Pages, deploy the new `dist` and verify the workflow succeeded. The script’s version query changes when the script changes, not when only a Markdown post changes.

## Blog unavailable or stuck loading

**Check:** Inspect browser requests for `/scripts/blog.js`, its module dependencies and `/data/local-posts.json`. The data URL should return JSON with a `posts` array, not a 404 or an HTML shell. Look for `[blog]` errors in the browser console.

**Action:** Enable JavaScript and verify that the entire `dist` artifact is served from the domain root. Rebuild and redeploy if the bundle is missing, stale or invalid. A working homepage does not prove the blog assets are present. “Post not found” means the bundle loaded but did not contain a matching post; check the URL and bundle contents.

## Unexpected post order, category order or timestamp language

**Check:** Inspect the source `Released on <t:...>` token and the generated `publishedAt` value. Without a valid token the loader records `null` and the post sorts last. Equal dates keep the bundle’s slug order. Category labels and filter-page titles use case-insensitive numeric English sorting; filters require **all** selected categories.

**Action:** Correct the timestamp or `Categories:` line in the Markdown and rebuild. Timestamp labels use English, regardless of browser language; absolute times use the viewer’s time zone.

## Post renders with HTTP 404

**Check:** Inspect the initial HTTP response and whether `dist/blog/<path>/index.html` exists. Old `/api/blog/<filename-slug>` links on the blog domain render via `404.html` and intentionally retain HTTP 404. `/api/blog.js` similarly uses the 404 shell for the list. In contrast, `/blog/?post=<filename-slug>` uses the generated list shell.

**Action:** Use the generated canonical `/blog/<title-path>/` URL for HTTP 200. Rebuild and deploy for new posts; they cannot appear before the local bundle is published. An old title path is not retained after a rename, but an unchanged filename alias still works. Address-bar replacement and canonical tags do not change the original response status.

## Broken deployment assets

**Check:** Inspect the workflow logs, Pages settings and hosting path. All assets and the data URL are root-relative. Hosting `dist` under a repository subpath without adjusting URLs can break the blog even when the homepage opens.

**Action:** Serve the entire `dist` directory at the custom-domain root and verify DNS and HTTPS separately. Follow [setup and deployment](./getting-started.md#getting-started-deploy-with-pages).
