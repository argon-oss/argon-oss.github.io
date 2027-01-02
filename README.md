# Argon OSS website

Static site for https://argon-oss.github.io/ — the organization homepage for
Argon OSS, "Open-source tools for terminal interfaces": the public projects
(glyph, garnet and spinel), the in-development nephrite agent CLI, the shared
terminal stack, and how the organization builds.

The project sources live in the `argon-oss/glyph`, `argon-oss/garnet`,
`argon-oss/spinel` and `argon-oss/nephrite` repositories; the published site
pages for glyph and garnet live here, so this is the single static site
repository and the single GitHub Pages deployment.

## Deployment

GitHub Pages serves this repository from the root of the `main` branch (legacy
Pages source: `main` / `/` root). There is no build step, no framework, and no
external runtime requests: commit and push static files to `main` and Pages
publishes them directly, including the project subdirectories.

## Local preview

From the repository root:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000/ (organization), http://localhost:8000/glyph/
and http://localhost:8000/garnet/.

## Files

```
index.html, 404.html, LICENSE, robots.txt   organization pages at /
glyph/          index.html, architecture.html, roadmap.html, LICENSE
garnet/         index.html, commands.html, architecture.html, roadmap.html, LICENSE
scripts/check-site.sh   dependency-free guard over every HTML page in the repo
```

Each project subdirectory carries its own `LICENSE` copy because its pages link
`./LICENSE` relative to the page; the root `LICENSE` covers the organization
pages.

Styles and favicons are not stored in this repository: every page loads the pinned
shared stylesheet `https://cdn.jsdelivr.net/gh/argon-oss/argon-cdn@v3/design/argon.css`
and the four-icon favicon set from `argon-cdn@v3/favicon/` (`favicon.ico`,
`favicon-32.png`, `favicon-16.png`, `apple-touch-icon.png`). Run
`sh scripts/check-site.sh` (POSIX `sh`, no `node` dependency) locally or rely on
`.github/workflows/check.yml` to enforce this on every push and pull request.
The guard resolves the repository root from its own path, walks all `*.html`
recursively (9 pages: 2 organization, 3 glyph, 4 garnet) and requires exactly one
pinned stylesheet link, the four pinned favicon links, and no local CSS files or
local stylesheet hrefs anywhere.

All content is licensed under Apache-2.0; see [LICENSE](./LICENSE).

## Brand assets

The brand avatar is served from [argon-cdn](https://github.com/argon-oss/argon-cdn) via jsDelivr (`https://cdn.jsdelivr.net/gh/argon-oss/argon-cdn@v2/avatar/avatar-dark.png`); the site is dark-only, so it always uses the dark variant. Both variants are kept in argon-cdn (`avatar-dark.png`, `avatar-light.png`) for surfaces with a light theme. Shared design and favicon assets are pinned to tag `v3` (`@v3/design/argon.css`, `@v3/favicon/...`), while avatars stay on `@v2`; publish a new tag in `argon-cdn` and update only the corresponding tag in the HTML files when either set changes.
