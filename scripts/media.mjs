// Derivatives only. The original files remain available for zoom, sharing and downloads.
import sharp from 'sharp';
import { mkdir, readdir, stat } from 'node:fs/promises';
import { join, dirname } from 'node:path';

const output = 'public/optimized';
await mkdir(output, { recursive: true });
const recipeTime = (await stat(new URL(import.meta.url))).mtimeMs;
async function current(dest, source) {
  const previous = await stat(dest).catch(() => null);
  return previous && previous.mtimeMs > Math.max(recipeTime, (await stat(source)).mtimeMs);
}
for (const name of await readdir('public/icons')) {
  if (!name.endsWith('.png')) continue;
  const source = join('public/icons', name);
  const dest = join(output, name + '.webp');
  if (await current(dest, source)) continue;
  await sharp(source).resize(224, 224, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 92 }).toFile(dest);
}
for (const name of await readdir('public/screenshots', { recursive: true })) {
  if (!/\.(png|jpg)$/i.test(name)) continue;
  const source = join('public/screenshots', name);
  const original = sharp(source);
  const { width } = await original.metadata();
  const dest = join(output, 'screenshots', name);
  await mkdir(dirname(dest), { recursive: true });
  for (const size of [480, 960, 1600, 2400]) {
    const file = dest + '-' + size + '.webp';
    if (!await current(file, source)) {
      await original.clone().resize(size, null, { withoutEnlargement: true })
        .webp({ quality: 86 }).toFile(file);
    }
    if (size >= width) break;
  }
}

// Social cards for apps without dedicated artwork.
const cards = [
  ['vistogallery', 'VistoGallery', 'Photo organizer', 'library-dark.jpg', '#6347bb'],
  ['project-purge', 'Project Purge', 'Developer disk cleanup', 'main-dark.jpg', '#147466'],
  ['nymbra', 'Nymbra', 'Terminal for macOS', 'terminal-dark.jpg', '#935c40'],
  ['fadernest', 'FaderNest', 'Display and audio controls', 'main-dark.png', '#127269'],
];
for (const [slug, name, caption, file, color] of cards) {
  const background = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="bg" x2="1" y2=".6"><stop stop-color="#11131a"/><stop offset="1" stop-color="${color}"/></linearGradient></defs>
    <rect width="1200" height="630" fill="url(#bg)"/>
    <g font-family="sans-serif" fill="white">
      <text x="62" y="347" font-size="50" font-weight="bold">${name}</text>
      <text x="64" y="396" font-size="27">${caption}</text>
      <text x="64" y="550" font-size="24">Davin-X  /  Free Mac apps</text>
    </g></svg>`);
  const icon = await sharp('public/icons/' + slug + '.png').resize(148).png().toBuffer();
  const shot = await sharp(join('public/screenshots', slug, file)).resize(670, 526, { fit: 'inside' })
    .png().toBuffer({ resolveWithObject: true });
  await sharp(background).composite([
    { input: icon, left: 51, top: 123 },
    { input: shot.data, left: 811 - Math.floor(shot.info.width / 2), top: 315 - Math.floor(shot.info.height / 2) },
  ]).jpeg({ quality: 90 }).toFile(join(output, slug + '.jpg'));
}
