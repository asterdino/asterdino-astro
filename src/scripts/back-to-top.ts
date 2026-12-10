/**
 * The water-filled back-to-top button (BackToTop.astro).
 *
 * - Shows once the page has scrolled a third of the screen's height.
 * - The water level chases the scroll progress on a loose spring: it
 *   overshoots, sloshes back and forth and, at the foot of the page, splashes
 *   over the brim and falls back before it settles.
 * - The surface is two sine waves on top of each other. They always ripple a
 *   little while the button shows, and rise with the level's speed; a faint
 *   white crest traces the surface while it moves.
 * - data-filled once the water is about half way up, so the arrow turns white.
 * The water is one SVG path in a 100 × 100 box, redrawn each frame while the
 * button shows or the water moves. With reduced motion the level is set
 * directly, flat.
 */
import { clamp, prefersReducedMotion } from './utils';

/** The SVG's box: 0–100 both ways */
const BOX = 100;
/** Points drawn along the surface */
const STEPS = 16;

/** Per-frame physics, at 60fps */
const SPRING = 0.16;
const DAMPING = 0.8;
/** The water may splash this far over the brim; it rebounds this hard */
const BRIM = 1.12;
const REBOUND = -0.3;
/** Ripple height (in box units): a little at rest, more with speed, capped */
const REST_AMPLITUDE = 0.5;
const AMPLITUDE_PER_SPEED = 200;
const AMPLITUDE_MAX = 8;
/** How far along the ripples run each frame, at rest and per unit of speed */
const DRIFT = 0.045;
const DRIFT_PER_SPEED = 1.1;
/** The crest's strongest opacity, reached at the tallest ripple */
const CREST_OPACITY = 0.55;
/** Water this far up (of the box) turns the arrow white */
const FILLED = 0.46;
const SETTLED = 0.0008;

export function initBackToTop(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-back-to-top]');
  const water = button?.querySelector<SVGPathElement>('[data-back-to-top-water]');
  const crest = button?.querySelector<SVGPathElement>('[data-back-to-top-crest]');
  if (!button || !water || !crest) return;

  const reduced = prefersReducedMotion();
  let threshold = 0;
  let visible = false;

  let target = 0;
  let level = 0;
  let velocity = 0;
  let phase = 0;
  let lastTime = 0;
  let frame = 0;

  const progress = () => {
    const room = document.documentElement.scrollHeight - window.innerHeight;
    return room > 0 ? clamp(window.scrollY / room, 0, 1) : 0;
  };

  /** The surface as path data, left to right; `closed` adds the water below it */
  const surface = (fill: number, amplitude: number, closed: boolean): string => {
    const base = BOX - fill * BOX;
    let d = '';
    for (let i = 0; i <= STEPS; i += 1) {
      const x = (i / STEPS) * BOX;
      const angle = (i / STEPS) * Math.PI * 2;
      const y =
        base +
        Math.sin(angle * 1.5 + phase) * amplitude +
        Math.sin(angle * 3.1 + phase * 1.6) * amplitude * 0.45;
      d += `${i === 0 ? 'M' : ' L'}${x.toFixed(2)} ${y.toFixed(2)}`;
    }
    return closed ? `${d} L${BOX} ${BOX} L0 ${BOX} Z` : d;
  };

  const draw = (fill: number, amplitude: number) => {
    water.setAttribute('d', surface(fill, amplitude, true));
    if (fill > 0.03 && amplitude > 0.25) {
      crest.setAttribute('d', surface(fill, amplitude, false));
      crest.style.opacity = Math.min(CREST_OPACITY, (amplitude / AMPLITUDE_MAX) * CREST_OPACITY).toFixed(2);
    } else {
      crest.style.opacity = '0';
    }
    button.toggleAttribute('data-filled', fill > FILLED);
  };

  const step = (time: number) => {
    const dt = lastTime ? Math.min(time - lastTime, 40) / (1000 / 60) : 1;
    lastTime = time;

    velocity = (velocity + (target - level) * SPRING) * Math.pow(DAMPING, dt);
    level += velocity * dt;
    if (level < 0) {
      level = 0;
      if (velocity < 0) velocity *= REBOUND;
    }
    if (level > BRIM) {
      level = BRIM;
      velocity *= REBOUND;
    }

    const speed = Math.abs(velocity);
    const fill = clamp(level, 0, 1);
    const amplitude =
      Math.min(AMPLITUDE_MAX, speed * AMPLITUDE_PER_SPEED) + (fill > 0.04 ? REST_AMPLITUDE : 0);
    phase += (DRIFT + speed * DRIFT_PER_SPEED) * dt;
    draw(fill, amplitude);

    // Keep rippling while the button shows; stop once hidden and still
    if (visible || Math.abs(target - level) > SETTLED || speed > SETTLED) {
      frame = requestAnimationFrame(step);
    } else {
      frame = 0;
      lastTime = 0;
    }
  };

  const stir = () => {
    if (reduced) {
      level = target;
      draw(level, 0);
      return;
    }
    if (!frame) frame = requestAnimationFrame(step);
  };

  const onScroll = () => {
    visible = window.scrollY > threshold;
    button.toggleAttribute('data-visible', visible);
    target = progress();
    stir();
  };

  button.addEventListener('click', () => {
    // base.css makes this smooth, or instant with reduced motion
    window.scrollTo({ top: 0 });
    document.getElementById('main')?.focus({ preventScroll: true });
  });

  // Hovering gives the water a small nudge
  button.addEventListener('pointerenter', () => {
    if (reduced) return;
    velocity += 0.01;
    stir();
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    threshold = window.innerHeight / 3;
    onScroll();
  });

  threshold = window.innerHeight / 3;
  level = target = progress();
  onScroll();
  draw(level, 0);
}
