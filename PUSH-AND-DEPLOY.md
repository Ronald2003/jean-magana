# Push & Deploy — Jean Magana E-Portfolio

Everything is committed locally. Run these when you're ready to go live.

## 1. Create the GitHub repo & push

Make sure you're logged in to GitHub CLI once:

```sh
# in: C:\Client portfolio\Jean Magana
gh auth login          # follow the prompts (HTTPS, browser)
gh repo create jean-magana-eportfolio --public --source . --push
```

> **Private instead?** swap `--public` for `--private`.

If you'd rather create the repo on github.com by hand:
1. New repository → name `jean-magana-eportfolio`
2. Do **not** tick "Add a README" (one already exists)
3. Then push:

```sh
git remote add origin https://github.com/YOUR-USERNAME/jean-magana-eportfolio.git
git push -u origin main
```

## 2. Deploy to Vercel (no code needed)

**Option A — dashboard (easiest, no CLI):**
1. Go to vercel.com → **Add New… → Project**
2. Import the GitHub repo `jean-magana-eportfolio`
3. Framework preset: **Other**
   - Build command: *(leave empty)*
   - Output directory: *(leave empty / root)*
4. **Deploy.** It's a static site — nothing to build.

**Option B — CLI:**

```sh
npm i -g vercel
vercel login          # opens browser
vercel --prod
```

## 3. After deploy

- Open the `*.vercel.app` URL, check:
  - fonts (Oswald / Playfair / Cormorant load)
  - Activity 5 deck preview button
  - lightbox on photo pages
  - 390px mobile view
- Optional: add a custom domain in Vercel → Project → Settings → Domains.

## Notes

- Repo contains only the site (assets + pages). The original source folders are gitignored.
- The PDF is 7 MB; first load of the deck preview is a bit slow by design (lazy).
- The deck PDF iframe needs a host that serves PDFs with the correct content-type. Vercel handles this correctly; GitHub Pages also works if you ever prefer it.
