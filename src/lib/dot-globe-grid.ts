/**
 * The dotted globe's grid, shared by the build (lib/dot-globe.ts, which
 * samples the land) and the browser (scripts/dot-globe.ts, which reads it
 * back). No map data here, so the browser bundle stays small.
 *
 * Rows of latitude sit DOT_STEP degrees apart. Along each row the dots keep
 * the same spacing on the ground, so a row near the poles has fewer: dot
 * `i` of a row of `n` sits at longitude -180 + (i + 0.5) × 360 / n.
 *
 * The land travels as one entry per row that has land, joined by ";": the
 * latitude, ":", then the row's runs of land as "start.length" joined by
 * ",". A coastline becomes a few runs, so the whole map stays small.
 */

/** Degrees between rows (and, at the equator, between dots) */
export const DOT_STEP = 2;

/** Dots in a row at this latitude */
export const rowCount = (latitude: number): number =>
  Math.max(1, Math.round((360 * Math.cos((latitude * Math.PI) / 180)) / DOT_STEP));

/** Longitude of dot `index` in a row of `count` */
export const rowLongitude = (index: number, count: number): number => -180 + ((index + 0.5) * 360) / count;

/** The encoded land back to [longitude, latitude] pairs, flat */
export function decodeDots(encoded: string): number[] {
  const dots: number[] = [];
  for (const row of encoded.split(';')) {
    const [latText, runsText] = row.split(':');
    const latitude = Number(latText);
    const count = rowCount(latitude);
    for (const run of runsText.split(',')) {
      const [start, length] = run.split('.').map(Number);
      for (let index = start; index < start + length; index++) {
        dots.push(rowLongitude(index, count), latitude);
      }
    }
  }
  return dots;
}
