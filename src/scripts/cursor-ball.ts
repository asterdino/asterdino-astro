/**
 * The cursor ball (CursorBall.astro).
 *
 * - Follows the pointer on a soft, slightly bouncy spring, so it trails it,
 *   overshoots a touch and wobbles as it settles, then stops drawing.
 * - Sets --cursor-ball-motion (stretch) and --cursor-ball-angle (direction)
 *   from its speed, so it stretches along its path while it moves.
 * - data-idle once the pointer has been still for a moment (the ball hops on
 *   the tip, or the ring breathes); data-ripple restarts the click ripple.
 * - data-hover over links and buttons, data-text over text fields,
 *   data-pressed while a button is held, data-surface for the surface under
 *   the pointer (so it turns white on the blue hero).
 * - Hides when the pointer leaves the window.
 * - Carried across pages: leaving, it notes where it was; the next page,
 *   loaded within a few seconds, shows it there straight away rather than
 *   waiting for the pointer to move.
 * Only for a mouse or trackpad (hover: hover, pointer: fine), and never with
 * reduced motion.
 */
import { clamp, prefersReducedMotion } from './utils';

/** Spring pull and damping per frame, at 60fps: a little under critical, for a soft wobble */
const STIFFNESS = 0.12;
const DAMPING = 0.5;
const SETTLED = 0.1;
/** Stretch per px/frame of speed, and the most it stretches */
const STRETCH_PER_SPEED = 0.018;
const MAX_STRETCH = 0.45;
/** Below this speed (px/frame) the direction is left alone, so it doesn't jitter */
const MIN_TURN_SPEED = 0.5;
/** Still this long (ms) before the idle hop starts */
const IDLE_DELAY = 2000;
/** Where the ball was on the last page, and how long (ms) that note stays good */
const CARRY_KEY = 'cursor-ball';
const CARRY_FOR = 5000;

const INTERACTIVE = 'a[href], button, [role="button"], label, select, summary, [data-cursor-hover]';
const TEXT_FIELD =
  'textarea, [contenteditable="true"], input:not([type="radio"], [type="checkbox"], [type="button"], [type="submit"], [type="range"], [type="file"])';

export function initCursorBall(): void {
  const root = document.querySelector<HTMLElement>('[data-cursor-ball]');
  if (!root) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || prefersReducedMotion()) {
    root.remove();
    return;
  }

  let x = 0;
  let y = 0;
  let vx = 0;
  let vy = 0;
  let pointerX = 0;
  let pointerY = 0;
  let frame = 0;
  let lastTime = 0;
  let started = false;
  let idleTimer = 0;

  const place = () => {
    root.style.translate = `${x}px ${y}px`;
    const speed = Math.hypot(vx, vy);
    root.style.setProperty(
      '--cursor-ball-motion',
      String(1 + clamp(speed * STRETCH_PER_SPEED, 0, MAX_STRETCH)),
    );
    if (speed > MIN_TURN_SPEED) root.style.setProperty('--cursor-ball-angle', `${Math.atan2(vy, vx)}rad`);
  };

  /** The surface under the pointer: the nearest data-surface host */
  const readSurface = () => {
    for (const el of document.elementsFromPoint(pointerX, pointerY)) {
      if (el === root || root.contains(el)) continue;
      const host = el.closest<HTMLElement>('[data-surface]');
      if (host) return host.dataset.surface ?? 'light';
    }
    return 'light';
  };

  const step = (time: number) => {
    // Frames elapsed at 60fps, integrated a frame at a time so the spring stays stable
    let frames = lastTime ? Math.min((time - lastTime) / (1000 / 60), 4) : 1;
    lastTime = time;
    while (frames > 0) {
      const dt = Math.min(frames, 1);
      vx += (STIFFNESS * (pointerX - x) - DAMPING * vx) * dt;
      vy += (STIFFNESS * (pointerY - y) - DAMPING * vy) * dt;
      x += vx * dt;
      y += vy * dt;
      frames -= dt;
    }

    const settled =
      Math.abs(pointerX - x) < SETTLED &&
      Math.abs(pointerY - y) < SETTLED &&
      Math.abs(vx) < SETTLED &&
      Math.abs(vy) < SETTLED;
    if (settled) {
      x = pointerX;
      y = pointerY;
      vx = 0;
      vy = 0;
      place();
      frame = 0;
      lastTime = 0;
      return;
    }
    place();
    frame = requestAnimationFrame(step);
  };

  const follow = () => {
    if (!frame) frame = requestAnimationFrame(step);
  };

  /** Restarts the idle countdown: the hop stops and starts again once the pointer rests */
  const wake = () => {
    root.removeAttribute('data-idle');
    window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(() => root.setAttribute('data-idle', ''), IDLE_DELAY);
  };

  const update = (target: EventTarget | null) => {
    const el = target instanceof Element ? target : null;
    root.toggleAttribute('data-text', Boolean(el?.closest(TEXT_FIELD)));
    root.toggleAttribute('data-hover', Boolean(el?.closest(INTERACTIVE)));
    root.dataset.surface = readSurface();
  };

  /** Starts the ball where it was on the page the visitor just left */
  const carryIn = () => {
    const saved = sessionStorage.getItem(CARRY_KEY);
    sessionStorage.removeItem(CARRY_KEY);
    if (!saved) return;
    const note = JSON.parse(saved) as { x: number; y: number; at: number };
    if (Date.now() - note.at > CARRY_FOR) return;
    started = true;
    pointerX = x = note.x;
    pointerY = y = note.y;
    place();
    root.setAttribute('data-active', '');
    update(document.elementFromPoint(x, y));
    wake();
  };

  document.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse') return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!started) {
        // First move: start on the pointer rather than gliding in from the corner
        started = true;
        x = pointerX;
        y = pointerY;
        place();
      }
      root.setAttribute('data-active', '');
      update(event.target);
      wake();
      follow();
    },
    { passive: true },
  );

  // Scrolling moves the page under a still pointer
  window.addEventListener(
    'scroll',
    () => {
      if (started) update(document.elementFromPoint(pointerX, pointerY));
    },
    { passive: true },
  );

  document.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse') return;
    root.setAttribute('data-pressed', '');
    wake();
    // Restart the ripple, even mid-way through the last one
    root.removeAttribute('data-ripple');
    void root.offsetWidth;
    root.setAttribute('data-ripple', '');
  });
  document.addEventListener('pointerup', () => root.removeAttribute('data-pressed'));
  root.addEventListener('animationend', (event) => {
    if (event.animationName.includes('cursor-ball-ripple')) root.removeAttribute('data-ripple');
  });
  document.addEventListener('mouseout', (event) => {
    if (!event.relatedTarget) root.removeAttribute('data-active');
  });
  window.addEventListener('blur', () => root.removeAttribute('data-active'));

  window.addEventListener('pagehide', () => {
    if (!root.hasAttribute('data-active')) return;
    sessionStorage.setItem(CARRY_KEY, JSON.stringify({ x: pointerX, y: pointerY, at: Date.now() }));
  });
  carryIn();
}
