/**
 * Orthogonal "signal" wires with rounded corners, as drawn by the hero's
 * signal graph from its board coordinates.
 */
export type Point = readonly [number, number];

/** Arc length of the quadratic corner, per unit of radius. */
const CORNER_ARC = 1.1478;

/** Two decimals at most, so measured coordinates keep the path short. */
const round = (value: number) => Math.round(value * 100) / 100;

/** Drops repeated points and the middle of straight runs, so every corner
 *  left is a real turn. */
function turns(points: readonly Point[]): Point[] {
  const kept: Point[] = [];
  for (const point of points) {
    const last = kept[kept.length - 1];
    if (last && last[0] === point[0] && last[1] === point[1]) continue;
    const before = kept[kept.length - 2];
    if (
      before &&
      last &&
      ((before[0] === last[0] && last[0] === point[0]) || (before[1] === last[1] && last[1] === point[1]))
    ) {
      kept.pop();
    }
    kept.push(point);
  }
  return kept;
}

/**
 * Orthogonal polyline → SVG path with rounded corners, plus its length.
 * A corner never takes more than half of either segment beside it, so short
 * jogs stay clean.
 */
export function orthogonalPath(points: readonly Point[], radius: number): { d: string; length: number } {
  const path = turns(points);
  if (path.length === 0) return { d: '', length: 0 };

  let d = `M ${round(path[0][0])} ${round(path[0][1])}`;
  let length = 0;

  for (let i = 1; i < path.length; i++) {
    const [x0, y0] = path[i - 1];
    const [x1, y1] = path[i];
    const segment = Math.abs(x1 - x0) + Math.abs(y1 - y0);
    length += segment;

    const next = path[i + 1];
    if (!next) {
      d += ` L ${round(x1)} ${round(y1)}`;
      continue;
    }

    const onward = Math.abs(next[0] - x1) + Math.abs(next[1] - y1);
    const corner = Math.min(radius, segment / 2, onward / 2);
    const inX = Math.sign(x1 - x0);
    const inY = Math.sign(y1 - y0);
    const outX = Math.sign(next[0] - x1);
    const outY = Math.sign(next[1] - y1);
    d += ` L ${round(x1 - inX * corner)} ${round(y1 - inY * corner)}`;
    d += ` Q ${round(x1)} ${round(y1)} ${round(x1 + outX * corner)} ${round(y1 + outY * corner)}`;
    length += corner * (CORNER_ARC - 2);
  }

  return { d, length };
}
