/**
 * The dotted globe (ui/DotGlobe.astro): the land as dots on a turning
 * sphere, drawn on a canvas, with arcs from the studio to the cities we work
 * with and the studio's marker laid over it in HTML.
 *
 *  - it turns slowly on its own while on screen; dragging spins it (with a
 *    little throw when let go) and tips it north or south a touch
 *  - dots nearer the viewer are stronger, so it reads as round
 *  - a short glint runs out along each arc in turn; a city's dot shows only
 *    on the near side
 *  - with reduced motion it stays still until dragged
 *
 * Colours come from the figure's custom properties (--dot-globe-*), read
 * once, so the art follows the tokens.
 */
import { decodeDots } from '../lib/dot-globe-grid';
import { clamp, prefersReducedMotion } from './utils';

type Vec = [number, number, number];

const DEG = Math.PI / 180;
/** Where it starts: the studio a little right of centre, the north tipped toward us */
const START_SPIN = -72;
const START_TILT = 18;
const TILT_RANGE: [number, number] = [-5, 38];
/** Degrees per second on its own; how quickly a throw dies away */
const AUTO_SPEED = 5;
const THROW_DECAY = 0.92;
/** Degrees per pixel of drag, at a globe 400px across */
const DRAG_RATE = 0.35;
/** Arcs: points along each, how high they lift (× their length in radians,
    up to ARC_LIFT_MAX of the radius) */
const ARC_POINTS = 48;
const ARC_LIFT = 0.12;
const ARC_LIFT_MAX = 0.18;
/** A glint's length (share of its arc) and the time it takes to cross */
const GLINT_LENGTH = 0.12;
const GLINT_TIME = 2600;
/** The globe's radius as a share of the box's width or height (the
    smaller), and its centre's height in the box */
const FIT = { width: 0.46, height: 0.6, centre: 0.58 };
/** Device pixels per CSS pixel, at most */
const MAX_RATIO = 2;
/** Dot strength is bucketed into this many steps, one path each */
const BUCKETS = 5;

const toVec = (longitude: number, latitude: number): Vec => {
  const lon = longitude * DEG;
  const lat = latitude * DEG;
  return [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
};

/** Points along the great circle from a to b, lifted off the surface */
const arcPoints = (a: Vec, b: Vec): Vec[] => {
  const dot = clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1);
  const angle = Math.acos(dot);
  const sin = Math.sin(angle) || 1;
  return Array.from({ length: ARC_POINTS + 1 }, (_, step) => {
    const t = step / ARC_POINTS;
    const wa = Math.sin((1 - t) * angle) / sin;
    const wb = Math.sin(t * angle) / sin;
    const lift = 1 + Math.min(ARC_LIFT * angle, ARC_LIFT_MAX) * Math.sin(Math.PI * t);
    return [(a[0] * wa + b[0] * wb) * lift, (a[1] * wa + b[1] * wb) * lift, (a[2] * wa + b[2] * wb) * lift];
  });
};

interface Place {
  name: string;
  at: [number, number];
}

function setupGlobe(figure: HTMLElement): void {
  const canvas = figure.querySelector<HTMLCanvasElement>('[data-dot-globe-canvas]');
  const marker = figure.querySelector<HTMLElement>('[data-dot-globe-hq]');
  const label = marker?.querySelector<HTMLElement>('.dot-globe__hq-label');
  const context = canvas?.getContext('2d');
  if (!canvas || !context) return;

  const home = JSON.parse(figure.dataset.home ?? 'null') as Place | null;
  const cities = JSON.parse(figure.dataset.cities ?? '[]') as Place[];
  const flat = decodeDots(figure.dataset.land ?? '');
  const dots: Vec[] = [];
  for (let index = 0; index < flat.length; index += 2) dots.push(toVec(flat[index], flat[index + 1]));

  const homeVec = home ? toVec(...home.at) : undefined;
  const cityVecs = cities.map((city) => toVec(...city.at));
  const arcs = homeVec ? cityVecs.map((city) => arcPoints(homeVec, city)) : [];

  const style = getComputedStyle(figure);
  const colour = (name: string) => style.getPropertyValue(name).trim();
  const ink = {
    land: colour('--dot-globe-land'),
    arc: colour('--dot-globe-arc'),
    ring: colour('--dot-globe-ring'),
    rim: colour('--dot-globe-rim'),
    glow: colour('--dot-globe-glow'),
  };
  const size = {
    dot: parseFloat(colour('--dot-globe-dot')) || 1.4,
    node: parseFloat(colour('--dot-globe-node')) || 3,
  };

  const still = prefersReducedMotion();
  let spin = START_SPIN;
  let tilt = START_TILT;
  let velocity = 0;
  let dragging = false;
  let visible = false;
  let frame = 0;
  let last = 0;
  let width = 0;
  let height = 0;
  let ratio = 1;
  /** How far right of the dot the HQ label reaches (its gap and width) */
  let labelReach = 0;

  // Per frame: the turn as sines and cosines
  let cosSpin = 1;
  let sinSpin = 0;
  let cosTilt = 1;
  let sinTilt = 0;

  /** Turn a point to the view: x right, y up, z toward the viewer */
  const turn = (v: Vec): Vec => {
    const x = v[0] * cosSpin + v[2] * sinSpin;
    const z = v[2] * cosSpin - v[0] * sinSpin;
    return [x, v[1] * cosTilt - z * sinTilt, v[1] * sinTilt + z * cosTilt];
  };

  const resize = () => {
    ratio = Math.min(window.devicePixelRatio || 1, MAX_RATIO);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (label) labelReach = label.offsetWidth + parseFloat(getComputedStyle(label).bottom);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    draw(performance.now());
  };

  /** The globe's centre and radius, in CSS pixels: low in the box, its foot cut off */
  const layout = () => {
    const radius = Math.min(width * FIT.width, height * FIT.height);
    return { cx: width / 2, cy: height * FIT.centre, radius };
  };

  const draw = (time: number) => {
    if (!width || !height) return;
    const { cx, cy, radius } = layout();
    cosSpin = Math.cos(spin * DEG);
    sinSpin = Math.sin(spin * DEG);
    cosTilt = Math.cos(tilt * DEG);
    sinTilt = Math.sin(tilt * DEG);

    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);

    // The sphere: a soft wash and a hairline rim
    const wash = context.createRadialGradient(cx, cy - radius * 0.35, radius * 0.1, cx, cy, radius);
    wash.addColorStop(0, ink.glow);
    wash.addColorStop(1, 'transparent');
    context.globalAlpha = 1;
    context.fillStyle = wash;
    context.beginPath();
    context.arc(cx, cy, radius, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = ink.rim;
    context.lineWidth = 1;
    context.stroke();

    // Land: one path per strength, the near side only
    const buckets: number[][] = Array.from({ length: BUCKETS }, () => []);
    for (const dot of dots) {
      const [x, y, z] = turn(dot);
      if (z <= 0) continue;
      const bucket = Math.min(BUCKETS - 1, Math.floor(z * BUCKETS));
      buckets[bucket].push(cx + x * radius, cy - y * radius);
    }
    context.fillStyle = ink.land;
    buckets.forEach((points, bucket) => {
      if (!points.length) return;
      context.globalAlpha = 0.18 + (0.82 * (bucket + 1)) / BUCKETS;
      context.beginPath();
      for (let index = 0; index < points.length; index += 2) {
        context.moveTo(points[index] + size.dot, points[index + 1]);
        context.arc(points[index], points[index + 1], size.dot, 0, Math.PI * 2);
      }
      context.fill();
    });

    // Arcs, then each one's glint; a lifted point shows if it is on the
    // near side or out past the rim
    const shown = (p: Vec) => p[2] > 0 || p[0] * p[0] + p[1] * p[1] > 1;
    const trace = (points: Vec[], from: number, to: number) => {
      let open = false;
      context.beginPath();
      for (let index = from; index <= to; index++) {
        const p = turn(points[index]);
        if (!shown(p)) {
          open = false;
          continue;
        }
        const x = cx + p[0] * radius;
        const y = cy - p[1] * radius;
        if (open) context.lineTo(x, y);
        else context.moveTo(x, y);
        open = true;
      }
      context.stroke();
    };

    context.strokeStyle = ink.arc;
    context.lineCap = 'round';
    arcs.forEach((points, index) => {
      context.globalAlpha = 0.45;
      context.lineWidth = 1;
      trace(points, 0, ARC_POINTS);
      if (still) return;
      // Glints take turns: each arc's starts a step after the last one's
      const cycle = GLINT_TIME * 1.5;
      const progress = ((time + (index * cycle) / arcs.length) % cycle) / GLINT_TIME;
      if (progress > 1 + GLINT_LENGTH) return;
      const head = Math.min(ARC_POINTS, Math.round(progress * ARC_POINTS));
      const tail = Math.max(0, Math.round((progress - GLINT_LENGTH) * ARC_POINTS));
      if (head <= tail) return;
      context.globalAlpha = 1;
      context.lineWidth = 2;
      trace(points, tail, head);
    });

    // Cities: an accent dot ringed in white, near side only
    context.globalAlpha = 1;
    context.fillStyle = ink.arc;
    context.strokeStyle = ink.ring;
    context.lineWidth = 1.5;
    cityVecs.forEach((city) => {
      const [x, y, z] = turn(city);
      if (z <= 0.05) return;
      context.beginPath();
      context.arc(cx + x * radius, cy - y * radius, size.node, 0, Math.PI * 2);
      context.fill();
      context.stroke();
    });

    // The studio's marker is HTML, moved to its spot and faded at the rim;
    // its label turns to the dot's left where the right would run out
    if (marker && homeVec) {
      const [x, y, z] = turn(homeVec);
      const left = cx + x * radius;
      marker.style.transform = `translate(${left}px, ${cy - y * radius}px)`;
      marker.style.opacity = String(clamp((z - 0.05) * 6, 0, 1));
      marker.toggleAttribute('data-flip', left + labelReach > width);
    }
  };

  const loop = (time: number) => {
    const elapsed = last ? Math.min(time - last, 64) / 1000 : 0;
    last = time;
    if (!dragging) {
      if (Math.abs(velocity) > 0.01) {
        spin += velocity;
        velocity *= THROW_DECAY;
      } else if (!still) {
        spin += AUTO_SPEED * elapsed;
      }
    }
    draw(time);
    frame = visible && (!still || dragging || Math.abs(velocity) > 0.01) ? requestAnimationFrame(loop) : 0;
  };

  const start = () => {
    if (frame) return;
    last = 0;
    frame = requestAnimationFrame(loop);
  };

  // Dragging spins it; up and down tip it a little
  let pointerX = 0;
  let pointerY = 0;
  canvas.addEventListener('pointerdown', (event) => {
    dragging = true;
    velocity = 0;
    pointerX = event.clientX;
    pointerY = event.clientY;
    canvas.setPointerCapture(event.pointerId);
    figure.dataset.dragging = '';
    start();
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const rate = (DRAG_RATE * 400) / Math.max(layout().radius * 2, 1);
    const dx = (event.clientX - pointerX) * rate;
    spin += dx;
    tilt = clamp(tilt + (event.clientY - pointerY) * rate * 0.5, ...TILT_RANGE);
    velocity = dx;
    pointerX = event.clientX;
    pointerY = event.clientY;
  });
  const release = () => {
    dragging = false;
    delete figure.dataset.dragging;
    start();
  };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
  }).observe(figure);
}

export function initDotGlobes(): void {
  document.querySelectorAll<HTMLElement>('[data-dot-globe]').forEach((figure) => {
    if (figure.dataset.dotGlobeReady) return;
    figure.dataset.dotGlobeReady = 'true';
    setupGlobe(figure);
  });
}
