/**
 * ─────────────────────────────────────────────────────────────
 *  App catalogue: the ONLY file you need to edit to add an app.
 * ─────────────────────────────────────────────────────────────
 * Each entry automatically gets:
 *   • a card on the home page and on /apps/
 *   • a detail page at /apps/<slug>/
 *   • a sitemap entry
 *
 * Images are paths inside /public (e.g. '/screenshots/<slug>/main.jpg').
 * A screenshot whose file doesn't exist yet renders as a labelled
 * placeholder, so you can list the shots now and add the files later.
 */

import type { IconName } from '../lib/icons';
import { fetchLatestRelease, type ReleaseInfo } from '../lib/release';

export interface Feature {
  title: string;
  description: string;
  /** Optional icon name from src/components/Icon.astro. */
  icon?: IconName;
}

export interface Screenshot {
  /** Light-mode image (or the only image). Path inside /public. */
  src: string;
  /** Optional dark-mode variant, shown when the visitor's OS is in dark mode. */
  srcDark?: string;
  /** Still frame shown instead of an animated `src` when the visitor prefers reduced motion. */
  still?: string;
  /** Describe what the screenshot shows; used as alt text. */
  alt: string;
  /** Short heading above the caption in the large screenshot layout. */
  title?: string;
  caption?: string;
  /** Intrinsic size; defaults to 1600×1000 (the VistoGallery window capture size). */
  width?: number;
  height?: number;
}

export interface LinkItem {
  label: string;
  href: string;
}

export interface App {
  slug: string;
  /** GitHub "owner/repo". When set, version, date and download file come from its latest release at build time. */
  github?: string;
  name: string;
  tagline: string;
  /** 1–2 sentence summary for cards and meta descriptions. */
  summary: string;
  /** Longer intro paragraphs on the detail page. */
  description?: string[];
  /** App icon, path inside /public. Square PNG/SVG, ≥256px. */
  icon?: string;
  /** Decorative accent colour (card glow, icon tile). Not used for text. */
  accent?: string;
  category: string;
  platforms: string[];
  requirements: string[];
  /** e.g. 'Open source', 'Beta', 'Free', 'Paid'. */
  status: string;
  license?: string;
  version?: string;
  /** ISO date of the latest release, e.g. '2026-11-07'. */
  releaseDate?: string;
  links: {
    /** Primary download. Point at /releases/latest for GitHub projects. */
    download: LinkItem;
    releases?: string;
    source?: string;
    changelog?: string;
    issues?: string;
    website?: string;
    listings?: LinkItem[];
  };
  features: Feature[];
  screenshots: Screenshot[];
  /** Index of the screenshot shown in the home page slideshow. Defaults to 0. */
  heroShot?: number;
  /** Path inside /public to a 1200×630 social preview image. Defaults to the first screenshot. */
  ogImage?: string;
  /** Show all screenshots together at the top as numbered steps. */
  stepsFlow?: boolean;
  /** Where the photos shown in the screenshots are credited (needed for CC BY licences). */
  photoCredits?: string;
  install?: {
    title?: string;
    /** Short explanation shown at the top of the notice. */
    intro: string;
    steps?: string[];
    /** Terminal commands shown with a copy button. */
    commands?: { label?: string; command: string }[];
  };
  privacy?: {
    summary: string;
    points: string[];
  };
  /** Recent release notes, newest first. Keep them short and factual. */
  changes?: { version: string; date: string; items: string[] }[];
  /** Optional section copy on the detail page. Generic text is used when omitted. */
  copy?: {
    featuresTitle?: string;
    featuresIntro?: string;
    screenshotsIntro?: string;
    /** Download panel shown under the screenshots. */
    tryTitle?: string;
    tryText?: string;
  };
  /** Questions people actually ask. Rendered as an FAQ with FAQPage structured data. */
  faq?: { q: string; a: string }[];
  /** Filled in at build time by loadApps(). */
  release?: ReleaseInfo;
  /** Draft apps are not built or listed. */
  draft?: boolean;
}

const allApps: App[] = [
  {
    slug: 'vistogallery',
    ogImage: '/optimized/vistogallery.jpg',
    github: 'Davin-X/visto-gallery',
    name: 'VistoGallery',
    tagline: 'All your photos in one place. Without moving a single file.',
    summary:
      'Browse photos and videos, preview RAW files, edit images and find duplicates. Organize with Smart Albums and protect private photos with Touch ID. Everything stays on your Mac.',
    description: [
      'Choose a folder and VistoGallery builds a searchable catalog. Your originals stay in place.',
      'Edits leave the originals intact. VistoGallery compares file hashes to find duplicates, and you can back up and restore the catalog.',
    ],
    icon: '/icons/vistogallery.png',
    accent: '#7c5cff',
    category: 'Photography',
    platforms: ['macOS'],
    requirements: ['macOS 13 Ventura or later', 'Apple silicon Mac (M1 or later)'],
    status: 'Open source',
    license: 'MIT',
    version: '0.10.0',
    releaseDate: '2026-12-25',
    links: {
      download: {
        label: 'Download for macOS',
        href: 'https://github.com/Davin-X/visto-gallery/releases/latest',
      },
      releases: 'https://github.com/Davin-X/visto-gallery/releases',
      source: 'https://github.com/Davin-X/visto-gallery',
      changelog: 'https://github.com/Davin-X/visto-gallery/blob/main/CHANGELOG.md',
      issues: 'https://github.com/Davin-X/visto-gallery/issues',
      website: 'https://davin-x.github.io/visto-gallery/',
    },
    features: [
      {
        title: 'Grid, details & timeline views',
        icon: 'grid',
        description: 'Switch between a dense thumbnail grid, a metadata-rich list, and a chronological timeline.',
      },
      {
        title: 'Albums & smart albums',
        icon: 'albums',
        description: 'Group items by hand, or save a filter as a smart album that keeps itself up to date.',
      },
      {
        title: 'Tags, favorites & hidden',
        icon: 'tag',
        description: 'Tag freely, star favorites, and hide items. Lock Hidden with Touch ID or your Mac password.',
      },
      {
        title: 'Metadata filters',
        icon: 'filter',
        description: 'Filter by date, rating, color label, camera, lens, file type, location and orientation.',
      },
      {
        title: 'Non-destructive editing',
        icon: 'sliders',
        description: 'Adjust without touching the original. Save an edited copy as JPEG, or batch export to JPEG, PNG or WebP. Batch metadata edits are saved in .xmp files beside your originals.',
      },
      {
        title: 'Duplicate detection',
        icon: 'duplicate',
        description: 'Find exact duplicates by SHA-256 content hash, not by filename, and spot similar shots and camera bursts. You choose what to keep.',
      },
      {
        title: 'Viewer & compare',
        icon: 'monitor',
        description: 'Zoom to true 1:1 pixels and compare two shots side by side or with an A/B flip.',
      },
      {
        title: 'Camera import & Live Photos',
        icon: 'folder',
        description: 'Copy a camera card into dated folders, skipping duplicates, and hover a Live Photo to play it.',
      },
      {
        title: 'Map view',
        icon: 'monitor',
        description: 'See geotagged photos on a built-in offline map, with nearby photos grouped together.',
      },
      {
        title: 'Portable catalog backup',
        icon: 'archive',
        description: 'Back up the catalog to a portable file and restore it later.',
      },
      {
        title: 'Finder integration',
        icon: 'folder',
        description: 'Open any photo or video from Finder and it plays right away without joining the library. Reveal items in Finder, and use the macOS Trash so deletions can be put back.',
      },
    ],
    // File names are suggestions: add files with these names, or change the paths.
    // Missing files show as placeholders. srcDark is optional.
    screenshots: [
      {
        src: '/screenshots/vistogallery/library-light.jpg',
        srcDark: '/screenshots/vistogallery/library-dark.jpg',
        width: 1383,
        height: 868,
        alt: 'VistoGallery library filtered to favorites, showing a photo grid with names, dates and star ratings, and an inspector for the selected photo',
        caption: 'Browse your whole library and filter it by type',
      },
      {
        src: '/screenshots/vistogallery/map-light.jpg',
        srcDark: '/screenshots/vistogallery/map-dark.jpg',
        width: 1383,
        height: 868,
        title: 'Offline map',
        alt: 'Map screen showing a world map with photo thumbnails at the places they were taken, and a panel of the photos in view',
        caption: 'See where your photos were taken, on an offline map',
      },
      {
        src: '/screenshots/vistogallery/albums-light.jpg',
        srcDark: '/screenshots/vistogallery/albums-dark.jpg',
        width: 1383,
        height: 868,
        title: 'Albums',
        alt: 'Albums screen with a smart albums section above albums such as Alpine Weekend, Night Sky Highlights and Spring Garden',
        caption: 'Group photos into albums, or save a filter as a smart album',
      },
      {
        src: '/screenshots/vistogallery/album-view-light.jpg',
        srcDark: '/screenshots/vistogallery/album-view-dark.jpg',
        width: 1383,
        height: 868,
        title: 'Inside an album',
        alt: 'The Alpine Weekend album shown as a photo grid with type filters, and the inspector showing rating, tags and file details for the selected photo',
        caption: 'Open any album to see its photos',
      },
      {
        src: '/screenshots/vistogallery/edit-light.jpg',
        srcDark: '/screenshots/vistogallery/edit-dark.jpg',
        width: 1383,
        height: 868,
        title: 'Non-destructive editing',
        alt: 'Edit screen with a photo of the Matterhorn and exposure, contrast, highlights, shadows, warmth and saturation sliders; the original is marked safe',
        caption: 'Adjust light, color and crop without touching the original',
      },
      {
        src: '/screenshots/vistogallery/duplicates-light.jpg',
        srcDark: '/screenshots/vistogallery/duplicates-dark.jpg',
        width: 1383,
        height: 868,
        title: 'Duplicate clean-up',
        alt: 'Clean up screen listing groups of identical photos, with the file to keep and the extra copy marked and the space that can be freed',
        caption: 'Exact duplicates, found by content hash, with the file to keep marked',
      },
      {
        src: '/screenshots/vistogallery/viewer-light.jpg',
        srcDark: '/screenshots/vistogallery/viewer-dark.jpg',
        width: 1383,
        height: 868,
        title: 'Full-size viewer',
        alt: 'Viewer showing a photo of the Matterhorn with zoom and compare controls, file details alongside and a thumbnail strip',
        caption: 'Full-size viewing with keyboard shortcuts and your other photos below',
      },
      {
        src: '/screenshots/vistogallery/sources-light.jpg',
        srcDark: '/screenshots/vistogallery/sources-dark.jpg',
        width: 1383,
        height: 868,
        title: 'Your own folders',
        alt: 'Manage sources dialog listing a library folder with its item count and size; removing a source leaves its files on disk',
        caption: 'Add your folders. Files stay exactly where they are',
      },
    ],
    photoCredits: 'https://github.com/Davin-X/visto-gallery/blob/main/docs/screenshots/CREDITS.md',
    install: {
      title: 'Opening VistoGallery the first time',
      intro:
        'VistoGallery isn’t notarized by Apple yet, so the first time you open it macOS warns that it can’t verify the developer, or says the app is damaged. This is normal for apps distributed outside the App Store without Apple’s paid signing.',
      steps: [
        'Open the downloaded .dmg and drag VistoGallery to your Applications folder.',
        'Open VistoGallery. When macOS blocks it, go to System Settings → Privacy & Security, scroll down and click Open Anyway. (On macOS 13 and 14 you can instead Control-click the app and choose Open.)',
        'If macOS says the app is damaged, run this command in Terminal, then open the app again:',
      ],
      commands: [
        {
          label: 'Remove the download quarantine flag',
          command: 'xattr -dr com.apple.quarantine /Applications/VistoGallery.app',
        },
      ],
    },
    changes: [
      {
        version: '0.10.0',
        date: '2026-12-25',
        items: [
          'Open a photo or video from Finder and view everything in its folder without adding the folder to your library.',
          'Search what is in your photos: text and subjects, recognised on your Mac. Off by default.',
          'Smart albums take AND, OR and NOT rules.',
          'Saved versions of an edit, and side-by-side before and after.',
          'Clean up shows why a copy is kept, lets you review files before they move to the Trash, and lists what you recently trashed so you can restore it.',
          'A redesigned map, and clearer Albums and sidebar.',
        ],
      },
      {
        version: '0.9.0',
        date: '2026-12-12',
        items: [
          'Checking for updates is now on by default. A new release shows an Update badge; nothing downloads or installs by itself, and you can turn it off in Settings.',
          'The Mac storage cleanup for developer caches, build folders and old installers was removed. For that, use Project Purge.',
        ],
      },
      {
        version: '0.8.0',
        date: '2026-12-12',
        items: [
          'The Map has sharper offline coastlines, country and city labels, and place names beside the photo list.',
          'New Photo and Go menus in the menu bar, plus Copy path and Copy image in the right-click menu.',
          'A calmer sidebar, and the inspector now opens in the viewer too.',
          'Fixed: Select all now covers every matching item, not just the first 250 loaded.',
          'Fixed: the app no longer goes blank on launch on macOS 27.',
        ],
      },
      {
        version: '0.7.4',
        date: '2026-12-06',
        items: [
          'Batch export can leave GPS location out of exported photos, and can apply a saved edit preset to every photo.',
          'Videos that carry GPS now appear on the Map.',
          'Save light and color adjustments as presets and apply them to other photos.',
          'Fixed: batch export keeps photos upright and keeps capture date, camera and color profile.',
        ],
      },
      {
        version: '0.7.3',
        date: '2026-12-04',
        items: [
          'Fixed: rescanning a source that looks empty, such as after an unclean eject, no longer removes its tags, albums, ratings and saved edit originals.',
          'Fixed: while Hidden is locked, hidden items are no longer returned to library filters or lookups.',
        ],
      },
      {
        version: '0.7.2',
        date: '2026-12-02',
        items: [
          'Opening a photo or video from Finder that is not in your library now just plays it, like Preview, without adding it.',
          'Fixed: the macOS ._ files on exFAT, FAT and network drives no longer show up as duplicate blank tiles, and existing ones are removed.',
          'Scans skip the Apple Photos library, ~/Library, recycle bins and NAS thumbnail folders.',
        ],
      },
      {
        version: '0.7.1',
        date: '2026-11-30',
        items: [
          'Fixed: batch metadata editing no longer replaces .xmp files from other apps such as Lightroom. Those photos are left untouched and reported as failed.',
          'A RAW and JPEG that share one .xmp file keep each other’s title, keywords, date and location.',
          'Batch metadata lists every file it skipped, and an unreadable date no longer stops the whole batch.',
        ],
      },
      {
        version: '0.7.0',
        date: '2026-11-30',
        items: [
          'Map view: see geotagged photos on a built-in offline map.',
          'Finds similar photos and camera bursts, as well as exact duplicates.',
          'Compare shots side by side in the viewer, with synced zoom and pan.',
          'Edit capture date, title, keywords and location for many items at once, saved in .xmp files beside your originals.',
          'Live Photos play when you hover over them in the library.',
          'Import from a camera card into date-based folders, skipping duplicates.',
          'Jump to any month in the Timeline.',
          'Faster previews for many RAW formats.',
        ],
      },
      {
        version: '0.6.0',
        date: '2026-11-21',
        items: [
          'Any-file duplicate scan: pick any folder on the Mac (not just library sources) — sidecars, PDFs, project files, archives compared by content hash.',
          'Per-folder duplicate scope: scan one library folder instead of the whole catalog.',
          'Default apps in Settings: let Finder open photos or videos in VistoGallery directly.',
          'Open media from Finder: double-click or Open With → VistoGallery opens the file in viewer/player; non-library folders offer "Add folder".',
          'Cleanup screen for system/dev junk: scans Xcode, dev caches (npm, Cargo, Go, pip, Gradle, Homebrew), build folders, old installers. Items tagged Regenerates/Needs rebuild; everything to Trash; free-space preview.',
          'Slideshow overlay with ambient audio: hides top bar, fills window, plays audio from selected items.',
          'Back/Forward in top bar: remembers position including open album; ⌘[/⌘], mouse back/forward buttons.',
          'Tag filter chips: active tags shown as removable chips; multiple tags combine with AND.',
          'Smart Albums v2 filters: filter by size, extension, animation, location, orientation.',
          'Search fixes: loose files by folder; tag search case-insensitive.',
          'Cleanup tabs & remembered tab: Duplicates + Storage tabs; last-used tab remembered; compact summary shows ready/in use/held back counts.',
        ],
      },
      {
        version: '0.5.0',
        date: '2026-11-15',
        items: [
          'Hidden can be locked with Touch ID or your Mac password.',
          'Converts more videos for playback in the app, keeping every audio track and text subtitles.',
          'Sharper RAW photos in the viewer.',
          'Pinch or ⌘-scroll to zoom in the viewer, up to 800%.',
          'Timeline by month, with real item counts and a quick way to jump to a year or month.',
          'See how much space caches, the catalog and edit originals use, and clear the caches.',
        ],
      },
      {
        version: '0.4.0',
        date: '2026-11-14',
        items: [
          'Plays more videos in the app, including MKV and HEVC files that macOS can’t open on its own.',
          'New Animations filter for animated GIF, WebP, PNG and AVIF files.',
          'One right-click menu everywhere, and it acts on every selected item.',
          'Viewer filmstrip, drag to pan when zoomed, and keyboard shortcuts in the viewer and player.',
          'Undo after moving duplicate copies to the Trash.',
          'Create Smart Albums from the Albums screen, and reorder albums by dragging.',
          'Back and Forward that remember where you were (⌘[ and ⌘]).',
          'Point a moved or renamed source folder at its new location without losing albums, tags or edits.',
        ],
      },
      {
        version: '0.3.3',
        date: '2026-11-07',
        items: [
          'The Back button now lives in the sidebar, so it no longer overlaps screen headers.',
          'Fixed the video player overlapping the sidebar.',
        ],
      },
      {
        version: '0.3.2',
        date: '2026-11-07',
        items: [
          'Compare duplicates side by side, with synced zoom and a field-by-field metadata diff.',
          'Move to Trash uses the macOS Trash, so Put Back works.',
          'In-place edits keep a verified copy of the original, so Restore original always works.',
          'The sidebar collapses to an icon rail, with a library stats popup.',
        ],
      },
      {
        version: '0.3.0',
        date: '2026-11-04',
        items: [
          'Smart Albums: saved filters that stay up to date.',
          'Filter by capture date range.',
          'Back up and restore the catalog, with an automatic snapshot before each restore.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does it run on Intel Macs?',
        a: 'Not yet. Current builds are for Apple silicon Macs (M1 and later). If you need an Intel build, open an issue on GitHub.',
      },
      {
        q: 'Does VistoGallery change or move my files?',
        a: 'No. It reads your folders and keeps its catalog separately. Edits are drafts until you choose Save copy or Replace file, and Replace keeps a verified copy of the original so Restore original always works. Move to Trash uses the macOS Trash, so you can Put Back.',
      },
      {
        q: 'Where is my catalog stored?',
        a: 'In ~/Library/Application Support/com.vistogallery.desktop/ on your Mac. It holds albums, tags, ratings and edit drafts. Your photos and catalog are not uploaded.',
      },
      {
        q: 'Which formats does it support?',
        a: 'Photos: JPEG, PNG, HEIC/HEIF, AVIF, WebP, GIF, TIFF, BMP and JPEG XL. RAW: 38 camera formats including CR2, CR3, NEF, ARW, DNG, RAF, ORF and RW2. Video: MP4, MOV, M4V, MKV, AVI, WebM, WMV, MPEG and more. Videos macOS can’t play directly are converted for playback inside the app.',
      },
      {
        q: 'How do I uninstall it?',
        a: 'Quit VistoGallery and move it to the Trash. To also remove the catalog, delete ~/Library/Application Support/com.vistogallery.desktop/. Your photos and videos are not affected.',
      },
    ],
    copy: {
      tryTitle: 'Try it on your own photo folders',
      tryText: 'Choose a folder to browse without signing up or uploading your photos.',
      featuresTitle: 'Features',
      screenshotsIntro: 'Choose a light or dark theme and one of six accent colors.',
    },
    privacy: {
      summary: 'VistoGallery keeps your photos and catalog on your Mac.',
      points: [
        'No account and no cloud sync.',
        'The app contacts GitHub only to check for updates: when you ask, or at launch if you turn that on (off by default).',
        'If you click a photo’s location, its coordinates open in Apple Maps.',
        'No analytics, telemetry or tracking.',
        'Your photos and videos stay in your own folders. The catalog is stored locally.',
        'Open source (MIT): you can read exactly what it does.',
      ],
    },
  },

  {
    slug: 'project-purge',
    ogImage: '/optimized/project-purge.jpg',
    github: 'Davin-X/project-purge',
    name: 'Project Purge',
    tagline: 'Your projects moved on. Their build files didn’t.',
    summary:
      'Find forgotten node_modules folders, Xcode data, build artifacts and package caches. See how much space you can reclaim before moving anything to the Trash.',
    description: [
      'Choose your developer folders to scan. Project Purge groups the results by project and shows an estimated size and a reason for each result.',
      'The scan leaves your files untouched. When you clean up, Project Purge checks each selected item again before moving it to the Trash.',
    ],
    icon: '/icons/project-purge.png',
    accent: '#11a08a',
    category: 'Developer tools',
    platforms: ['macOS'],
    requirements: ['macOS 13 Ventura or later', 'Apple silicon or Intel Mac'],
    status: 'Open source',
    license: 'MIT',
    version: '0.5.0',
    releaseDate: '2026-12-25',
    links: {
      download: {
        label: 'Download for macOS',
        href: 'https://github.com/Davin-X/project-purge/releases/latest',
      },
      releases: 'https://github.com/Davin-X/project-purge/releases',
      source: 'https://github.com/Davin-X/project-purge',
      issues: 'https://github.com/Davin-X/project-purge/issues',
      website: 'https://davin-x.github.io/project-purge/',
      listings: [
        { label: 'Listed on Awesome Mac', href: 'https://github.com/jaywcjlove/awesome-mac#developer-utilities' },
        { label: 'Listed on Are We Clean Yet?', href: 'https://arewecleanyet.org/apps/project-purge/' },
      ],
    },
    faq: [
      { q: 'Will a scan delete my node_modules folders?', a: 'No. A scan only lists candidates. Select the folders you want to remove and confirm the selection to move them to the Trash.' },
      { q: 'Why did Project Purge skip a build folder?', a: 'Project Purge skips folders containing Git-tracked files or a nested repository. It checks the selection again before moving anything.' },
      { q: 'Can I remove my saved agent conversations?', a: 'No. The sessions view reports disk usage and last use. It does not delete conversations.' },
    ],
    features: [
      { title: 'Build folders', icon: 'folder', description: 'node_modules, Pods, target, build, dist, .next, .venv and more, grouped by repository.' },
      { title: 'Caches', icon: 'archive', description: 'Package manager caches, Xcode DerivedData, AI tool caches and retired editor extensions.' },
      { title: 'Overview', icon: 'monitor', description: 'See disk usage, what can be cleaned by category and the biggest folders to review.' },
      { title: 'Agent sessions', icon: 'albums', description: 'Saved Claude and Codex conversations by project, with size and last use. View only.' },
      { title: 'Trash only', icon: 'check', description: 'Nothing is permanently deleted, and only the items you select and confirm are moved.' },
      { title: 'Protects your work', icon: 'shield', description: 'Folders with git-tracked files, or a repository inside, stay where they are.' },
      { title: 'Filter by age', icon: 'filter', description: 'Find build folders in projects you have not touched for months.' },
      { title: 'Command line too', icon: 'terminal', description: 'The same scan and cleanup from Terminal, with JSON output. Built from source.' },
    ],
    screenshots: [
      {
        src: '/screenshots/project-purge/main-light.jpg',
        srcDark: '/screenshots/project-purge/main-dark.jpg',
        alt: 'Project Purge Overview showing 35.8 GB that can be cleaned, free disk space, categories such as build folders and package caches, and the biggest review-only folders',
        caption: 'Overview of where your disk space went (demo data)',
        width: 1600,
        height: 1445,
      },
    ],
    install: {
      title: 'Opening Project Purge the first time',
      intro: 'Project Purge is not notarized by Apple, so macOS blocks it the first time you open it.',
      steps: [
        'Open the downloaded .dmg and drag Project Purge to your Applications folder.',
        'Run the command below in Terminal once, then open the app.',
      ],
      commands: [
        { label: 'Or, to install with Homebrew instead (run the command below after it, and after each upgrade)', command: 'brew install --cask davin-x/tap/project-purge' },
        { label: 'Remove the download quarantine flag', command: 'xattr -dr com.apple.quarantine "/Applications/Project Purge.app"' },
      ],
    },
    privacy: {
      summary: 'Your files stay on your Mac.',
      points: [
        'The only network request is the update check on GitHub: once a day, which you can turn off in Settings → Updates, and when you choose Check for Updates.',
        'No account and no telemetry.',
        'Open source (MIT): you can read exactly what it does.',
      ],
    },
  },

  {
    slug: 'mergefolders',
    heroShot: 2,
    github: 'Davin-X/mergefolders',
    name: 'Merge Folders',
    tagline: 'Merge folders without the fear of overwriting files.',
    summary:
      'Combine folders directly from Finder or Terminal. Preview changes, automatically rename conflicting files and undo a merge when needed.',
    description: [
      'Select the folders in Finder, right-click and choose Merge Folders. Pick a destination. Subfolders with matching names merge too. If both contain “beach.jpg”, the second file becomes “beach (2).jpg”.',
      'Merge Folders moves files and removes empty source folders. Keep a backup of anything irreplaceable.',
    ],
    icon: '/icons/mergefolders.png',
    accent: '#3b82d6',
    category: 'Utilities',
    platforms: ['macOS'],
    requirements: ['macOS 13 Ventura or later', 'Apple silicon or Intel Mac'],
    status: 'Open source',
    license: 'MIT',
    // Used only if GitHub can't be reached during a build.
    version: '0.3.5',
    releaseDate: '2026-12-12',
    links: {
      download: {
        label: 'Download for macOS',
        href: 'https://github.com/Davin-X/mergefolders/releases/latest',
      },
      releases: 'https://github.com/Davin-X/mergefolders/releases',
      source: 'https://github.com/Davin-X/mergefolders',
      issues: 'https://github.com/Davin-X/mergefolders/issues',
      website: 'https://davin-x.github.io/mergefolders/',
      listings: [
        { label: 'Listed on Awesome Mac', href: 'https://github.com/jaywcjlove/awesome-mac#finder-tools' },
      ],
    },
    features: [
      {
        title: 'Finder menu',
        icon: 'folder',
        description: 'Select folders, right-click and choose Merge Folders.',
      },
      {
        title: 'Preview first',
        icon: 'check',
        description: 'See where each file will go before anything moves.',
      },
      {
        title: 'No overwriting',
        icon: 'duplicate',
        description: 'A file with a taken name gets the first free number, starting at (2).',
      },
      {
        title: 'Undo',
        icon: 'archive',
        description:
          'Move the files of a merge back. A file that was deleted, or whose old place is taken, is reported and left alone. Undo logs older than 90 days are deleted.',
      },
      {
        title: 'Stop partway',
        icon: 'shield',
        description: 'If you cancel a merge, finished moves stay in place and can still be undone.',
      },
      {
        title: 'Terminal command',
        icon: 'terminal',
        description: 'Run merges from the command line, with a dry run option.',
      },
    ],
    ogImage: '/og/mergefolders.png',
    stepsFlow: true,
    copy: {
      tryTitle: 'Try it on your own folders',
      tryText: 'Check the preview to see where each file will go.',
    },
    screenshots: [
      {
        src: '/screenshots/mergefolders/finder-menu-guide-light.png',
        srcDark: '/screenshots/mergefolders/finder-menu-guide.png',
        alt: 'Finder right-click menu with Merge Folders highlighted',
        caption: 'Right-click your folders and choose Merge Folders',
        width: 574,
        height: 399,
      },
      {
        src: '/screenshots/mergefolders/merge-choose.png',
        srcDark: '/screenshots/mergefolders/merge-choose-dark.png',
        alt: 'Merge Folders window listing the two selected folders, with a button to choose a destination',
        caption: 'Check the folders and choose where they go',
        width: 1000,
        height: 924,
      },
      {
        src: '/screenshots/mergefolders/merge-preview.png',
        srcDark: '/screenshots/mergefolders/merge-preview-dark.png',
        alt: 'Merge Folders window previewing which items will move and how many will be renamed',
        caption: 'Preview the moves before anything changes',
        width: 1000,
        height: 924,
      },
      {
        src: '/screenshots/mergefolders/merge-result.png',
        srcDark: '/screenshots/mergefolders/merge-result-dark.png',
        alt: 'Finished merge showing how many items were moved and renamed, with Open Folder, Undo Merge and Done buttons',
        caption: 'See what moved, and undo it if you need to',
        width: 1000,
        height: 924,
      },
    ],
    install: {
      title: 'Opening Merge Folders the first time',
      intro:
        'Merge Folders isn’t notarized by Apple yet, so macOS may say it can’t be verified the first time you open it.',
      steps: [
        'Open the downloaded .dmg and drag MergeFolders to your Applications folder.',
        'Open it once. If macOS blocks it, go to System Settings → Privacy & Security and click Open Anyway.',
        'In System Settings, search for Extensions, open Finder Extensions and switch on Merge Folders.',
      ],
      commands: [
        {
          label: 'Only want the Terminal command? Install it with Homebrew',
          command: 'brew install Davin-X/tap/mergefolders',
        },
      ],
    },
    changes: [
      {
        version: '0.3.5',
        date: '2026-12-12',
        items: ['The app now downloads as a DMG: open it and drag Merge Folders to Applications.'],
      },
      {
        version: '0.3.4',
        date: '2026-12-03',
        items: ['Successful moves no longer show a misleading ownership warning from macOS.'],
      },
      {
        version: '0.3.3',
        date: '2026-12-02',
        items: [
          'Fixes to Undo: it keeps its log when the destination is unavailable, restores removed folders and can resume after an interruption.',
          'A merge no longer starts if the undo log can’t be written.',
          'Pressing Esc after a merge no longer triggers Undo.',
          'Options typed after the items, such as --dry-run, are refused instead of running a real merge.',
        ],
      },
      {
        version: '0.3.2',
        date: '2026-12-01',
        items: ['Apps, photo libraries and other macOS packages now move whole instead of having their contents merged.'],
      },
      {
        version: '0.3.1',
        date: '2026-11-27',
        items: ['The new-version notice also appears in merge windows, at most once a week.'],
      },
    ],
    faq: [
      {
        q: 'Does it overwrite files?',
        a: 'No. A file whose name is taken is renamed with a number before the extension, such as beach (2).jpg.',
      },
      {
        q: 'Does it work with iCloud or Dropbox folders?',
        a: 'Download cloud-only files to your Mac before merging them.',
      },
    ],
    privacy: {
      summary: 'Merging happens on your Mac. The app contacts GitHub to check for new versions.',
      points: [
        'The app asks GitHub for the latest version each time you open it from Applications, and at most once a week from a merge window.',
        'The Terminal command makes no network requests.',
        'Undo logs, which include file paths, are kept in ~/Library/Logs/MergeFolders/ on your Mac.',
        'Open source (MIT): you can read exactly what it does.',
      ],
    },
  },

  {
    slug: 'dockmission',
    heroShot: 2,
    github: 'Davin-X/dockmission',
    name: 'Dockmission',
    tagline: 'Stop hunting for the right window.',
    summary:
      'Switch between windows using predictable keyboard shortcuts, trackpad gestures and Dock previews. Every window keeps its place.',
    description: [
      'Swipe up with three or four fingers, or press ⌃⌥G, to see every app and window at once. Point at an app in the Dock and its windows pop up above or beside the icon.',
      'Apps keep their place in the grid, and each window keeps its number. Once you learn that B followed by 2 opens a particular window, you can use that shortcut again.',
    ],
    icon: '/icons/dockmission.png',
    accent: '#d9772b',
    category: 'Utilities',
    platforms: ['macOS'],
    requirements: ['macOS 14 Sonoma or later', 'Apple silicon or Intel Mac'],
    status: 'Open source',
    license: 'MIT',
    // Used only if GitHub can't be reached during a build.
    version: '0.3.0',
    releaseDate: '2026-12-25',
    links: {
      download: {
        label: 'Download for macOS',
        href: 'https://github.com/Davin-X/dockmission/releases/latest',
      },
      releases: 'https://github.com/Davin-X/dockmission/releases',
      source: 'https://github.com/Davin-X/dockmission',
      issues: 'https://github.com/Davin-X/dockmission/issues',
      website: 'https://davin-x.github.io/dockmission/',
    },
    features: [
      { title: 'Full grid', icon: 'grid', description: 'Every running app with windows, alphabetical the first time, then in the same order. When an app quits, the ones after it move up.' },
      { title: 'Window cards', icon: 'albums', description: 'Hover or click an app to fan out its windows, with a picture of each one.' },
      { title: 'Dock cards', icon: 'monitor', description: 'Point at an app in the Dock to see its windows, and rest on a card for a larger preview.' },
      { title: 'Keyboard first', icon: 'terminal', description: 'Letters pick an app, numbers pick a window, / searches and Space previews.' },
      { title: 'Stable seats', icon: 'tag', description: 'A window you close in its app leaves its seat empty, and the app’s next window takes the first empty seat.' },
      { title: 'Swipe or shortcut', icon: 'sliders', description: 'Open the grid with a 3 or 4 finger swipe up or a changeable shortcut. Swipe down to close.' },
      { title: 'Second menu bar', icon: 'monitor', description: 'On a Mac with a notch, rest the pointer on it to reach menu bar items that do not fit. Off by default.' },
    ],
    screenshots: [
      {
        src: '/screenshots/dockmission/demo.gif',
        still: '/screenshots/dockmission/grid.jpg',
        alt: 'The Dockmission grid: an app fans out its windows, resting on a card shows a preview, and search finds a window by its title',
        caption: 'Every app and window at once',
        width: 960,
        height: 624,
      },
      {
        src: '/screenshots/dockmission/dock.gif',
        still: '/screenshots/dockmission/dock-preview.jpg',
        title: 'Dock cards',
        alt: 'Pointing along the Dock shows window cards, and resting on a card opens a medium preview, then a large one',
        caption: 'Point at an app in the Dock to see its windows above the icon',
        width: 900,
        height: 856,
      },
      {
        src: '/screenshots/dockmission/preview.jpg',
        title: 'Previews',
        alt: 'Five window cards fanned out from the Preview app, with a preview of the chosen one',
        caption: 'Rest on a card to read the window before you switch to it',
        width: 1600,
        height: 1062,
      },
      {
        src: '/screenshots/dockmission/search.jpg',
        title: 'Search',
        alt: 'Searching the Dockmission grid: the matching TextEdit window is highlighted and other apps are dimmed',
        caption: 'Press / and find a window by its title',
        width: 960,
        height: 624,
      },
    ],
    ogImage: '/og/dockmission.jpg',
    install: {
      title: 'Opening Dockmission the first time',
      intro:
        'Dockmission isn’t notarized by Apple (its malware check), so macOS blocks it the first time. Allowing it skips that check, so only do it for a copy from someone you trust.',
      steps: [
        'Open the downloaded .dmg, drag Dockmission.app onto Applications, then eject the disk image.',
        'Open Dockmission. When macOS blocks it, click Done, not Move to Bin.',
        'On macOS 15 or later, go to System Settings → Privacy & Security, click Open Anyway next to the message about Dockmission and confirm. On macOS 14, Control-click the app in Applications, choose Open, then Open again.',
        'Allow Accessibility (required) and, for window pictures, Screen Recording (optional). Quit and reopen the app after granting Screen Recording.',
      ],
      commands: [
        { label: 'No Open Anyway button? Remove the download mark instead', command: 'xattr -dr com.apple.quarantine /Applications/Dockmission.app' },
      ],
    },
    faq: [
      {
        q: 'Why doesn’t an app’s window show up?',
        a: 'macOS only lists windows on the current desktop, so Dockmission remembers the ones it has seen. An app with no window seen yet says “not seen yet”, and clicking it opens the app.',
      },
      {
        q: 'Can a macOS update break the swipe?',
        a: 'Yes. The swipe uses a private Apple framework. The ⌃⌥G shortcut does not depend on it.',
      },
    ],
    privacy: {
      summary: 'Dockmission only connects to GitHub to check for updates.',
      points: [
        'It asks api.github.com for the latest release at launch and about once a day. You can turn this off in Settings. Nothing is downloaded or installed for you.',
        'Window pictures stay in memory and are never saved.',
        'The log in ~/Library/Logs records app names and result codes, never window titles.',
        'Open source (MIT): you can read exactly what it does.',
      ],
    },
  },

  {
    slug: 'nymbra',
    ogImage: '/optimized/nymbra.jpg',
    github: 'Davin-X/nymbra',
    name: 'Nymbra',
    tagline: 'Split panes and command notifications in a native Mac terminal.',
    summary:
      'A native macOS terminal with tabs, split panes and searchable output. Turn on shell integration to get notified when long-running commands finish.',
    description: [
      'Each tab shows its folder or running program and whether the shell is busy. Turn on shell integration to get alerts when long commands finish in background tabs.',
      'This early release uses Apple’s frameworks. Windows, tabs and splits come back after you quit, each with a new shell. It doesn’t yet support Metal rendering.',
    ],
    icon: '/icons/nymbra.png',
    accent: '#97775f',
    category: 'Developer tools',
    platforms: ['macOS'],
    requirements: ['macOS 11 Big Sur or later', 'Apple silicon Mac (M1 or later)'],
    status: 'Beta',
    license: 'MIT',
    version: '0.4.0',
    releaseDate: '2026-12-25',
    links: {
      download: {
        label: 'Download for macOS',
        href: 'https://github.com/Davin-X/nymbra/releases/latest',
      },
      releases: 'https://github.com/Davin-X/nymbra/releases',
      source: 'https://github.com/Davin-X/nymbra',
      changelog: 'https://github.com/Davin-X/nymbra/blob/main/CHANGELOG.md',
      issues: 'https://github.com/Davin-X/nymbra/issues',
      website: 'https://davin-x.github.io/nymbra/',
    },
    faq: [
      { q: 'Why am I not getting finished-command notifications?', a: 'Enable Shell integration in Settings → Behavior and open a new zsh tab. Notifications apply to long commands that finish in a background tab.' },
      { q: 'Does Nymbra change my shell configuration?', a: 'No. Shell integration loads your existing startup files without modifying them. You can turn it off in Settings.' },
      { q: 'Does Nymbra support Intel Macs?', a: 'The current build requires Apple silicon and macOS 11 or later.' },
    ],
    features: [
      { title: 'Tabs and splits', icon: 'grid', description: 'Split right or down, move between panes from the keyboard, and drag tabs to reorder them.' },
      { title: 'Search the scrollback', icon: 'filter', description: 'Find text with match case, whole word and regular expressions.' },
      { title: 'Finished-command alerts', icon: 'info', description: 'With shell integration on (zsh, off by default), hear when a long command finishes in a background tab.' },
      { title: 'Eight palettes', icon: 'sun', description: 'Dark and light palettes whose colors are tested for WCAG AA contrast.' },
      { title: 'Prompt styles', icon: 'terminal', description: 'Pick a prompt from the gallery and zsh tabs use it. Your dotfiles are not edited.' },
      { title: 'Command history', icon: 'terminal', description: 'With shell integration on, search the commands you ran, with exit status, duration and folder.' },
      { title: 'Command palette', icon: 'code', description: 'Reach everything in the menus from the keyboard.' },
    ],
    screenshots: [
      {
        src: '/screenshots/nymbra/terminal-light.jpg',
        srcDark: '/screenshots/nymbra/terminal-dark.jpg',
        alt: 'Nymbra window with two tabs and two panes: git log and ls on the left, vim on a Rust file on the right',
        caption: 'Tabs and split panes, each with its own shell',
        width: 1600,
        height: 950,
      },
      {
        src: '/screenshots/nymbra/find-light.jpg',
        srcDark: '/screenshots/nymbra/find-dark.jpg',
        alt: 'Find bar showing match 1 of 4 with every match highlighted',
        caption: 'Search everything you have scrolled past',
        width: 1600,
        height: 950,
      },
      {
        src: '/screenshots/nymbra/settings.jpg',
        alt: 'Nymbra Settings, Appearance page: a live terminal preview, the font family and size, and the start of the prompt style gallery',
        caption: 'See your font and prompt in a live preview',
        width: 700,
        height: 680,
      },
    ],
    install: {
      title: 'Opening Nymbra the first time',
      intro: 'Nymbra is not notarized by Apple yet, so macOS blocks it the first time you open it.',
      steps: [
        'Open the downloaded .dmg and drag Nymbra to your Applications folder.',
        'Open Nymbra. When macOS blocks it, go to System Settings → Privacy & Security and click Open Anyway. (On macOS 14 and earlier, right-click the app and choose Open.)',
        'Or run this command in Terminal, then open the app again:',
      ],
      commands: [
        { label: 'Remove the download quarantine flag', command: 'xattr -dr com.apple.quarantine /Applications/Nymbra.app' },
      ],
    },
    changes: [
      {
        version: '0.4.0',
        date: '2026-12-25',
        items: [
          'Quitting and reopening brings back your windows, tabs, splits and folders, each with a new shell. Running commands and scrollback are not restored.',
          '⌘-click opens a web address in the output.',
          'Dropping files or folders on a terminal types their paths.',
          'Pasting text with a line break shows it and asks first in most cases.',
        ],
      },
      {
        version: '0.3.0',
        date: '2026-12-12',
        items: [
          'Command History (⌘⇧H) searches the commands you ran and types the chosen line at the prompt without running it. It needs shell integration.',
          'Nymbra now checks GitHub once a day for a new release. Nothing downloads or installs by itself, and you can turn it off in Settings → Behavior.',
          'Settings uses standard macOS controls and follows light and dark mode.',
          'Fixed: a flood of output no longer uses gigabytes of memory or freezes the window.',
          'Fixed: quitting asks before ending running commands.',
        ],
      },
      {
        version: '0.2.1',
        date: '2026-12-02',
        items: [
          'Added Check for Updates… in the Nymbra menu. It asks GitHub only when you choose it.',
          'Fixed hard-to-read text in Settings.',
        ],
      },
      {
        version: '0.2.0',
        date: '2026-12-01',
        items: [
          'Changing the prompt style now reaches open zsh tabs.',
          'Fixed a crash when resizing with a full-screen program such as vim open, and lost output when making a window smaller.',
          'Fixed mouse reporting, pasted text ending safe paste early, and freezes on large pastes.',
          'Shell integration no longer moves your zsh history file.',
        ],
      },
    ],
    privacy: {
      summary: 'Nymbra doesn’t require an account or collect analytics.',
      points: [
        'Nymbra only contacts GitHub to check for updates. You can turn off the daily check and use “Check for Updates…” whenever you like.',
        'With shell integration on, your last 1,000 commands are saved as plain text on your Mac. A command that starts with a space is not saved.',
        'Open source (MIT): you can read exactly what it does.',
      ],
    },
  },

  {
    slug: 'fadernest',
    ogImage: '/optimized/fadernest.jpg',
    github: 'Davin-X/FaderNest',
    name: 'FaderNest',
    tagline: 'Brightness and HDMI volume in your menu bar.',
    summary: 'Dim your displays together, switch speakers and use F10–F12 to control HDMI volume with the optional audio driver.',
    description: [
      'Keep your laptop and monitor at different brightness levels, or link them for a quick adjustment. Open the same controls from the Dock or the menu bar.',
      'For displays with locked volume keys, FaderNest can adjust sound on your Mac before it reaches the monitor. Standard audio and brightness controls work without the driver. Intel external-monitor DDC/CI controls are unavailable in this preview.',
    ],
    icon: '/icons/fadernest.png',
    accent: '#14b8a6',
    category: 'Utilities',
    platforms: ['macOS'],
    requirements: ['macOS 14 Sonoma or later', 'Apple silicon or Intel Mac'],
    status: 'Preview',
    license: 'MIT',
    version: '0.2.0',
    releaseDate: '2026-12-25',
    links: {
      download: {
        label: 'Download for macOS',
        href: 'https://github.com/Davin-X/FaderNest/releases/latest',
      },
      releases: 'https://github.com/Davin-X/FaderNest/releases',
      source: 'https://github.com/Davin-X/FaderNest',
      issues: 'https://github.com/Davin-X/FaderNest/issues',
      website: 'https://davin-x.github.io/FaderNest/',
    },
    features: [
      { title: 'Remembers each display', icon: 'check', description: 'Brightness and monitor volume return when a monitor reconnects.' },
      { title: 'Open at login', icon: 'info', description: 'Turn it on in Settings.' },
      { title: 'Dim each display', icon: 'sun', description: 'Adjust the backlight on supported displays. If a monitor can’t respond, software dimming takes it down to 10%.' },
      { title: 'Link brightness', icon: 'sliders', description: 'Move sliders together or mirror the Mac brightness keys to external screens.' },
      { title: 'Switch audio outputs', icon: 'monitor', description: 'Click the output name to choose speakers, headphones or a display without opening System Settings.' },
      { title: 'Use the volume keys', icon: 'check', description: 'Mute or adjust a fixed-volume HDMI or DisplayPort monitor with F10–F12 and the optional driver.' },
      { title: 'Set monitor volume', icon: 'sliders', description: 'Control the monitor’s built-in speakers with a separate slider when the display supports it.' },
      { title: 'Reconnect automatically', icon: 'shield', description: 'Resume software volume when the same display returns. FaderNest leaves Bluetooth headphones alone.' },
    ],
    screenshots: [
      {
        src: '/screenshots/fadernest/main-light.png',
        srcDark: '/screenshots/fadernest/main-dark.png',
        alt: 'FaderNest with L27i-4A software volume at 25%, Mac brightness at 56% and external display brightness at 100%.',
        caption: 'App preview',
        width: 390,
        height: 427,
      },
    ],
    install: {
      title: 'Opening FaderNest the first time',
      intro: 'FaderNest is not notarized by Apple, so macOS blocks it the first time you open it.',
      steps: [
        'Unzip the download and drag FaderNest.app to your Applications folder.',
        'Open it once, then go to System Settings → Privacy & Security and click Open Anyway.',
        'For software volume over HDMI, also install FaderNestAudio-v1.0.pkg from the release page.',
      ],
      commands: [
        { label: 'If macOS says the app is damaged', command: 'xattr -dr com.apple.quarantine "/Applications/FaderNest.app"' },
      ],
    },
    faq: [
      {
        q: 'Do I need the audio driver?',
        a: 'Only for software volume on fixed-volume HDMI or DisplayPort outputs. Skip it for brightness, ordinary audio and supported monitor speaker controls.',
      },
      {
        q: 'Why is FaderNest HDMI silent?',
        a: 'Keep FaderNest open and allow Microphone access. Choose the physical monitor in Sound settings, click Enable HDMI volume and set your player to use the system default.',
      },
      {
        q: 'What happens when I unplug my monitor?',
        a: 'FaderNest keeps an output selected by macOS or tries built-in audio. To choose the output yourself when you plug the display back in, turn off Automatically reconnect HDMI audio in Settings.',
      },
      {
        q: 'Why is my monitor stuck on software dimming?',
        a: 'Some cables, docks, and adapters (for example, some HDMI paths to displays such as the Lenovo L27i-4A) only pass EDID (display info) and block DDC/CI writes. Check the monitor OSD for a DDC/CI toggle, or try a direct USB-C to DisplayPort cable, then click Retry DDC inside the display details.',
      },
      {
        q: 'What if I accidentally launch two copies of FaderNest?',
        a: 'FaderNest uses a single-instance lock to prevent competing copies from racing over audio routing or display gamma tables. The second copy activates the running instance and asks you to quit it before launching another.',
      },
      {
        q: 'How do I uninstall the driver?',
        a: 'Pause playback, switch outputs and quit FaderNest. In Finder, open /Library/Audio/Plug-Ins/HAL/, move only FaderNestAudio.driver to Trash and restart your Mac.',
      },
    ],
    privacy: {
      summary: 'FaderNest runs locally on your Mac with zero telemetry.',
      points: [
        'No account and no analytics.',
        'It checks GitHub for a new release at most once a day, which you can turn off in Settings, and when you click Check for Updates. Nothing installs on its own.',
        'Microphone access lets FaderNest forward the virtual audio input in real time. It saves no recordings. Other apps with input access can capture this mix.',
        'Accessibility access is optional and enables brightness key mirroring.',
      ],
    },
  },

  // ── Template for your next app ──────────────────────────────
  // Copy this block, fill it in, and remove `draft: true` to publish.
  {
    draft: true,
    slug: 'next-app',
    name: 'Next App',
    tagline: 'One-line tagline.',
    summary: 'One or two sentences about what it does and who it is for.',
    icon: '/icons/next-app.png',
    category: 'Utilities',
    platforms: ['macOS'],
    requirements: ['macOS 13 or later'],
    status: 'Beta',
    license: 'MIT',
    version: '0.1.0',
    links: {
      download: { label: 'Download for macOS', href: 'https://github.com/you/next-app/releases/latest' },
      source: 'https://github.com/you/next-app',
    },
    features: [{ title: 'Feature', description: 'What it does.' }],
    screenshots: [{ src: '/screenshots/next-app/main.jpg', alt: 'Main window' }],
    privacy: { summary: 'Runs locally.', points: ['No tracking.'] },
  },
];

export const apps: App[] = allApps.filter((a) => !a.draft);

export function getApp(slug: string): App | undefined {
  return apps.find((a) => a.slug === slug);
}

/** Apps with release facts merged in from GitHub (build time). Use this in pages. */
export async function loadApps(): Promise<App[]> {
  return Promise.all(
    apps.map(async (app) => {
      const gh = app.github ? await fetchLatestRelease(app.github) : null;
      const release: ReleaseInfo = gh ?? { version: app.version, date: app.releaseDate, source: 'static' };
      return {
        ...app,
        version: release.version ?? app.version,
        releaseDate: release.date ?? app.releaseDate,
        release,
        links: {
          ...app.links,
          download: release.asset
            ? { label: `Download for macOS`, href: release.asset.url }
            : app.links.download,
          releases: app.links.releases,
        },
      };
    }),
  );
}
