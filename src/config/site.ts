/**
 * Global site settings — edit this file first.
 * Everything marked TODO should be replaced before publishing (see CHECKLIST.md).
 */
export const site = {
  /** Your developer / brand name. Shown in the header, footer and page titles. */
  name: 'Davin-X',

  /** One line under the home-page heading. */
  tagline: 'Mac apps that keep your files on your Mac.',

  /** Short bio (1–2 sentences) used on the home page and About page. */
  bio: 'I’m an independent Mac developer. I build small, fast apps that work with the folders you already have—no account, no cloud, no tracking. Everything here is open source.',

  /** Default meta description for pages that don't set their own. */
  description:
    'Free, open-source Mac apps by Davin-X. Local-first tools that work with the files on your Mac—no accounts, no cloud, no tracking.',

  github: 'https://github.com/Davin-X',

  /** Primary contact / support link. An email (mailto:) or a GitHub Issues/Discussions URL. */
  contact: {
    label: 'Get in touch on GitHub',
    href: 'https://github.com/Davin-X',
  },

  /**
   * Default Open Graph image (path inside /public). 1200×630 JPG/PNG works best.
   * If the file doesn't exist the og:image tag is simply omitted.
   */
  ogImage: '/og-default.jpg',

  lang: 'en',
  locale: 'en_US',
} as const;
