# Argon OSS website

Static site for https://argon-oss.github.io/ — the organization homepage for
Argon OSS, "Open-source tools for terminal interfaces": the public projects
(glyph and garnet), the shared terminal stack, and how the organization builds.

## Deployment

GitHub Pages serves this repository from the root of the `main` branch. There
is no build step, no framework, and no external runtime requests: commit and
push static files to `main` and Pages publishes them directly.

## Local preview

From the repository root:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000/.

## Files

- `index.html` — organization landing page
- `404.html` — GitHub Pages custom 404
- `scripts/check-site.sh` — dependency-free guard for the pinned bundle, favicon set and local CSS invariant
- `LICENSE` — Apache License 2.0

Styles and favicons are not stored in this repository: every page loads the pinned
shared stylesheet `https://cdn.jsdelivr.net/gh/argon-oss/argon-cdn@v3/design/argon.css`
and the four-icon favicon set from `argon-cdn@v3/favicon/` (`favicon.ico`,
`favicon-32.png`, `favicon-16.png`, `apple-touch-icon.png`). Run
`sh scripts/check-site.sh` locally or rely on `.github/workflows/check.yml` to
enforce this on every push and pull request.

All content is licensed under Apache-2.0; see [LICENSE](./LICENSE).

## Brand assets

The brand avatar is served from [argon-cdn](https://github.com/argon-oss/argon-cdn) via jsDelivr (`https://cdn.jsdelivr.net/gh/argon-oss/argon-cdn@v2/avatar/avatar-dark.png`); the site is dark-only, so it always uses the dark variant. Both variants are kept in argon-cdn (`avatar-dark.png`, `avatar-light.png`) for surfaces with a light theme. Shared design and favicon assets are pinned to tag `v3` (`@v3/design/argon.css`, `@v3/favicon/...`), while avatars stay on `@v2`; publish a new tag in `argon-cdn` and update only the corresponding tag in the HTML files when either set changes.
