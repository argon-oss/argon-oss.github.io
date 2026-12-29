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
- `assets/styles.css` — styles
- `LICENSE` — Apache License 2.0

All content is licensed under Apache-2.0; see [LICENSE](./LICENSE).

## Brand assets

The brand avatar is served from [argon-cdn](https://github.com/argon-oss/argon-cdn) via jsDelivr (`https://cdn.jsdelivr.net/gh/argon-oss/argon-cdn@v2/avatar/avatar-dark.png`); the site is dark-only, so it always uses the dark variant. Both variants are kept in argon-cdn (`avatar-dark.png`, `avatar-light.png`) for surfaces with a light theme; the pinned tag is `v2` (avatar revision 2); to update the avatars, publish a new tag in `argon-cdn` (for example `v3`) and replace `@v2` with that tag in the HTML files.
