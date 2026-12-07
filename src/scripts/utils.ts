/** Shared client-side helpers. */

/** Reads a CSS custom property (design token) from :root. */
export function readToken(name: string, element: Element = document.documentElement): string {
  return getComputedStyle(element).getPropertyValue(name).trim();
}

export { mulberry32 } from '../lib/random';

export const prefersReducedMotion = (): boolean =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Clamp helper. */
export const clamp = (value: number, min: number, max: number): number => Math.min(Math.max(value, min), max);
