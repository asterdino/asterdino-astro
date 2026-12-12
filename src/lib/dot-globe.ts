/**
 * Build-time land for the dotted globe (ui/DotGlobe.astro). Nothing here
 * reaches the browser: the page gets the short string landDots() returns,
 * and scripts/dot-globe.ts turns it back into dots and spins them. The grid
 * and the encoding are in lib/dot-globe-grid.ts.
 *
 * Land is Natural Earth (world-atlas 1:110m) without Antarctica, sampled
 * from Patagonia's tip to the Arctic islands.
 */
import { geoContains } from 'd3-geo';
import { merge } from 'topojson-client';
import type { MultiPolygon, Polygon, Topology } from 'topojson-specification';
import countries from 'world-atlas/countries-110m.json';
import { DOT_STEP, rowCount, rowLongitude } from './dot-globe-grid';

/** The rows sampled, south to north (latitudes) */
const SOUTH = -56;
const NORTH = 82;
/** Antarctica's ISO number in world-atlas */
const ANTARCTICA = '010';

let cache: string | undefined;

export function landDots(): string {
  if (cache) return cache;

  const world = countries as unknown as Topology<{
    countries: { type: 'GeometryCollection'; geometries: (Polygon | MultiPolygon)[] };
  }>;
  const land = merge(
    world,
    world.objects.countries.geometries.filter((country) => country.id !== ANTARCTICA),
  );

  const rows: string[] = [];
  for (let latitude = SOUTH; latitude <= NORTH; latitude += DOT_STEP) {
    const count = rowCount(latitude);
    const runs: string[] = [];
    let start = -1;
    // One step past the end closes a run that reaches the date line
    for (let index = 0; index <= count; index++) {
      const onLand = index < count && geoContains(land, [rowLongitude(index, count), latitude]);
      if (onLand && start < 0) start = index;
      if (!onLand && start >= 0) {
        runs.push(`${start}.${index - start}`);
        start = -1;
      }
    }
    if (runs.length) rows.push(`${latitude}:${runs.join(',')}`);
  }

  cache = rows.join(';');
  return cache;
}
