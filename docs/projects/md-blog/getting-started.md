# Getting Started

See [Source review](./index.md#md-blog-source-review) for the inspected revisions and scope.

## Prerequisites

Use Git, npm and a Node runtime compatible with the lockfile. Use **Node 26** to match the Pages workflow; the upstream README mentions Node 24. Installing dependencies needs npm registry access, but the build and tests do not require an external blog service. The blog needs JavaScript in the browser.

## Build and preview

```bash
git clone https://github.com/FreetimeMaker/MD-Blog.git
cd MD-Blog
npm ci
npm run dev
```

Open `http://localhost:3000`. `/` shows the built homepage from `public/md/index.md`. `/blog/` loads the generated post list and filters from `/data/local-posts.json`; open a post to check its rendered Markdown. `npm start` runs the same build and preview. Set `PORT` to change the preview port.

The preview serves only `dist` and has no watcher. After editing content, stop the preview, rerun `npm run dev` and reload. If the build fails, start with the [local Markdown checks](./troubleshooting.md#troubleshooting-build-cannot-discover-posts).

## Edit and publish content

- Edit `public/md/index.md` for the homepage.
- Add or edit Markdown in `public/blogs/`; nested directories are supported. The filename stem supplies the legacy slug and must be unique across directories, ignoring case. The first H1 supplies the title; otherwise the filename stem is used with hyphens and underscores replaced by spaces.
- Use a `Categories:` line for comma-separated tags and a `Released on <t:...>` timestamp for publication order. Undated posts sort last.
- Rebuild and deploy to publish additions, edits or removals. The build generates title paths, filename aliases and the static JSON bundle. There is no separate publishing step or runtime update.

## Test and formatting

```bash
npm run build
npm test
```

The tests need a completed `dist` build. They cover Markdown discovery and sorting, browser rendering with mocked local data, route validation, sanitization, legacy URLs and preview HTTP behavior. The source repo also configures a Lefthook pre-commit job to run `prettier --write --ignore-unknown` on staged files.

## Deploy with Pages

1. Select **GitHub Actions** in repository Pages settings.
2. Configure `blog.free-time.me`, DNS and HTTPS separately.
3. Push to `main` or dispatch `.github/workflows/pages.yml` manually.
4. Check the job results and deployed `/`, `/blog/`, `/data/local-posts.json` and a generated post path such as `/blog/xmrigui-update-v2-0-0/`. Verify the post returns HTTP 200 and has the expected canonical URL.

The workflow installs with `npm install`, builds, tests and uploads only `dist`. Deploy the whole artifact, including its generated data and `404.html`. Root-relative URLs assume hosting at the domain root; a repository subpath is not supported without changes. See [HTTP 404 behavior](./troubleshooting.md#troubleshooting-post-renders-with-http-404) for legacy links.
