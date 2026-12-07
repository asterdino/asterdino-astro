/**
 * Shared types/helpers for the generative placeholder artwork
 * (<AbstractArt>). Swap the artwork for real photography/screenshots by
 * replacing the component usage — the data model stays the same.
 */
export type ArtVariant = 'bars' | 'prism' | 'orbs' | 'rings' | 'grid' | 'waves' | 'ribbons';

let counter = 0;

/** Unique, stable-per-build id prefix for SVG gradient/filter definitions. */
export function createArtId(variant: ArtVariant): string {
  counter += 1;
  return `art-${variant}-${counter}`;
}

/** Hash a string into a numeric seed. */
export function seedFrom(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}
