# kanishchugh.github.io

Kanish Chugh's portfolio: plain HTML and CSS, no build step.

- `index.html`: the portfolio (hero, about, selected work, how I work, notes, now, stack, contact)
- `automation/index.html`: the one-pager served at `/automation/`, print-friendly
- `assets/site.css`: tokens and styles for both pages
- `assets/site.js`: copy-email button, note anchors, print handling
- `assets/favicon.svg`

## Preview

From the repo root:

```bash
python -m http.server 8000
```

Open http://localhost:8000/ for the portfolio and http://localhost:8000/automation/ for the one-pager.

The one-pager has a "Print or save PDF" button; the print stylesheet is `@media print` at the bottom of `assets/site.css`. `.nojekyll` keeps GitHub Pages from running Jekyll over the files.
