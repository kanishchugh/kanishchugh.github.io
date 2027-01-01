# kanishchugh.github.io

Kanish Chugh's resume-style site: plain HTML and CSS, no build step.

- `index.html`: the resume page (letterhead, summary, experience, selected projects, skills, education and certifications, writing, contact)
- `resume.pdf`: the same resume exported from the print stylesheet with headless Chrome
- `assets/site.css`: tokens and styles, including the `@media print` resume sheet
- `assets/site.js`: copy-email button, note anchors, print buttons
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
