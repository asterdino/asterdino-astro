/**
 * Generates `src/styles/notch.css` — the interlocking section edge shapes.
 *
 * Every coordinate is emitted as a `calc()` expression that references the
 * `--notch-*` design tokens declared in `src/styles/tokens.css`, so the shape
 * stays responsive and fully tokenised. Bezier curves are sampled into polygon
 * points because `clip-path: path()` cannot mix percentages and custom
 * properties.
 *
 * Run with:  npm run shapes
 */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const OUTPUT = fileURLToPath(new URL('../src/styles/notch.css', import.meta.url));
const SAMPLES = 12; // points per curve
const KAPPA = 0.5523; // cubic approximation of a quarter ellipse

/* --------------------------------------------------------------------------
   Tiny linear-expression algebra.
   An expression is a map of { token | '%': coefficient }.
   e.g. { '%': 100, '--notch-depth': -1 }  ->  calc(100% - var(--notch-depth))
   -------------------------------------------------------------------------- */
const expr = (terms = {}) => ({ ...terms });

const add = (...exprs) =>
  exprs.reduce((acc, e) => {
    for (const [key, value] of Object.entries(e)) acc[key] = (acc[key] ?? 0) + value;
    return acc;
  }, {});

const scale = (e, factor) => Object.fromEntries(Object.entries(e).map(([k, v]) => [k, v * factor]));

const round = (n) => Number(n.toFixed(4));

function serialize(e) {
  const parts = Object.entries(e)
    .map(([key, value]) => [key, round(value)])
    .filter(([, value]) => value !== 0);

  if (parts.length === 0) return '0';
  if (parts.length === 1) {
    const [key, value] = parts[0];
    if (key === '%') return `${value}%`;
    if (value === 1) return `var(${key})`;
  }

  const body = parts
    .map(([key, value], index) => {
      const sign = value < 0 ? '-' : '+';
      const abs = Math.abs(value);
      const term = key === '%' ? `${abs}%` : abs === 1 ? `var(${key})` : `var(${key}) * ${abs}`;
      return index === 0 ? (value < 0 ? `-1 * ${term}` : term) : ` ${sign} ${term}`;
    })
    .join('');
  return `calc(${body})`;
}

const point = (x, y) => ({ x, y });

function cubic(p0, p1, p2, p3, samples = SAMPLES) {
  const points = [];
  for (let i = 1; i <= samples; i += 1) {
    const t = i / samples;
    const a = (1 - t) ** 3;
    const b = 3 * (1 - t) ** 2 * t;
    const c = 3 * (1 - t) * t ** 2;
    const d = t ** 3;
    points.push(
      point(
        add(scale(p0.x, a), scale(p1.x, b), scale(p2.x, c), scale(p3.x, d)),
        add(scale(p0.y, a), scale(p1.y, b), scale(p2.y, c), scale(p3.y, d)),
      ),
    );
  }
  return points;
}

const polygon = (points) =>
  `polygon(\n    ${points.map((p) => `${serialize(p.x)} ${serialize(p.y)}`).join(',\n    ')}\n  )`;

/* --------------------------------------------------------------------------
   Shape definitions
   -------------------------------------------------------------------------- */
const ZERO = expr();
const FULL = expr({ '%': 100 });

function sectionShape({ top, bottom, prefix = '--notch' }) {
  const v = (name) => expr({ [`${prefix}-${name}`]: 1 });
  const rx = v('radius-x');
  const ry = v('radius-y');
  const tab = v('tab');
  const run = v('run');
  const depth = v('depth');
  const curveEnd = add(tab, run);
  const points = [];

  /* Top edge — left to right */
  if (top) {
    const start = point(ZERO, ZERO);
    const cornerEnd = point(rx, ry);
    points.push(
      start,
      ...cubic(start, point(ZERO, scale(ry, KAPPA)), point(scale(rx, 1 - KAPPA), ry), cornerEnd),
    );
    const sStart = point(tab, ry);
    const sEnd = point(curveEnd, add(ry, depth));
    points.push(
      sStart,
      ...cubic(
        sStart,
        point(add(tab, scale(run, 0.55)), ry),
        point(add(tab, scale(run, 0.45)), add(ry, depth)),
        sEnd,
      ),
      point(FULL, add(ry, depth)),
    );
  } else {
    points.push(point(ZERO, ZERO), point(FULL, ZERO));
  }

  /* Bottom edge — right to left */
  if (bottom) {
    const lowered = add(FULL, scale(depth, -1));
    const sStart = point(curveEnd, FULL);
    const sEnd = point(tab, lowered);
    points.push(
      point(FULL, FULL),
      sStart,
      ...cubic(
        sStart,
        point(add(tab, scale(run, 0.45)), FULL),
        point(add(tab, scale(run, 0.55)), lowered),
        sEnd,
      ),
    );
    const cStart = point(rx, lowered);
    const cEnd = point(ZERO, add(lowered, scale(ry, -1)));
    points.push(
      cStart,
      ...cubic(
        cStart,
        point(scale(rx, 1 - KAPPA), lowered),
        point(ZERO, add(lowered, scale(ry, -(1 - KAPPA)))),
        cEnd,
      ),
    );
  } else {
    points.push(point(FULL, FULL), point(ZERO, FULL));
  }

  return polygon(points);
}

/** Rounded card with a small stepped notch on its bottom-left corner. */
function cardShape() {
  const v = (name) => expr({ [`--notch-sm-${name}`]: 1 });
  const r = v('radius');
  const tab = v('tab');
  const run = v('run');
  const depth = v('depth');
  const inv = 1 - KAPPA;
  const points = [];

  // Top-left corner
  const tl0 = point(ZERO, r);
  points.push(tl0, ...cubic(tl0, point(ZERO, scale(r, inv)), point(scale(r, inv), ZERO), point(r, ZERO)));
  // Top-right corner
  const tr0 = point(add(FULL, scale(r, -1)), ZERO);
  points.push(
    tr0,
    ...cubic(tr0, point(add(FULL, scale(r, -inv)), ZERO), point(FULL, scale(r, inv)), point(FULL, r)),
  );
  // Bottom-right corner
  const br0 = point(FULL, add(FULL, scale(r, -1)));
  points.push(
    br0,
    ...cubic(
      br0,
      point(FULL, add(FULL, scale(r, -inv))),
      point(add(FULL, scale(r, -inv)), FULL),
      point(add(FULL, scale(r, -1)), FULL),
    ),
  );
  // Stepped notch, right to left
  const lowered = add(FULL, scale(depth, -1));
  const sStart = point(add(tab, run), FULL);
  points.push(
    sStart,
    ...cubic(
      sStart,
      point(add(tab, scale(run, 0.45)), FULL),
      point(add(tab, scale(run, 0.55)), lowered),
      point(tab, lowered),
    ),
  );
  // Bottom-left corner of the raised tab
  const bl0 = point(r, lowered);
  points.push(
    bl0,
    ...cubic(
      bl0,
      point(scale(r, inv), lowered),
      point(ZERO, add(lowered, scale(r, -inv))),
      point(ZERO, add(lowered, scale(r, -1))),
    ),
  );

  return polygon(points);
}

/**
 * Folder card: a raised tab on the top left (the label sits in it), the
 * section notch's S-curve stepping down to the rest of the top edge, every
 * outer corner rounded. The pocket the step leaves at the top right is
 * outside the shape (the Journal's cards put their arrow there).
 */
function folderShape() {
  const v = (name) => expr({ [`--notch-folder-${name}`]: 1 });
  const r = expr({ '--notch-sm-radius': 1 });
  const tab = v('tab');
  const run = v('run');
  const depth = v('depth');
  const inv = 1 - KAPPA;
  const points = [];

  // Top-left corner of the tab
  const tl0 = point(ZERO, r);
  points.push(tl0, ...cubic(tl0, point(ZERO, scale(r, inv)), point(scale(r, inv), ZERO), point(r, ZERO)));
  // The tab's flat top, then the S-curve down to the lower edge
  const sStart = point(tab, ZERO);
  points.push(
    sStart,
    ...cubic(
      sStart,
      point(add(tab, scale(run, 0.55)), ZERO),
      point(add(tab, scale(run, 0.45)), depth),
      point(add(tab, run), depth),
    ),
  );
  // Top-right corner, on the lower edge
  const tr0 = point(add(FULL, scale(r, -1)), depth);
  points.push(
    tr0,
    ...cubic(
      tr0,
      point(add(FULL, scale(r, -inv)), depth),
      point(FULL, add(depth, scale(r, inv))),
      point(FULL, add(depth, r)),
    ),
  );
  // Bottom-right corner
  const br0 = point(FULL, add(FULL, scale(r, -1)));
  points.push(
    br0,
    ...cubic(
      br0,
      point(FULL, add(FULL, scale(r, -inv))),
      point(add(FULL, scale(r, -inv)), FULL),
      point(add(FULL, scale(r, -1)), FULL),
    ),
  );
  // Bottom-left corner
  const bl0 = point(r, FULL);
  points.push(
    bl0,
    ...cubic(
      bl0,
      point(scale(r, inv), FULL),
      point(ZERO, add(FULL, scale(r, -inv))),
      point(ZERO, add(FULL, scale(r, -1))),
    ),
  );

  return polygon(points);
}

/* --------------------------------------------------------------------------
   Output
   -------------------------------------------------------------------------- */
const css = `/* ==========================================================================
   Notch shapes — GENERATED FILE, do not edit by hand.
   Source: scripts/generate-notch-shapes.mjs  ·  Regenerate: npm run shapes
   Tokens: --notch-*, --notch-sm-* and --notch-folder-* in src/styles/tokens.css
   --------------------------------------------------------------------------
   Shapes, as clip-path values (percentages resolve against the element
   that uses them):
   --notch-shape-top     raised tab on the top-left that fills the cut of
                         the section above it
   --notch-shape-bottom  stepped cut on the bottom-left
   --notch-shape-both    both edges
   --notch-shape-card    rounded media card with a small bottom-left step
   --notch-shape-folder  rounded card with a raised tab on the top left,
                         stepping down to the rest of the top edge

   <Section> clips only its background layer with these, never the section
   itself: a clip-path on an element with animated (GPU-composited)
   descendants becomes a mask layer, which Chrome can drop for a frame while
   scrolling, flashing the unclipped box.

   Classes, for simple blocks (design guide demo, cards):
   .notch-top / .notch-both  pull the block up by --notch-overlap
   .notch-*                  clip the block to the shape
   ========================================================================== */

:root {
  --notch-shape-top: ${sectionShape({ top: true, bottom: false })};
  --notch-shape-bottom: ${sectionShape({ top: false, bottom: true })};
  --notch-shape-both: ${sectionShape({ top: true, bottom: true })};
  --notch-shape-card: ${cardShape()};
  --notch-shape-folder: ${folderShape()};
}

.notch-top,
.notch-bottom,
.notch-both {
  position: relative;
}

/* Pull the block up so its raised tab fills the cut of the block above */
.notch-top,
.notch-both {
  margin-top: calc(var(--notch-overlap) * -1);
}

.notch-top {
  clip-path: var(--notch-shape-top);
}

.notch-bottom {
  clip-path: var(--notch-shape-bottom);
}

.notch-both {
  clip-path: var(--notch-shape-both);
}

.notch-card {
  clip-path: var(--notch-shape-card);
}

.notch-folder {
  clip-path: var(--notch-shape-folder);
}
`;

writeFileSync(OUTPUT, css);
console.log(`notch shapes written to ${OUTPUT}`);
