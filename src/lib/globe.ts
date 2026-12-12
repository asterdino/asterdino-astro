/**
 * Build-time drawing for the markets globe (MarketsGlobe.astro). Nothing here
 * reaches the browser: the page gets the finished SVG path and positions.
 *
 * The world is drawn on a conic projection whose cone opens from the South
 * Pole, so the map bends into a dome: the Arctic runs along its top, the
 * Americas fall away on the left and Asia on the right, as if the globe were
 * rising over the horizon. The curve is gentle and its far sides run off the
 * edges, and heights are drawn a quarter shorter than projected, so it reads as a
 * wide, low band. Land comes from Natural Earth (world-atlas, 1:110m),
 * without Antarctica, cut off a little south of the equator.
 *
 * Arcs from home to each city are quadratic curves lifted off the surface,
 * like flight paths; nodes and labels are placed as percentages of the box
 * so the page can lay HTML over the SVG at any size.
 */
import { geoConicEquidistant, geoPath, geoTransform } from 'd3-geo';
import { merge } from 'topojson-client';
import type { MultiPolygon, Polygon, Topology } from 'topojson-specification';
import countries from 'world-atlas/countries-110m.json';
import type { LonLat } from '../data/contact';

/** Width of the drawing, in SVG units */
const WIDTH = 1200;
/** The cone's standard parallels: how strongly the map bends into a dome
    (these give a gentle curve, its sides about 55° round the arc) */
const PARALLELS: [number, number] = [-10, -28];
/** The width spans this far either side of the middle (degrees of
    longitude) at this latitude, so Alaska and Kamchatka run off the edges */
const EDGE_LONGITUDE = 172;
const EDGE_LATITUDE = 60;
/** Heights are drawn this much shorter than the projection gives, flattening
    the dome into a wide, low band (the land, nodes and arcs alike, so the
    SVG still scales evenly) */
const SQUASH = 0.75;
/** The dome's top and how far south it shows at its middle (latitudes) */
const TOP_LATITUDE = 84;
const BOTTOM_LATITUDE = -38;
/** Room above the Arctic (none: the land starts right at the top, so the
    heading's usual gap sits above it), below the lowest city, and below the
    frame's places (which sit in the fade) */
const TOP_ROOM = 0;
const BOTTOM_ROOM = 45;
const FRAME_ROOM = 38;
/** An arc lifts this share of its length off the surface */
const ARC_LIFT = 0.28;
/** Antarctica's ISO number in world-atlas */
const ANTARCTICA = '010';

export interface GlobePlace {
  name: string;
  /** Position over the drawing, in % of its width and height */
  x: number;
  y: number;
}

export interface GlobeCity extends GlobePlace {
  region: string;
  /** The arc from home, as SVG path data */
  arc: string;
  /** Draw order: the nearest city first */
  order: number;
}

export interface GlobeRegion extends GlobePlace {
  /** The draw order of its nearest city, so the label shows with it */
  order: number;
}

export interface GlobeDrawing {
  viewBox: string;
  /** The rim: the ellipse of the dome's top parallel, which every place on
      the map sits inside. Its top is the drawing's top, centred; its width
      is a share of the drawing's (%), and `ratio` its width over height, so
      a caller can draw the planet the map lies on */
  rim: { width: number; ratio: string };
  /** Width over height, for CSS aspect-ratio */
  ratio: string;
  /** Top and bottom of the land's fade, in SVG units */
  fadeTop: number;
  fadeBottom: number;
  land: string;
  home: GlobePlace;
  /** In draw order */
  cities: GlobeCity[];
  /** Where each region's label sits: above the middle of its cities */
  regions: GlobeRegion[];
}

interface Input {
  home: { name: string; at: LonLat };
  regions: { name: string; cities: { name: string; at: LonLat }[] }[];
  /** Places the view also reaches, besides the cities */
  frame: LonLat[];
}

const round = (value: number) => Math.round(value * 10) / 10;

export function drawGlobe({ home, regions, frame }: Input): GlobeDrawing {
  const places = [home.at, ...regions.flatMap((region) => region.cities.map((city) => city.at))];
  // The dome turns so everything it must show spreads evenly either side of
  // its middle (from the west coast of America to Australia, Dhaka sits a
  // little right of centre)
  const longitudes = [...places, ...frame].map(([lon]) => lon);
  const centre = (Math.min(...longitudes) + Math.max(...longitudes)) / 2;

  const projection = geoConicEquidistant()
    .parallels(PARALLELS)
    .rotate([-centre, 0])
    .fitWidth(WIDTH, {
      type: 'MultiPoint',
      coordinates: [
        [centre - EDGE_LONGITUDE, EDGE_LATITUDE],
        [centre + EDGE_LONGITUDE, EDGE_LATITUDE],
      ],
    });

  /** A place on the drawing, flattened like the land */
  const project = (at: LonLat): [number, number] => {
    const point = projection(at);
    if (!point) throw new Error(`Can't place ${at.join(', ')} on the globe`);
    return [point[0], point[1] * SQUASH];
  };

  const top = project([centre, TOP_LATITUDE])[1] - TOP_ROOM;
  // Deep enough for the lowest place (the far sides of the dome sit lower);
  // the frame's places sit in the fade toward the bottom
  const bottom = Math.max(
    project([centre, BOTTOM_LATITUDE])[1],
    ...places.map((at) => project(at)[1] + BOTTOM_ROOM),
    ...frame.map((at) => project(at)[1] + FRAME_ROOM),
  );
  const height = bottom - top;
  // The top parallel is a circle round the cone's apex, straight below the
  // middle (before the flattening): from its top point and one on its side
  const [, crest] = projection([centre, TOP_LATITUDE]) ?? [0, 0];
  const [sideX, sideY] = projection([centre - 90, TOP_LATITUDE]) ?? [0, 0];
  const half = WIDTH / 2;
  const apex = ((half - sideX) ** 2 + sideY ** 2 - crest ** 2) / (2 * (sideY - crest));
  const radius = apex - crest;
  // Only what shows is drawn, which keeps the path short (the clip works
  // before the flattening)
  projection.clipExtent([
    [0, top / SQUASH],
    [WIDTH, bottom / SQUASH],
  ]);

  // Every country in world-atlas is a polygon or a multipolygon
  const world = countries as unknown as Topology<{
    countries: { type: 'GeometryCollection'; geometries: (Polygon | MultiPolygon)[] };
  }>;
  const land = merge(
    world,
    world.objects.countries.geometries.filter((country) => country.id !== ANTARCTICA),
  );
  const flatten = geoTransform({
    point(x, y) {
      this.stream.point(x, y * SQUASH);
    },
  });
  const path = geoPath({ stream: (output) => projection.stream(flatten.stream(output)) }).digits(1);

  const place = (name: string, [x, y]: [number, number]): GlobePlace => ({
    name,
    x: round((x / WIDTH) * 100),
    y: round(((y - top) / height) * 100),
  });

  const start = project(home.at);

  /** A curve from home to a point, bowed upward, away from the surface */
  const arc = (end: [number, number]): string => {
    const dx = end[0] - start[0];
    const dy = end[1] - start[1];
    const length = Math.hypot(dx, dy);
    // The normal that points up the screen
    let nx = -dy / length;
    let ny = dx / length;
    if (ny > 0) {
      nx = -nx;
      ny = -ny;
    }
    const cx = (start[0] + end[0]) / 2 + nx * length * ARC_LIFT;
    const cy = Math.max((start[1] + end[1]) / 2 + ny * length * ARC_LIFT, top);
    return `M${round(start[0])} ${round(start[1])} Q${round(cx)} ${round(cy)} ${round(end[0])} ${round(end[1])}`;
  };

  const cities = regions
    .flatMap((region) =>
      region.cities.map((city) => {
        const point = project(city.at);
        const distance = Math.hypot(point[0] - start[0], point[1] - start[1]);
        return { ...place(city.name, point), region: region.name, arc: arc(point), distance };
      }),
    )
    .sort((a, b) => a.distance - b.distance)
    .map(({ distance: _distance, ...city }, order) => ({ ...city, order }));

  const regionLabels = regions.map((region) => {
    const points = region.cities.map((city) => project(city.at));
    const x = points.reduce((sum, [px]) => sum + px, 0) / points.length;
    const y = Math.min(...points.map(([, py]) => py));
    const order = Math.min(...cities.filter((city) => city.region === region.name).map((city) => city.order));
    return { ...place(region.name, [x, y]), order };
  });

  return {
    viewBox: `0 ${round(top)} ${WIDTH} ${round(height)}`,
    rim: { width: round(((radius * 2) / WIDTH) * 100), ratio: `1 / ${SQUASH}` },
    ratio: `${WIDTH} / ${round(height)}`,
    fadeTop: round(top),
    fadeBottom: round(bottom),
    land: path(land) ?? '',
    home: place(home.name, start),
    cities,
    regions: regionLabels,
  };
}
