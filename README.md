# Argon OSS website

Static site for https://argon-oss.github.io/ — the organization homepage for
Argon OSS, "Open-source tools for terminal interfaces", home of glyph.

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
- `assets/styles.css`, `assets/app.js` — styles and optional install-command copy button
- `LICENSE` — Apache License 2.0

All content is licensed under Apache-2.0; see [LICENSE](./LICENSE).

## Brand assets

The dark/light brand avatars are served from [argon-cdn](https://github.com/argon-oss/argon-cdn) via jsDelivr (`https://cdn.jsdelivr.net/gh/argon-oss/argon-cdn@v1/avatar/avatar-dark.png`, `...-light.png`), so every Argon OSS site uses one source of truth. To update the avatars, publish a new tag in `argon-cdn` (for example `v2`) and replace `@v1` with that tag in the HTML files.
