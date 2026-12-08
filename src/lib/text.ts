/** Small text helpers shared by components. */

/** 3 → "03": counters such as "03 / 05". */
export const twoDigits = (value: number): string => String(value).padStart(2, '0');

/** "Alex Rivera" → "AR": up to two initials, for avatar placeholders. */
export const initials = (name: string): string =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
