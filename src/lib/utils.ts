import fs from 'node:fs';
import path from 'node:path';

/** Prefix an internal path with the configured base (needed for GitHub project pages). */
export function url(p = '/'): string {
  if (/^(https?:|mailto:|#)/.test(p)) return p;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${p.replace(/^\//, '')}`;
}

/** True if a file exists in /public. Runs at build time only. */
export function publicFileExists(p?: string): boolean {
  if (!p || /^https?:/.test(p)) return Boolean(p);
  return fs.existsSync(path.join(process.cwd(), 'public', p.replace(/^\//, '')));
}

export function formatDate(iso?: string): string | undefined {
  if (!iso) return undefined;
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function isExternal(href: string): boolean {
  return /^https?:/.test(href);
}

/** Short labels for the showcase and download panel. Keep unknown requirements intact. */
export function compactRequirements(requirements: string[]): string {
  return requirements.map(item => item
    .replace(/^macOS ([0-9.]+) [A-Za-z ]+ or later$/, 'macOS $1+')
    .replace(/^Apple silicon Mac \(M1 or later\)$/, 'Apple silicon')
    .replace(/^Apple silicon or Intel Mac$/, 'Apple silicon or Intel')
  ).join(' · ');
}
