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
- `assets/styles.css`, `assets/app.js`, `assets/avatar.svg` — styles, optional
  install-command copy button, and self-hosted brand mark
- `LICENSE` — Apache License 2.0

All content is licensed under Apache-2.0; see [LICENSE](./LICENSE).
