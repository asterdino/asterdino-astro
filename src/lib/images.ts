/**
 * Optional photography from src/assets.
 *
 * Each section looks for its images in its own folder, by a file name derived
 * from the item's title (see `slugify`): e.g. the "Real Estate" industry card
 * uses src/assets/industries/real-estate.jpg. Any of png, jpg, jpeg, webp or
 * avif works. When there is no file, `findImage` returns undefined and the
 * section keeps its built-in artwork, so the build never breaks on a missing
 * image. Each folder's README.md lists the file names it looks for.
 */
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/**/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
});

/** "Real Estate & Property" → "real-estate-property" */
export const slugify = (value: string): string =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/** The image at src/assets/<folder>/<slugify(name)>.<ext>, if there is one. */
export function findImage(folder: string, name: string): ImageMetadata | undefined {
  const prefix = `../assets/${folder}/${slugify(name)}.`;
  return Object.entries(files).find(([path]) => path.startsWith(prefix))?.[1].default;
}
