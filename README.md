# Jean C. Magana — E-Portfolio

A 5-tab e-portfolio for **PCK 1, Technology for Teaching and Learning 1** — BTLED, major in Home Economics, University of Camarines Norte.

Built as a static site (no framework, no build step): HTML, CSS and vanilla JS, with a light **Modern Filipiniana** design — ivory/sand palette, Oswald + Playfair Display + Cormorant Garamond, gold line borders, arch portrait, lace dividers.

## Pages

| Page | File | What it is |
| --- | --- | --- |
| Home | `index.html` | Hero, what's inside, statement, selected work |
| Course Subject | `course.html` | The subject and its ideas |
| Activity | `activities.html` | Row-list index of 12 outputs with filters |
| — detail pages | `activity-1.html` … `activity-13.html` | Story + photos + lightbox + next/prev |
| Reflection | `reflection.html` | The reflection essay |
| About the Author | `about.html` | Profile, tools, goals |
| Lesson plan | `activity-3.html` | Activity 3 embeds the full lesson-plan PDF inline |

## Highlights

- **Self-hosted** fonts (`assets/fonts/`), optimized WebP images, SVG line art, OG image
- **Lazy PDF preview** — the Activity 5 deck (`assets/docs/activity-5-deck.pdf`, 7 MB) only loads when requested
- **Activity 11** is intentionally omitted ("to be followed"); numbering runs 1–10, 12, 13
- **Accessibility pass**: skip links, focus styles, heading order, alt text, ARIA on filters/lightbox
- Print stylesheet and reduced-motion support

## Run locally

No build needed. Serve the folder:

```sh
# any static server works
python -m http.server 8000
```

or just open `index.html`.

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel, **Import Project → choose the GitHub repo**.
3. Framework preset: **Other** — there is nothing to build.
   - Build command: *(leave empty)*
   - Output directory: *(leave empty / root)*
4. Deploy. Done — no configuration file required.

## Repository layout

- `assets/` — fonts, images, docs, CSS, JS, SVG art (everything the site needs)
- `*.html` — pages at the root
- `PLAN.md` / `PROGRESS.md` — build plan and status log
- The original source files (`ACTIVITIES/`, `HOME PAGE/`, etc.) are **not** committed; the optimized web assets ship instead. See `.gitignore`.
