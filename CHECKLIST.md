# Before publishing

## Identity: `src/config/site.ts`
- [x] `name`: your real name or brand (currently `Davin-X`, taken from the GitHub handle)
- [ ] `tagline` and `bio`: 1–2 sentences in your own words
- [ ] `description`: default meta description
- [x] `contact`: VistoGallery GitHub Issues
- [ ] `public/favicon.svg`: the letter "D" placeholder; replace it with your mark (and update the header `brand__mark` in `Header.astro` if you want a logo image)
- [ ] `src/pages/about.astro`: add more about yourself

## Assets
- [x] VistoGallery screenshots: 16 copied from `visto-gallery/docs/screenshots/` (8 screens × light/dark; `library` is `library-grid` there, `edit` is `edit-editor`). Photo credits: `CREDITS.md` there
- [x] `public/og-default.jpg`: top of the dark Library shot, scaled to 1200 wide; replace with a designed card if you like
- [x] `public/icons/vistogallery.png`: 512×512, copied from `mac-gallery/src-tauri/icons/icon.png`

## VistoGallery facts: `src/data/apps.ts`
- [x] `version` / `releaseDate`: currently 0.7.0 / 2026-11-30 (from CHANGELOG); update on every release
- [ ] `requirements`: confirm macOS 13+; add Apple silicon / Intel support once confirmed
- [x] `links.download`: confirm `/releases/latest` has a downloadable macOS asset (.dmg / .zip)
- [x] Install steps: match them to the actual asset type (e.g. "open the .dmg and drag to Applications")
- [x] Feature descriptions: read each one and confirm it's accurate
- [x] Privacy points: confirm every statement (the only app request is the update check on GitHub; no telemetry; catalog stored locally)
- [ ] Remove or fill the `draft: true` "Next App" template when you add app #2

## SEO / deploy
- [x] Turn on publishing: Pages source "GitHub Actions" + repository variable `DEPLOY_PAGES=true` (README, "Deploy")
- [ ] After each app release: run the workflow again so the version and download link update
- [x] Final URL: https://davin-x.github.io/apps-site/ (canonical URL checked)
- [ ] `[slug].astro` JSON-LD `offers.price` is `0`; change it for paid apps
- [x] After deploy: open each page, test the download buttons, submit `sitemap-index.xml` in Google Search Console (optional, not done)
- [ ] Test an OG preview (e.g. paste the URL into a Slack/Discord message)
