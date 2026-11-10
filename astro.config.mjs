// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL / BASE_PATH are set automatically by the GitHub Pages workflow.
// Locally (or on Vercel/Netlify) the defaults below are used.
//  - User/org site  (davin-x.github.io)          -> BASE_PATH = '/'
//  - Project site   (davin-x.github.io/apps-site) -> BASE_PATH = '/apps-site'
//  - Custom domain  (apps.example.com)            -> SITE_URL = 'https://apps.example.com', BASE_PATH = '/'
const site = process.env.SITE_URL || 'https://davin-x.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
