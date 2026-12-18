/**
 * Global site settings — edit this file first.
 * See CHECKLIST.md before publishing.
 */
export const site = {
  /** Your developer / brand name. Shown in the header, footer and page titles. */
  name: 'Davin-X',

  /** One line under the home-page heading. */
  tagline: 'Free, open-source Mac apps',

  /** Short bio (1–2 sentences) used on the home page and About page. */
  bio: 'I’m an independent Mac developer. I like keeping my photos and projects in folders I choose, so I build apps that work with those folders directly.',

  /** Default meta description for pages that don't set their own. */
  description:
    'Browse photos, merge folders, switch windows, clear build files or open a terminal. All five Mac apps are free and open source.',

  github: 'https://github.com/Davin-X',

  /** Primary contact / support link. An email (mailto:) or a GitHub Issues/Discussions URL. */
  contact: {
    label: 'GitHub profile',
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
