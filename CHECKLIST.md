# Before publishing

## Identity: `src/config/site.ts`
- [x] `name`: your real name or brand (currently `Davin-X`, taken from the GitHub handle)
- [ ] `tagline` and `bio`: 1–2 sentences in your own words
- [ ] `description`: default meta description
- [x] `contact`: GitHub profile (each app’s issue tracker is listed on the About page)
- [x] `public/favicon.svg`: "Dx" mark
- [x] `src/pages/about.astro`: About text

## Assets
- [x] VistoGallery screenshots: 16 copied from `visto-gallery/docs/screenshots/` (8 screens × light/dark; `library` is `library-grid` there, `edit` is `edit-editor`). Photo credits: `CREDITS.md` there
- [x] `public/og-default.jpg`: top of the dark Library shot, scaled to 1200 wide; replace with a designed card if you like
- [x] `public/icons/vistogallery.png`: 512×512, copied from `visto-gallery/src-tauri/icons/icon.png`

## VistoGallery facts: `src/data/apps.ts`
- [x] `version` / `releaseDate`: currently 0.7.1 / 2026-11-30 (from CHANGELOG); update on every release
- [ ] `requirements`: confirm macOS 13+; add Apple silicon / Intel support once confirmed
- [x] `links.download`: confirm `/releases/latest` has a downloadable macOS asset (.dmg / .zip)
- [x] Install steps: match them to the actual asset type (e.g. "open the .dmg and drag to Applications")
- [x] Feature descriptions: read each one and confirm it's accurate
- [x] Privacy points: confirm every statement (the only app request is the update check on GitHub; no telemetry; catalog stored locally)

## SEO / deploy
- [x] Turn on publishing: Pages source "GitHub Actions" + repository variable `DEPLOY_PAGES=true` (README, "Deploy")
- [ ] Check the first daily scheduled build runs, so version and download link update by themselves (add `changes` notes by hand)
- [x] Final URL: https://davin-x.github.io/apps-site/ (canonical URL checked)
- [ ] `[slug].astro` JSON-LD `offers.price` is `0`; change it for paid apps
- [x] After deploy: open each page, test the download buttons, submit `sitemap-index.xml` in Google Search Console (optional, not done)
- [ ] Test an OG preview (e.g. paste the URL into a Slack/Discord message)
