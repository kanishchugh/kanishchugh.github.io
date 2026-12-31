# kanishchugh.github.io

Kanish Chugh's portfolio: plain HTML and CSS, no build step.

- `index.html`: the portfolio (opening, about, selected work, how I work, notes, now, stack, contact)
- `automation/index.html`: the one-pager served at `/automation/`, print-friendly
- `automation/kanish-automation-onepager.pdf`: the printed A4 one-pager, exported from the page with headless Chrome
- `assets/site.css`: tokens and styles for both pages
- `assets/site.js`: copy-email button, note anchors, print handling
- `assets/menu.css`, `assets/menu.js`: folds the nav into a Menu button on narrow screens
- `assets/sign.css`: styles for the drawn name in the opening
- `assets/fonts/font.css`, `assets/fonts/OFL.txt`: Familjen Grotesk (SIL Open Font License 1.1)
- `assets/favicon.svg`

The name in the opening is drawn as SVG outlines with `sign.mjs` from Leonxlnx/taste-skill (design-taste-frontend 2.6), the same skill that supplied the type system, the folded menu and the `look.mjs` layout check. Keep `assets/fonts/OFL.txt` with `assets/fonts/font.css`.

## Preview

From the repo root:

```bash
python -m http.server 8000
```

Open http://localhost:8000/ for the portfolio and http://localhost:8000/automation/ for the one-pager.

The one-pager has a "Print or save PDF" button; the print stylesheet is `@media print` at the bottom of `assets/site.css`. `.nojekyll` keeps GitHub Pages from running Jekyll over the files.
