/**
 * Geometry of the services hero's layer stack (components/services/
 * ServiceStack.astro). Everything is drawn at build time on a 1000-unit
 * square artboard: each layer is a rounded square laid in an isometric
 * plane, its sides extruded below it. At rest the five layers sit together
 * as one object; opened, they part and each takes its own height.
 *
 * Plain numbers on purpose: these are the coordinates of generated art, not
 * design tokens. The component turns the ones it animates into custom
 * properties (--stack-plate-y, --stack-plate-scale …).
 */

export const ARTBOARD = 1000;

const ISO_X = 0.866;
const ISO_Y = 0.5;

export const CX = 500;
export const CY = 500;

/** Height over width of a circle laid flat in the isometric plane */
export const RING_FLATTEN = 0.57;

/** Horizontal radii of the two orbits around the stack, inner and outer */
export const RING_RX = [400, 530] as const;

export interface Slab {
  /** Half the side of the square footprint */
  half: number;
  /** Corner radius of the footprint */
  radius: number;
  /** Screen y of the top face's centre */
  top: number;
  /** Vertical thickness */
  depth: number;
}

type Point = [number, number];
type Side = 'left' | 'right';

/* The object at rest: a base tray, a middle slab with a line of light under
   it, and a cap carrying the mark */
export const BASE: Slab = { half: 168, radius: 40, top: 475, depth: 34 };
export const SEAM_GAP = 9;
export const MID: Slab = { half: 151, radius: 36, top: BASE.top - SEAM_GAP - 28, depth: 28 };
export const CAP: Slab = { half: 101, radius: 28, top: MID.top - 14, depth: 14 };

/** The light between the base and the middle slab */
export const SEAM: Slab = {
  half: MID.half - 2,
  radius: MID.radius - 2,
  top: MID.top + MID.depth - 1,
  depth: SEAM_GAP + 1,
};

const round = (n: number) => Math.round(n * 100) / 100;

export const project = (x: number, y: number, cx = CX, cy = CY): Point => [
  cx + (x - y) * ISO_X,
  cy + (x + y) * ISO_Y,
];

/** A rounded square in plane coordinates, walked once around */
const footprint = (half: number, radius: number, steps = 12): Point[] => {
  const r = Math.min(radius, half);
  const c = half - r;
  const corners: [number, number, number][] = [
    [c, c, 0],
    [-c, c, 90],
    [-c, -c, 180],
    [c, -c, 270],
  ];
  const points: Point[] = [];
  for (const [ox, oy, start] of corners) {
    for (let i = 0; i <= steps; i++) {
      const a = ((start + (90 * i) / steps) * Math.PI) / 180;
      points.push([ox + r * Math.cos(a), oy + r * Math.sin(a)]);
    }
  }
  return points;
};

const toPath = (points: Point[]) =>
  `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;

/** The top face of a slab, `inset` in from its edge, `dy` lower */
export const topPath = (slab: Slab, inset = 0, dy = 0) => {
  const half = slab.half - inset;
  const radius = Math.max(slab.radius - inset, 1);
  return toPath(footprint(half, radius).map(([x, y]) => project(x, y, CX, slab.top + dy)));
};

/* An extruded convex shape is the convex hull of its top and bottom outlines */
const hull = (points: Point[]): Point[] => {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: Point, a: Point, b: Point) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const build = (list: Point[]) => {
    const out: Point[] = [];
    for (const p of list) {
      while (out.length >= 2 && cross(out[out.length - 2], out[out.length - 1], p) <= 0) out.pop();
      out.push(p);
    }
    out.pop();
    return out;
  };
  return [...build(sorted), ...build([...sorted].reverse())];
};

/** The whole slab seen from above: top face and both visible sides */
export const bodyPath = (slab: Slab) => {
  const outline = footprint(slab.half, slab.radius);
  const upper = outline.map(([x, y]) => project(x, y, CX, slab.top));
  const lower = outline.map(([x, y]) => project(x, y, CX, slab.top + slab.depth));
  return toPath(hull([...upper, ...lower]));
};

/** A point on a visible side face: u along the face, v down its thickness */
export const facePoint = (slab: Slab, side: Side, u: number, v: number): Point => {
  const { half, top, depth } = slab;
  const [x, y] =
    side === 'left'
      ? project(-half + 2 * half * u, half, CX, top)
      : project(half, half - 2 * half * u, CX, top);
  return [round(x), round(y + depth * v)];
};

/** Lays a flat (x, y) drawing onto a side face, or onto a top plane */
export const FACE_MATRIX = {
  left: `matrix(${ISO_X} ${ISO_Y} 0 1 0 0)`,
  right: `matrix(${ISO_X} ${-ISO_Y} 0 1 0 0)`,
  top: `matrix(${ISO_X} ${ISO_Y} ${-ISO_X} ${ISO_Y} 0 0)`,
};

/** Point on the top plane of a slab, in screen units */
export const topPoint = (slab: Slab, x: number, y: number): Point => {
  const [px, py] = project(x, y, CX, slab.top);
  return [round(px), round(py)];
};

export const ringPath = (rx: number) => {
  const ry = rx * RING_FLATTEN;
  return `M${CX + rx} ${CY}A${rx} ${ry} 0 1 1 ${CX - rx} ${CY}A${rx} ${ry} 0 1 1 ${CX + rx} ${CY}Z`;
};

export const ringPoint = (rx: number, angle: number): Point => {
  const a = (angle * Math.PI) / 180;
  return [round(CX + rx * Math.cos(a)), round(CY + rx * RING_FLATTEN * Math.sin(a))];
};

/* The opened stack ------------------------------------------------------- */

/** Distance between neighbouring layers once apart */
const GAP = 94;
/** Height of the top layer's face once apart */
const TOP_Y = 230;
/** The middle layer rides this much above its place */
const MIDDLE_LIFT = 12;

/**
 * Size of each layer once apart, bottom to top, as a share of its size at
 * rest: chosen so every layer's side corner sits about as far from the
 * centre, which gives every connector the same length.
 */
const SCALES = [0.63, 0.62, 0.7, 1.07, 1.06];

/** Extra side thickness each layer grows once apart (none at rest) */
const SKIRTS = [0, 4, 0, 10, 10];

/**
 * The five layers, bottom to top, cut from the three slabs so that at rest
 * they are the object exactly: the base is two layers, the middle slab one,
 * the cap two.
 */
export const PLATE_SLABS: Slab[] = [
  { ...BASE, top: BASE.top + 17, depth: 17 },
  { ...BASE, depth: 17 },
  MID,
  { ...CAP, top: CAP.top + 7, depth: 7 },
  { ...CAP, depth: 7 },
];

export const MIDDLE_PLATE = 2;

const targetTop = (i: number) =>
  TOP_Y + (PLATE_SLABS.length - 1 - i) * GAP - (i === MIDDLE_PLATE ? MIDDLE_LIFT : 0);

export interface Plate {
  slab: Slab;
  /** How far the layer travels to its open place */
  travel: number;
  scale: number;
  skirt: number;
  /** Steps of delay behind the middle layer, which leads */
  delay: number;
  /** Centre the layer scales about: its side corners */
  originY: number;
  /** Where its connector meets the layer's corner, opened */
  cornerY: number;
  /** Distance from the centre to the layer's side corner, opened */
  tip: number;
}

export const PLATES: Plate[] = PLATE_SLABS.map((slab, i) => {
  const top = targetTop(i);
  return {
    slab,
    travel: top - slab.top,
    scale: SCALES[i],
    skirt: SKIRTS[i],
    delay: Math.abs(i - MIDDLE_PLATE),
    originY: slab.top + slab.depth / 2,
    cornerY: round(top + slab.depth / 2),
    tip: round(ISO_X * (2 * slab.half - 0.586 * slab.radius) * SCALES[i]),
  };
});

/* Cards beside the opened layers, in % of the artboard per side. The inner
   edge must clear the opened layers' corners */
export const CARD_SIDES = {
  left: { edge: -2, width: 31 },
  right: { edge: 0, width: 29 },
} as const;

/** Right, left, right …: the bottom layer's card sits on the right */
export const cardSide = (i: number): Side => (i % 2 === 0 ? 'right' : 'left');

/** Left of a card, in % of the visual */
export const cardLeft = (side: Side) => {
  const { edge, width } = CARD_SIDES[side];
  return side === 'left' ? edge : 100 - edge - width;
};

/** Ends of a connector: at the layer's corner and the node beside the card */
export const connector = (i: number) => {
  const side = cardSide(i);
  const dir = side === 'right' ? 1 : -1;
  const { edge, width } = CARD_SIDES[side];
  const cardEdge = side === 'left' ? (edge + width) * 10 : (100 - edge - width) * 10;
  return {
    plateX: round(CX + dir * (PLATES[i].tip + 7)),
    nodeX: round(cardEdge - dir * 10),
    y: PLATES[i].cornerY,
  };
};

/* Beads riding the orbits: four on the inner, five on the outer */
export const BEADS: { ring: 0 | 1; angle: number; size: number }[] = [
  { ring: 0, angle: 20, size: 7 },
  { ring: 0, angle: 110, size: 5.5 },
  { ring: 0, angle: 200, size: 8 },
  { ring: 0, angle: 290, size: 6 },
  { ring: 1, angle: 60, size: 6 },
  { ring: 1, angle: 132, size: 8 },
  { ring: 1, angle: 204, size: 5.5 },
  { ring: 1, angle: 276, size: 7 },
  { ring: 1, angle: 348, size: 6.5 },
];

/** Seconds for one lap of the inner (clockwise) and outer (counter) orbit */
export const ORBIT_SECONDS = [70, 95] as const;
