import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/{apps,work}/*.webp', {
  eager: true,
});

/** Preview image for an item, found by file name: src/assets/<folder>/<slug>.webp. */
export function previewFor(folder: 'apps' | 'work', slug: string): ImageMetadata | undefined {
  return files[`../assets/${folder}/${slug}.webp`]?.default;
}
