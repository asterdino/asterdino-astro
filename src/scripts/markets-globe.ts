/**
 * The markets globe (MarketsGlobe.astro).
 *
 * - The first time the globe scrolls into view it gets data-drawn: CSS draws
 *   the arcs out from Dhaka, pops the city nodes in and shows the region
 *   Tags. That happens once.
 * - Once the last arc lands, and while the globe is on screen, a glint runs
 *   out along a random arc every few seconds (data-run on its glint path);
 *   when it arrives, its city glows (data-glow on the node). Never the same
 *   arc twice in a row. Off screen, the glints stop.
 * Reduced motion, or no IntersectionObserver: drawn at once, no glints.
 *
 * The clocks: each [data-globe-clock] gets the time now in its zone, kept
 * to the minute, and its clock data-phase day or night (sun or moon); the
 * row ([data-globe-clocks]) shows once they are filled.
 */
import { prefersReducedMotion } from './utils';

/** The pause between glints, in ms: somewhere between these */
const GLINT_GAP_MIN = 1800;
const GLINT_GAP_MAX = 4200;
/** One minute, in ms */
const MINUTE = 60_000;
/** A clock shows the sun from this hour to that one, the moon otherwise */
const SUNRISE = 6;
const SUNSET = 18;
/** Starts the draw-in once this much of the globe shows */
const IN_VIEW = 0.35;

/** Restarts a CSS animation by toggling its attribute across a reflow */
const replay = (el: Element, attribute: string) => {
  el.removeAttribute(attribute);
  void el.getBoundingClientRect();
  el.setAttribute(attribute, '');
};

/** Fills each clock with the time in its zone, then again on every minute */
function initClocks(globe: HTMLElement): void {
  const row = globe.querySelector<HTMLElement>('[data-globe-clocks]');
  const clocks = Array.from(globe.querySelectorAll<HTMLTimeElement>('[data-globe-clock]'));
  if (!row || clocks.length === 0) return;

  const formats = clocks.map(
    (clock) =>
      new Intl.DateTimeFormat('en-US', {
        timeZone: clock.dataset.globeClock,
        hour: 'numeric',
        minute: '2-digit',
      }),
  );

  // The hour there, 0 to 23, for the sun or the moon
  const hours = clocks.map(
    (clock) =>
      new Intl.DateTimeFormat('en-US', {
        timeZone: clock.dataset.globeClock,
        hour: 'numeric',
        hourCycle: 'h23',
      }),
  );

  const tick = () => {
    const now = new Date();
    clocks.forEach((clock, index) => {
      clock.textContent = formats[index].format(now);
      const hour = Number(hours[index].format(now));
      const day = hour >= SUNRISE && hour < SUNSET;
      clock.closest('li')?.setAttribute('data-phase', day ? 'day' : 'night');
    });
    // The next tick lands just after the minute turns
    window.setTimeout(tick, MINUTE - (now.getTime() % MINUTE) + 50);
  };

  tick();
  row.hidden = false;
}

function initGlobe(globe: HTMLElement): void {
  try {
    initClocks(globe);
  } catch {
    // An unknown time zone: the row stays hidden
  }

  const arcs = Array.from(globe.querySelectorAll<SVGPathElement>('[data-globe-arc]'));
  const glints = Array.from(globe.querySelectorAll<SVGPathElement>('[data-globe-glint]'));
  const nodes = Array.from(globe.querySelectorAll<HTMLElement>('[data-globe-node]'));

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    globe.setAttribute('data-drawn', '');
    return;
  }

  let visible = false;
  let ready = false;
  let timer = 0;
  let last = -1;

  const schedule = () => {
    window.clearTimeout(timer);
    if (!visible || !ready || glints.length === 0) return;
    const gap = GLINT_GAP_MIN + Math.random() * (GLINT_GAP_MAX - GLINT_GAP_MIN);
    timer = window.setTimeout(glint, gap);
  };

  const glint = () => {
    let pick = Math.floor(Math.random() * glints.length);
    if (glints.length > 1 && pick === last) pick = (pick + 1) % glints.length;
    last = pick;
    replay(glints[pick], 'data-run');
    schedule();
  };

  // A glint has landed: its city glows
  glints.forEach((path, index) => {
    path.addEventListener('animationend', () => {
      path.removeAttribute('data-run');
      const node = nodes[index];
      if (node) replay(node, 'data-glow');
    });
  });
  nodes.forEach((node) => node.addEventListener('animationend', () => node.removeAttribute('data-glow')));

  // The arcs are in draw order, so the last one lands last
  const lastArc = arcs.at(-1);
  const onDrawn = () => {
    ready = true;
    schedule();
  };
  if (lastArc) {
    lastArc.addEventListener(
      'transitionend',
      (event) => {
        if ((event as TransitionEvent).propertyName === 'stroke-dashoffset') onDrawn();
      },
      { once: true },
    );
  }

  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !globe.hasAttribute('data-drawn')) {
        globe.setAttribute('data-drawn', '');
        if (!lastArc) onDrawn();
      }
      schedule();
    },
    { threshold: IN_VIEW },
  ).observe(globe);
}

export function initMarketsGlobe(): void {
  document.querySelectorAll<HTMLElement>('[data-globe]').forEach(initGlobe);
}
