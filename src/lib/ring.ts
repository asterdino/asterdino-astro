/**
 * Where item `index` sits relative to the `active` one when `count` items
 * are arranged in a ring: 0 is the active item, 1 the next on its right,
 * -1 the next on its left. Each side holds half the ring; with an even
 * count the item directly opposite goes on the right.
 *
 * Shared by the case gallery's markup (the first view) and its script.
 */
export function ringOffset(index: number, active: number, count: number): number {
  const ahead = (((index - active) % count) + count) % count;
  return ahead > count / 2 ? ahead - count : ahead;
}
