/**
 * Build-time release facts from GitHub Releases, so version, date, download
 * file, size and CPU architecture never go stale.
 *
 * - Runs once per build (cached). No runtime requests from visitors' browsers.
 * - Uses GITHUB_TOKEN if set (the Pages workflow provides one) to avoid rate limits.
 * - If GitHub can't be reached, falls back to the values in src/data/apps.ts and
 *   the build still succeeds.
 */
export type Arch = 'Apple silicon' | 'Intel' | 'Universal';

export interface ReleaseInfo {
  version?: string;
  date?: string; // YYYY-MM-DD
  url?: string; // release page
  asset?: {
    name: string;
    url: string;
    size: number; // bytes
    kind: string; // 'DMG' | 'ZIP' | 'PKG' ...
    arch?: Arch;
  };
  source: 'github' | 'static';
}

const cache = new Map<string, Promise<ReleaseInfo | null>>();

function archFromName(name: string): Arch | undefined {
  const n = name.toLowerCase();
  if (/universal/.test(n)) return 'Universal';
  if (/(aarch64|arm64|apple[-_]?silicon)/.test(n)) return 'Apple silicon';
  if (/(x86_64|x64|intel|amd64)/.test(n)) return 'Intel';
  return undefined;
}

export function fetchLatestRelease(repo: string): Promise<ReleaseInfo | null> {
  if (!cache.has(repo)) {
    cache.set(
      repo,
      (async () => {
        try {
          const headers: Record<string, string> = { Accept: 'application/vnd.github+json', 'User-Agent': 'apps-site-build' };
          if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
          const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers, signal: AbortSignal.timeout(8000) });
          if (res.status === 404) return null; // no release yet: must not fail the daily build
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const r = (await res.json()) as {
            tag_name: string; published_at: string; html_url: string;
            assets: { name: string; browser_download_url: string; size: number }[];
          };
          // FaderNest ships an optional FaderNestAudio installer alongside the app.
          // If only the driver exists, let the page link to Releases instead.
          const apps = repo.toLowerCase() === 'davin-x/fadernest'
            ? r.assets.filter(a => /^fadernest(?:[-_.]|$)/i.test(a.name))
            : r.assets;
          const preferred = ['.dmg', '.pkg', '.zip'];
          const asset = preferred
            .map((ext) => apps.find((a) => a.name.toLowerCase().endsWith(ext)))
            .find(Boolean);
          return {
            version: r.tag_name.replace(/^v/, ''),
            date: r.published_at?.slice(0, 10),
            url: r.html_url,
            asset: asset && {
              name: asset.name,
              url: asset.browser_download_url,
              size: asset.size,
              kind: asset.name.split('.').pop()!.toUpperCase(),
              arch: archFromName(asset.name),
            },
            source: 'github' as const,
          };
        } catch (e) {
          // The daily rebuild must fail rather than publish the old fallback values over the live site.
          if (process.env.GITHUB_EVENT_NAME === 'schedule') throw e;
          console.warn(`[release] ${repo}: using static values from apps.ts (${(e as Error).message})`);
          return null;
        }
      })(),
    );
  }
  return cache.get(repo)!;
}

export function formatSize(bytes: number): string {
  return bytes >= 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.round(bytes / 1e3)} KB`;
}
