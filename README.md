# kanishchugh.github.io

Kanish Chugh's resume-style site: plain HTML and CSS, no build step.

- `index.html`: the resume page (letterhead, summary, experience, selected projects, skills, education and certifications, writing, contact); the fleet diagram is an inline SVG in this file
- `resume.pdf`: the same resume exported from the print stylesheet with headless Chrome
- `assets/site.css`: tokens and styles, the motion rules (hero ink reveal, plan-gate pulse, fleet connectors), and the `@media print` resume sheet; screenshots and the fleet diagram are hidden in print
- `assets/site.js`: copy-email button, note anchors, print buttons, count-up figures (the final number is in the HTML; JS only animates to it) and the on-screen animation observer
- `assets/img/`: WebP captures from the harness CLI and terminal dashboard (q80), used in Selected projects
- `assets/menu.css`, `assets/menu.js`: folds the nav into a Menu button on narrow screens
- `assets/sign.css`: styles for the drawn name in the letterhead
- `assets/fonts/font.css`, `assets/fonts/OFL.txt`: Familjen Grotesk (SIL Open Font License 1.1)
- `assets/favicon.svg`

## Preview

From the repo root:

```bash
python -m http.server 8000
```

Open http://localhost:8000/.

Ctrl+P prints the clean resume: the `@media print` rules in `assets/site.css` lay it out as a resume sheet. `.nojekyll` keeps GitHub Pages from running Jekyll over the files.
