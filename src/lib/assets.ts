import type { ImageMetadata } from 'astro';

// Every image in src/assets/ (any sub-folder). Files are referenced by their path relative to src/assets/,
// e.g. "hero.jpg" or "logos/untouchables.svg".
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{jpg,jpeg,png,webp,avif,svg}', {
  eager: true,
});

export function findAsset(src?: string): ImageMetadata | undefined {
  if (!src) return undefined;
  const hit = files[`/src/assets/${src.replace(/^\/+/, '')}`];
  if (!hit) {
    throw new Error(`Image "${src}" was not found in src/assets/. Check the file name in src/data/media.json.`);
  }
  return hit.default;
}
