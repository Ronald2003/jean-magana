# Progress — Jean C. Magana E-Portfolio

> Status log for the build of the 5-tab e-portfolio (Home, Course Subject, Activity, Reflection, About the Author).
> Style: light Modern Filipiniana — ivory/sand/peach base, crimson + royal blue accents, antique gold lines, Oswald headings, Playfair Display body, Cormorant Garamond italics.

## Done
- [x] Content audit of all source files (txt/docx/PDF/images) — `PLAN.md` written
- [x] Images converted + optimised to `assets/img/*.webp`
- [x] Self-hosted fonts in `assets/fonts/` + `assets/css/fonts.css`
- [x] SVG art: lace, sampaguita, arch-lines, noise, favicon (`assets/art/`)
- [x] Design system + components + responsive/print/reduced-motion in `assets/css/style.css`
- [x] Interactions in `assets/js/main.js` (mobile nav, reveal, filters, hash-open, lightbox, lazy PDF, year)
- [x] All pages built: `index.html`, `course.html`, `activities.html`, `reflection.html`, `about.html`
- [x] Activity row-list layout (matches requested screenshot):
  - number, thumbnail, photo-count pill, title, subtitle, 2-line excerpt with "…", "OPEN >" link
  - each row links to its own detail page with full description + all photos
- [x] 12 activity detail pages generated: `activity-1…13.html` (skip 11 — to be followed)
- [x] Detail pages: hero meta, pill badge, story copy, photo gallery + lightbox, next/prev pager
- [x] Non-photo outputs get designed previews (lesson plan sheet, deck, web app, advocacy card)
- [x] Activity 5 deck PDF copied to `assets/docs/activity-5-deck.pdf`, lazy-loads in an iframe on request
- [x] `assets/img/og.jpg` (1200×630) for social sharing
- [x] Index page links now point to detail pages (`activity-2.html`, `activity-10.html`, `activity-8.html`) instead of hash anchors
- [x] Lesson-plan encoding fixed (—, ←, →, “”, ·, © render correctly; file saved UTF-8)
- [x] Table overflow handled: `.table-scroll` wrappers + swipe hints on `lesson-plan.html` (page later replaced by the PDF embed)
- [x] A11y pass: one h1 per page, no heading jumps, footer `<h4>`→`<h2>`, gallery buttons labelled, skip link, `:focus-visible`, `lang` set, filter buttons `aria-pressed`, activity rows close on Escape
- [x] Colour contrast fixed: `--ink-55` and `--gold-deep` darkened, statement accent lightened for use on dark band
- [x] Responsive pass: no horizontal overflow at 1440/1024/820/768/390/320 (only intended scrollable tables)
- [x] Automated final audit — all 18 pages: 0 a11y issues, 0 console errors, 0 broken local links, 0 page overflow
- [x] Filters verified: All / AI & Digital Tools / Lesson Planning / Assessment / Growth & Advocacy return the right rows
- [x] Lightbox verified on detail pages (opens, Escape closes, arrows navigate)
- [x] PDF preview verified on `activity-5.html` (iframe loads `assets/docs/activity-5-deck.pdf#view=FitH`)
- [x] Temporary `og-source.html` deleted
- [x] **Live previews inside the pages** (no leaving the portfolio):
  - Activity 5 — PDF deck embedded and visible in the page (browser PDF viewer), download link kept
  - Activity 6 — Kitchen Hygiene Lab app embedded as a live iframe
  - Activity 13 — advocacy campaign video (`GROUP 2_MENTAL HEALTH.mp4` on Google Drive) plays inline via Drive preview player
  - Activity 4 — second source photo added (HEIC → webp) so all photos show; index pill updated to "2 photos"
- [x] Photo-count pills now match the real number of photos per activity (verified 1, 2, 3 against galleries)
- [x] Embeds verified: PDF + app + video all load in iframes; no mobile overflow at 390px; no console/page errors
- [x] **Activity 3 now embeds the real lesson-plan PDF** (`assets/docs/activity-3-lesson-plan.pdf`, 222 KB, from Jean's own conversion) in the same full-width framed card style as Activity 5 — replacing the hand-built `lesson-plan.html` page and the fake document mock. `lesson-plan.html` removed, dead CSS cleared, index pill now "pdf plan".

## In progress
- (none — build complete; live-preview round done)

## Next steps
- [ ] User review of the site (open `index.html` locally or via the preview server at http://127.0.0.1:5000)
- [ ] Push to GitHub and create the repository
- [ ] Deploy to Vercel (static site, no build step)
- [ ] Final live check after deploy (fonts, PDF, app, video, OG image)

## Notes
- Activity 11 is "to be followed" — omitted; numbering stays 1–10, 12, 13. Structure is data-driven in `imgtools/gen-activities.js`, so it can be added in one line when it exists.
- Original source files under `HOME PAGE/`, `Course Subject/`, `ACTIVITIES/`, `REFLECTION/`, `About the Author/` are untouched.
