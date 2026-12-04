/* global fetch, process, Buffer, console */
// One-shot migration: pulls projects and playgrounds from Sanity and writes them
// into the repo (data/archive.ts + images in public/work/).
// Run once from the repo root: node scripts/export-from-sanity.mjs
// Needs no token: the production dataset is read through the public API.
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const PROJECT_ID = '84cqj5by';
const DATASET = 'production';
const API = `https://${PROJECT_ID}.apicdn.sanity.io/v2024-10-29/data/query/${DATASET}`;

const query = `*[_type in ["projects", "playgrounds"]] | order(publishedAt desc) {
  _type,
  title,
  "slug": slug.current,
  publishedAt,
  websiteUrl,
  "imageUrl": mainImage.asset->url,
}`;

const res = await fetch(`${API}?query=${encodeURIComponent(query)}`);
if (!res.ok) throw new Error(`Sanity query failed: ${res.status} ${await res.text()}`);
const { result } = await res.json();

const outDir = path.join(process.cwd(), 'public', 'work');
await mkdir(outDir, { recursive: true });

const items = [];
for (const doc of result) {
  let image;
  if (doc.imageUrl) {
    const file = `${doc.slug}.webp`;
    const img = await fetch(`${doc.imageUrl}?w=1200&fm=webp&q=80`);
    if (!img.ok) throw new Error(`Image download failed for ${doc.slug}: ${img.status}`);
    await writeFile(path.join(outDir, file), Buffer.from(await img.arrayBuffer()));
    image = `/work/${file}`;
  }
  items.push({
    title: doc.title,
    slug: doc.slug,
    kind: doc._type === 'projects' ? 'client' : 'playground',
    publishedAt: doc.publishedAt,
    ...(doc.websiteUrl && { url: doc.websiteUrl }),
    ...(image && { image }),
  });
  console.log(`✓ ${doc.title}`);
}

const file = `import { ArchiveItem } from './types';

// Generated once from Sanity by scripts/export-from-sanity.mjs, now edited by hand.
export const ARCHIVE: ArchiveItem[] = ${JSON.stringify(items, null, 2)};
`;
await writeFile(path.join(process.cwd(), 'data', 'archive.ts'), file);
console.log(`\n${items.length} items written to data/archive.ts`);
