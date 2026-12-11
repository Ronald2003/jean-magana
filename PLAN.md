# E-Portfolio — Build Plan

**Client:** Jean C. Magana · BTLED – Home Economics, University of Camarines Norte (Abaño Campus)
**Subject:** PCK 1 — Technology for Teaching and Learning 1 · Instructor: Aldrin Jake Asis, MAEd
**Style:** light, elegant Modern Filipiniana / heritage
**Status:** planning — nothing built yet

---

## 1. What we have (content audit)

| Folder | Asset | Usable? | Action |
|---|---|---|---|
| Home Page | `Profile.jpg` 1080×1518 | Yes | Crop off the "SEC. JEAN C. MAGANA / SK SECRETARY" caption band, keep the SK seal backdrop. Two sizes (arch frame + OG image). |
| Home Page | `intro.txt` | Yes | Edit lightly, use as hero lead + intro paragraph. |
| Course Subject | `New Text Document.txt` | Yes, with a conflict | Course description + instructor. **File says "PCK 2" in two places and "PCK 1" in two places** — needs your confirmation. |
| Activities | 10 × `Short description.docx` | Yes | Convert to clean web copy (keep her voice, fix typos only). |
| Activities | Activity 1 | 2 near-identical survey photos | Pick one, use the second as gallery. |
| Activities | Activity 2 | 3 JPGs (Lotion, Water Bottle, Teachable Machine) | Use all three in a small gallery. |
| Activities | Activity 3 | Lesson plan text (long) | Publish as a styled "document" view (objectives, procedure, rubric) — not a raw .docx download. |
| Activities | Activity 4 | JPEG + HEIC | JPEG is fine (741 KB). HEIC ignored. |
| Activities | Activity 5 | `Ppt.pdf` **7 MB** | Do **not** load on page load. Click-to-preview PDF viewer (lazy) + "Open deck" button. |
| Activities | Activity 6 | Text + `kitchenhygiene-lab.ai.studio` | Link card — I will test that the app URL still loads. |
| Activities | Activity 7 | 3 HEIC only (2.3–2.5 MB each) | **Must convert to JPG** — browsers can't display HEIC. Resize to 1600px. |
| Activities | Activity 8 | 2 PNG certificates | Use the cleaner one; present as a framed document. |
| Activities | Activity 9 | Tall screenshot 979×2232 | Present inside a phone/paper frame, not stretched full width. |
| Activities | Activity 10 | 2 HEIC | Convert to JPG, pick the better one. |
| Activities | Activity 12 | Tall screenshot 979×2232 | Same treatment as Activity 9. |
| Activities | Activity 13 | Google Drive link only | Button/link card. **Must confirm the file is set to "Anyone with the link".** |
| Reflection | `overall reflection.txt` | Yes — strong, ~1,100 words | Keep verbatim; typographic treatment only. |
| About | `about the author.txt` | Yes | Keep voice; add facts table, skills, goals. |
| — | **Activity 11** | **Missing** | Numbering jumps 10 → 12. Include a gap, renumber, or send the file? |

### Asset work before building
1. Install `sharp` + `heic-convert` (Node is available; no Python/ImageMagick on this machine).
2. Convert HEIC → JPG (Activities 7, 10), strip metadata, max 1600 px.
3. Re-encode every photo to WebP + JPG fallback at 2 widths (800 / 1600), target < 180 KB each.
4. Crop portrait to remove caption band; keep the seal; export 1200×1600 + 600×800.
5. Build favicon + social share image (1200×630) from the arch portrait.

---

## 2. Structure

Plain static site — **no framework, no build step**. Five real pages (not one scrolling page with JS tabs), so each section is directly linkable, printable and fast.

```
Jean Magana/
├─ index.html            Home
├─ course.html           Course Subject
├─ activities.html       Activity
├─ reflection.html       Reflection
├─ about.html            About the Author
├─ assets/
│  ├─ css/style.css      design tokens + components
│  ├─ js/main.js         nav, reveal, activity detail, lightbox, PDF lazy load
│  ├─ img/               optimised photos
│  ├─ art/               seal.svg, lace.svg, sampaguita.svg, favicon
│  └─ docs/              activity-5-deck.pdf, activity-3-lesson-plan.html
└─ PLAN.md
```

The five "tabs" are the global nav: a sticky ivory bar with a sampaguita mark + wordmark, gold hairline underneath, active tab marked in crimson with a drawn gold underline. On mobile (≤ 820 px) it becomes a full-screen ivory menu with large Oswald links and the lace pattern.

---

## 3. Design system

### Palette (70 / 20 / 10 as specified)
| Token | Hex | Use |
|---|---|---|
| `--ivory` | `#F8F1E4` | page ground (60%) |
| `--sand` | `#EBD9BC` | section bands, cards (10%) |
| `--peach` | `#E8C5A5` | portrait mat, tags, subtle fills |
| `--crimson` | `#B3283C` | primary buttons, active nav, pull-quote rules, eyebrow labels |
| `--blue` | `#2F4FA0` | links, secondary buttons, "unit" tags |
| `--gold` | `#D9A93A` | 1 px hairlines, dividers, frames, small ornaments (never small text) |
| `--green` | `#7FB23A` | 3–5 % touch: one dot, one leaf stroke, success states |
| `--ink` | `#2A1D18` | body text (13.9:1 on ivory — passes AA/AAA) |

Text-safe gold: `#8A6A1F` for any gold-coloured small label (raw gold on ivory is ~2:1, decorative use only).

### Type
- **Oswald** — headings, numbers, nav, eyebrows. Uppercase, tracking `.02em`, weights 400/500/600. Scale via `clamp()`: 72 → 34 px.
- **Playfair Display** — body, 17–19 px, line-height 1.75, max 68ch. Long essay stays comfortable.
- **Cormorant Garamond italic** — pull quotes, the author's signature, oversized numerals. This is how both body fonts from your brief get used without muddying readability.
- Meta line uses Oswald 400 at 11–12 px, tracking `.18em`, uppercase — the "museum label" feel.

### Signature details
1. **Arch frame** — portrait in `border-radius: 999px 999px 20px 20px`, double gold rule (1 px outer + 6 px ivory mat + 1 px inner), small sampaguita at the apex, soft shadow below.
2. **Seal watermark** — faint circular line-art seal (6 % gold) behind the hero, slowly unchanged. *Do you have the official SK seal as PNG/SVG? If yes I'll use it; if not I'll draw a heritage line-art seal with your name ring.*
3. **Lace / piña band** — hand-authored repeating SVG motif (sampaguita + leaf + scallop), used as a 40–64 px divider band at ~14 % gold, between sections. One file, ~3 KB, no image download.
4. **Gold hairlines** — `1px solid rgba(217,169,58,.5)`, with double-rule dividers (1 px + 3 px gap + 1 px) between major blocks.
5. **Paper texture** — SVG `feTurbulence` noise at 3 % over the ivory ground, fixed, no repaint cost.
6. **Cards** — radius 18 px, ivory surface, gold hairline, soft shadow `0 18px 40px -24px rgba(42,29,24,.35)`; lift 2 px + shadow on hover.
7. **Sampaguita line-art** — inline SVG used as list bullets, section marks, and the nav logo.

### Motion
- Hero enters once on load: portrait mask-reveal, then name/subtitle/buttons staggered 80 ms, arch line draws.
- Sections fade-up **once** (IntersectionObserver, 12 px travel, 500 ms), disabled under `prefers-reduced-motion`, and never hidden without JS (no-JS = fully visible).
- Hover: card lifts 2 px, photo zooms 1.02, links draw an underline, buttons step down 1 px on press.
- One "dealt moment" on Home: a type-led statement (oversized Oswald + Cormorant italic) that assembles once when it enters view. No scroll-jacking, no parallax.
- Page load: 150 ms ivory veil fade between pages (CSS only).

### Accessibility & performance
- Focus ring: 2 px gold offset ring + crimson glow, visible on ivory and sand.
- 44 px minimum tap targets, one `<h1>` per page, real alt text on every photo (describing the actual output, not "image").
- Contrast verified for every text/background pair; gold used decoratively only.
- Vanilla JS < 8 KB, fonts subset (latin) with `display: swap`, images lazy-loaded except the hero.
- Print stylesheet so she can submit the portfolio as PDF cleanly (hides nav, expands activity details).

---

## 4. Page-by-page plan

### Home (`index.html`)
| # | Block | Content | Height |
|---|---|---|---|
| 1 | Hero | Eyebrow "E-PORTFOLIO · PCK 1"; H1 "JEAN C. MAGANA"; line "BTLED – Home Economics · University of Camarines Norte"; one-sentence intro; buttons **Explore my works** / **About me**; fact strip "3rd Year · 13 Activities · 1 Semester". Arch portrait right, seal watermark behind. | 1 screen |
| 2 | What's inside | 4 numbered cards → Course, Activities, Reflection, Author. Gold hairline top, arch icon marks. | ~1 screen |
| 3 | Dealt moment | Type-led: "FROM USING TECHNOLOGY / TO TEACHING WITH PURPOSE", Cormorant italic aside, lace band. | ~0.8 |
| 4 | Selected works | 3 cards (Lesson Plan, AI Deck, Kitchen Hygiene app) with hover lift → jump into Activities. | ~1 |
| 5 | Closing | Crimson band, "Read my reflection", gold rule, → Reflection. | ~0.6 |

### Course Subject (`course.html`)
1. **Header** — eyebrow "THE COURSE", H1 "Technology for Teaching and Learning 1", description lead, formal bordered identity card (Course code · Title · Instructor · Program · Year).
2. **At a glance** — fact table in the "museum label" style (course code, instructor, program, major, campus, year level).
3. **Course description** — two-column prose from the source text; pull statement on a sand panel.
4. **What I learned to do** — 4 tiles (plan with tech, build materials, assess digitally, teach digital citizenship), each grounded in her reflection.
5. **Bridge** — "See the 13 outputs" → Activities.

### Activity (`activities.html`)
1. **Header** — eyebrow "THE WORK", H1 "Activities & Outputs", count, one-line intro, filter chips (All · AI & Digital Tools · Lesson Planning · Assessment · Digital Citizenship · Advocacy).
2. **Grid** — 12 cards: number 01–13, title, one-line excerpt, 4:3 thumbnail (hover zoom), gold hairline, soft radius. Number badge in Oswald gold.
3. **Detail** — card expands in place (height + fade, focus moves into it, Esc closes) with: full description, photo gallery, and one action ("Open the AI app", "Preview the deck", "Read the lesson plan", "Open advocacy campaign").
4. **Lightbox** — click any photo for full-screen viewer with prev/next, Esc/arrow keys, focus trap.
5. **Footer CTA** — "Read what I learned" → Reflection.

*Why expand-in-place, not 12 separate pages:* one page to maintain, fast, and the visitor keeps their place in the grid. Deep links still work (`activities.html#activity-6` opens that card).

### Reflection (`reflection.html`)
1. **Header** — eyebrow "REFLECTION", H1 "My Journey in Technology for Teaching and Learning 1", "6 min read", lace band.
2. **Essay** — 68ch column, drop cap, Cormorant pull quotes: *"Technology is only a tool, not a replacement for the teacher."* and *"…with purpose, with creativity, and with heart."*
3. **Then & Now** — small two-column summary (what I thought / what I learned), clearly a summary of her essay, not new claims.
4. **Close** — thank-you line on sand, gold rule, → About the Author.

### About the Author (`about.html`)
1. **Hero** — large arch portrait, H1 "Jean C. Magana", role lines, bio, quick facts (program, major, campus, year, subject).
2. **A little about me** — prose from her text.
3. **What I value** — 3 cards: hands-on learning, technology with purpose, inspiring students.
4. **Tools I use** — tags: Canva, Google Forms, Teachable Machine, AI Studio, lesson planning. (Only tools her own text names.)
5. **Closing note** — her thank-you + Cormorant signature-style name, lace band, footer.

---

## 5. Copy approach
- Keep her voice. Only fix punctuation, capitalisation and run-on sentences; no rewriting into marketing tone.
- No invented quotes, awards, testimonials or contact details.
- Every activity keeps its own number and title so it matches her submission.
- Flag (not silently fix) the "PCK 1 / PCK 2" conflict and the missing Activity 11.

---

## 6. Build phases
1. **Assets** — convert/optimise photos, crop portrait, build SVG art (seal, lace, sampaguita, favicon, OG image).
2. **Design foundation** — tokens, type scale, nav, footer, buttons, cards, dividers, paper texture.
3. **Home** — hero + arch + seal, then the four blocks.
4. **Course → Activities → Reflection → About** in that order.
5. **Motion + interaction** — entrance, reveals, expand, lightbox, PDF preview.
6. **QA** — real browser passes at 1440, 1024, 820, 768, 390 and 320; keyboard pass; contrast check; perf; then fix.
7. **Handover** — local folder + optional deploy (Netlify / GitHub Pages / Vercel).

### How I'll use the skills + One Page Love
- **tasteskill (design-taste-frontend)** for the quality floor: equal content edges, one section per screen, real photographs, one button system, and its headless-browser checkers (`check.mjs`, `consistency.mjs`, `perf.mjs`, copy lint) plus screenshot review at five widths. Its "company site" rules that fight your heritage brief (decorative grounds, arch frames) are intentional deviations — the checks that matter (edges, overlap, contrast, tap size, weight) still get enforced.
- **One Page Love** for reference — the useful patterns found: Manna's warm-beige, huge-type restraint; Rinat Seif's museum-label identity card; Maxmillion's fact table; Léo Chéron's portrait-led hero. Borrow the *structure*, not the look.
- Reference links: `onepagelove.com/manna`, `onepagelove.com/rinat-seif`, `onepagelove.com/maxmillion-mclaughlin`, `onepagelove.com/leo-cheron`.

---

## 7. Open questions (blocking or near-blocking)
1. **Course code:** PCK 1 or PCK 2? Her files use both. (Title says "PCK 1 — Technology for Teaching and Learning 1", the reflection opens with "PCK 2".)
2. **Activity 11:** missing from the folder. Include the gap, renumber, or is there a file to add?
3. **SK seal:** official seal PNG/SVG, or should I draw a heritage line-art seal?
4. **Contact:** email / social links for the About page? If none, I'll leave it out rather than invent.
5. **Hosting:** local files only, or deploy to Netlify / GitHub Pages?
6. **Activity 13:** is the Google Drive file public? Otherwise the button will hit a permission wall.
