# Apps site

A fast, static portfolio site for publishing your apps. Each app gets a card, a detail page (screenshots, features, requirements, install notes, privacy, downloads) and a sitemap entry, all from one data file.

Built with [Astro](https://astro.build): plain HTML and CSS output, about 1 KB of JavaScript (only for the screenshot lightbox and copy buttons), no trackers.

## Sitemap

```
/                     Home: hero · featured app · all-apps grid · about/principles
/apps/                All apps (card grid)
/guides/<slug>/       Task guides from src/data/guides.ts
/apps/<slug>/         App detail (one per entry in src/data/apps.ts)
/about/               About, support & contact
/404.html             Not found
/sitemap-index.xml    Generated
/robots.txt           Generated
```

### App detail page layout

```
Breadcrumb
Header ─ icon · name · tagline · [Download for macOS] [View source on GitHub] · meta line
Screenshots ─ first screenshot large with Light | Dark switch, then the rest
             (with stepsFlow: all of them together as numbered "How it works" steps)
Download panel ─ only if copy.tryTitle is set
Overview ─ description │ facts (requires, version, license, price) + links
Features ─ plain two/three-column list
Privacy ─ summary + points
Install ─ steps + copyable command
Recent changes ─ from apps.ts `changes`
Download ─ buttons again
```

## Project structure

```
apps-site/
├── astro.config.mjs          # site URL + base path (env-driven), sitemap
├── public/
│   ├── favicon.svg
│   ├── og-default.jpg        # (add) default social preview image, 1200×630
│   ├── og/<slug>.png         # optional per-app social preview (ogImage), 1200×630
│   ├── icons/<slug>.png      # app icons
│   └── screenshots/<slug>/   # app screenshots
├── src/
│   ├── config/site.ts        # your name, bio, links ← edit first
│   ├── data/apps.ts          # all app content ← add apps here
│   ├── components/
│   │   ├── Header.astro  Footer.astro  ThemeToggle.astro
│   │   ├── AppCard.astro (app row)  AppIcon.astro
│   │   ├── FeatureList.astro
│   │   ├── Screenshot.astro  ShotSet.astro (Light/Dark switch)  ScreenshotGallery.astro
│   │   ├── DownloadButtons.astro
│   │   ├── Callout.astro  InstallNotice.astro  CopyCommand.astro
│   │   └── Icon.astro
│   ├── layouts/BaseLayout.astro   # <head>: title, description, canonical, OG/Twitter, JSON-LD
│   ├── lib/utils.ts  release.ts (latest release, read at build time)
│   ├── pages/                # index, apps/index, apps/[slug], about, 404, robots.txt
│   └── styles/global.css     # design tokens (light + dark), base styles
└── .github/workflows/deploy.yml
```

## Setup

Requires Node 22.23.4 or newer.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check + build to dist/
npm run preview   # serve dist/ locally
```

## Add a new app

1. Open `src/data/apps.ts`. At the bottom there is a `draft: true` template entry.
2. Copy it, fill in the fields, and **remove `draft: true`** (drafts aren't built).
   - `slug` becomes the URL: `/apps/<slug>/`.
   - `links.download.href`: for GitHub projects use `https://github.com/<user>/<repo>/releases/latest`, which always points at the newest release.
   - `install` and `privacy` are optional. Leave them out if they don't apply.
   - Only list privacy points the app actually guarantees.
3. Add the icon at `public/icons/<slug>.png` (square, ≥256 px). Without one, a coloured letter tile is shown.
4. Add screenshots (next section).
5. `npm run dev` and check `/apps/<slug>/`.

The first app in the array is the **Featured** app on the home page. Reorder the array to change it.

## Screenshots

Put files in `public/screenshots/<slug>/` and reference them in that app's `screenshots` array:

```ts
{
  src: '/screenshots/vistogallery/library-light.jpg',
  srcDark: '/screenshots/vistogallery/library-dark.jpg', // optional, shown in OS dark mode
  alt: 'Library grid with sidebar and filters',           // required: describe the image
  title: 'Library',                          // optional; titles switch on the large layout
  caption: 'Library grid',
  width: 1600, height: 1000,                              // optional, defaults to 1600×1000
}
```

- **Missing files render as labelled placeholders** that show the expected path, so the site works before you add images. Rebuild after adding them.
- Recommended: 16:10 window captures (macOS default), exported at **1600 px wide as JPEG (quality ~80) or WebP**, which is about 150–250 KB each. Set `width`/`height` if your aspect ratio differs.
- On macOS you can batch-convert PNG captures:
  ```sh
  for f in *.png; do sips -s format jpeg -s formatOptions 80 --resampleWidth 1600 "$f" --out "${f%.png}.jpg"; done
  ```
- Capture the window only (⌘⇧4, then Space, then click; hold ⌥ to drop the shadow, since the site adds its own frame).
- The first screenshot is the large one, unless the app sets `stepsFlow`.
- The social preview image is `ogImage` (1200×630) if the app sets it, otherwise the first screenshot.

App settings for the page layout, all optional:

- `stepsFlow: true`: show all screenshots together as numbered steps, in array order.
- `copy.tryTitle` and `copy.tryText`: heading and text of the download panel under the screenshots.

## Deploy

### GitHub Pages (recommended)

1. Push this folder to a GitHub repo, on branch `main`.
2. In the repo, go to **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. In **Settings → Secrets and variables → Actions → Variables**, add `DEPLOY_PAGES` with the value `true`.
4. Run the workflow (**Actions → Build and deploy → Run workflow**) or push.

Without that variable, `.github/workflows/deploy.yml` only builds and checks the site; nothing is published.

The site reads the latest GitHub release at build time. The workflow also runs once a day, so version, date and download update within about a day of an app release; run it by hand to update sooner. If the daily run cannot read a release from GitHub, it fails and the current site stays up. `changes` notes are still added by hand. GitHub turns off scheduled runs in a public repository after 60 days without activity; turn the workflow back on in the Actions tab.

The workflow reads the site URL and base path from your Pages settings, so all of these work without code changes:

| Repo name | URL |
|---|---|
| `Davin-X.github.io` | `https://davin-x.github.io/` |
| any other, e.g. `apps-site` | `https://davin-x.github.io/apps-site/` |
| any repo + custom domain | `https://apps.example.com/` (set it in Settings → Pages) |

To build for a project path locally: `SITE_URL=https://davin-x.github.io BASE_PATH=/apps-site npm run build`.

### Vercel / Netlify

Import the repo. Framework preset **Astro**, build command `npm run build`, output `dist`. Set the env var `SITE_URL` to your production URL (e.g. `https://yourapp.vercel.app`) so canonical/OG/sitemap URLs are correct. Leave `BASE_PATH` unset.

## Notes

- **Light/dark**: follows the OS by default; the header toggle cycles Auto → Light → Dark (saved in localStorage, applied before first paint). Screenshot blocks have their own Light/Dark switch. Colours are tokens at the top of `src/styles/global.css`.
- **Design**: deliberately plain: neutral colours, system fonts, no gradients or decorative effects. Let the screenshots and facts do the work.
- **Recent changes**: add short, plain-language notes to `changes` in `apps.ts` on each release.
- **Accessibility**: semantic landmarks, skip link, visible focus rings, one link per card, labelled lightbox dialog with keyboard nav and focus return, alt text from data, AA-contrast colours in both themes.
- **SEO**: per-page title/description, canonical, Open Graph/Twitter tags, `SoftwareApplication` JSON-LD on app pages, sitemap, robots.txt.

### Search checks

Run `npm run build` and then `python3 scripts/audit.py` to check the generated sitemap, metadata, schema, internal links, anchors and assets. The Pages workflow runs this check before publishing. Development and production builds generate image derivatives in `public/optimized/` from the originals.

For ownership verification, add the content values from the Google and Bing HTML verification tags as repository variables `PUBLIC_GOOGLE_SITE_VERIFICATION` and `PUBLIC_BING_SITE_VERIFICATION`. Use only the public tag values, never credentials. After deployment, verify ownership in each service and submit `https://davin-x.github.io/sitemap-index.xml`.
