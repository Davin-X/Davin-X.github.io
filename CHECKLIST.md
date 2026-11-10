# Before publishing

## Identity: `src/config/site.ts`
- [ ] `name`: your real name or brand (currently `Davin-X`, taken from the GitHub handle)
- [ ] `tagline` and `bio`: 1–2 sentences in your own words
- [ ] `description`: default meta description
- [ ] `contact`: your preferred support channel (email `mailto:` or a GitHub Discussions/Issues URL)
- [ ] `public/favicon.svg`: the letter "D" placeholder; replace it with your mark (and update the header `brand__mark` in `Header.astro` if you want a logo image)
- [ ] `src/pages/about.astro`: add more about yourself (marked `TODO`)

## Assets
- [x] VistoGallery screenshots: 14 copied from `mac-gallery/docs/screenshots/` (7 screens × light/dark: library, albums, album-view, edit, duplicates, viewer, sources)
- [x] `public/og-default.jpg`: cropped from the dark Library shot; replace with a designed card if you like
- [x] `public/icons/vistogallery.png`: 512×512, copied from `mac-gallery/src-tauri/icons/icon.png`

## VistoGallery facts: `src/data/apps.ts`
- [ ] `version` / `releaseDate`: currently 0.3.3 / 2026-11-07 (from CHANGELOG); update on every release
- [ ] `requirements`: confirm macOS 13+; add Apple silicon / Intel support once confirmed
- [ ] `links.download`: confirm `/releases/latest` has a downloadable macOS asset (.dmg / .zip)
- [ ] Install steps: match them to the actual asset type (e.g. "open the .dmg and drag to Applications")
- [ ] Feature descriptions: read each one and confirm it's accurate
- [ ] Privacy points: confirm every statement (no network calls, no telemetry, catalog stored locally)
- [ ] Remove or fill the `draft: true` "Next App" template when you add app #2

## SEO / deploy
- [ ] Decide the final URL (user site, project path, or custom domain). The workflow handles it, but check the canonical URL in the page source after the first deploy.
- [ ] `[slug].astro` JSON-LD `offers.price` is `0`; change it for paid apps
- [ ] After deploy: open each page, test the download buttons, submit `sitemap-index.xml` in Google Search Console (optional)
- [ ] Test an OG preview (e.g. paste the URL into a Slack/Discord message)
