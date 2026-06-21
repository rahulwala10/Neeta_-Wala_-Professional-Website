# Neeta Wala — Website

Personal website for Neeta Wala — Indian Languages, Sanskrit & Holistic Wellness Educator (Mumbai & online worldwide).

Static site: plain HTML, CSS and vanilla JavaScript. No build step.

## Publish on GitHub Pages

1. Create a new repository on GitHub and upload all files in this folder (keep the structure intact).
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`, branch `main`, folder `/ (root)`, then **Save**.
4. Your site goes live at `https://<your-username>.github.io/<repo-name>/` within a minute or two.

`index.html` is the entry point GitHub Pages serves automatically.

## Files

- `index.html` — the published page (identical to `Neeta Wala - Website.html`)
- `styles/` — stylesheets (tokens, sections, motion, data-viz)
- `viz/` — animated background, charts, gauges, cursor
- `site.js` — site interactions (nav, reveals, accordions, carousel)
- `assets/` — portrait image
- `lib/` — in-page tweak panel (optional)

## Local preview

Open `index.html` in any browser, or run a simple server:

```
python3 -m http.server
```

Then visit `http://localhost:8000`.
