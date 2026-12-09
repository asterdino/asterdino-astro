/**
 * The water-filled back-to-top button (BackToTop.astro).
 *
 * - Shows once the page has scrolled a third of the screen's height.
 * - The water level follows the scroll progress, easing toward it so it
 *   rises and falls like liquid rather than jumping.
 * - Scrolling rocks the water like a glass moved gently: the surface is one
 *   soft curve that tips on a slow, lightly damped spring and swings back
 *   level in a few easy sways once the page stops. The pale back wave
 *   follows the front a beat late. The curve drifts a little with the
 *   scroll and swells slightly with its speed.
 * - Hovering the button gives the water a small nudge.
 * Each wave is a clip-path: path() over a full-size layer, redrawn per frame
 * only while the water is moving. With reduced motion the level is set
 * directly and nothing sloshes.
 */
import { clamp, prefersReducedMotion } from './utils';

/** Height of the surface's curve, as a share of the button's size */
const REST_AMPLITUDE = 0.025;
const STIRRED_AMPLITUDE = 0.05;
/** Waves across the button: under one, so the surface is a single soft curve */
const FRONT_WAVES = 0.55;
const BACK_WAVES = 0.45;
/** Points drawn along each wave */
const STEPS = 20;

/** Per-frame physics, at 60fps */
const LEVEL_EASE = 0.08;
const ENERGY_PER_PX = 0.004;
const ENERGY_DECAY = 0.97;
const PHASE_PER_PX = 0.004;
/** Most a single scroll event moves the curve along */
const PHASE_STEP_MAX = 0.08;
/** The sway: a slow spring (about a second per swing) that loses a little each frame */
const TILT_PER_PX = 0.0006;
const TILT_MAX = 0.18;
/** Caps the push one scroll event gives, so a jump (an anchor link) sways no harder */
const TILT_SPEED_MAX = 0.012;
const TILT_STIFFNESS = 0.009;
const TILT_DAMPING = 0.965;
/** How quickly the back wave catches up with the front's tilt */
const BACK_LAG = 0.12;
const SETTLED = 0.0005;

export function initBackToTop(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-back-to-top]');
  const front = button?.querySelector<HTMLElement>('[data-back-to-top-wave="front"]');
  const back = button?.querySelector<HTMLElement>('[data-back-to-top-wave="back"]');
  if (!button || !front || !back) return;

  const reduced = prefersReducedMotion();
  let size = button.offsetWidth;
  let threshold = 0;

  let target = 0;
  let level = 0;
  let energy = 0;
  let phase = 0;
  let tilt = 0;
  let tiltVelocity = 0;
  let backTilt = 0;
  let lastY = window.scrollY;
  let lastTime = 0;
  let frame = 0;

  const measure = () => {
    size = button.offsetWidth;
    threshold = window.innerHeight / 3;
  };

  const progress = () => {
    const room = document.documentElement.scrollHeight - window.innerHeight;
    return room > 0 ? clamp(window.scrollY / room, 0, 1) : 0;
  };

  /** The water shape below one wave, as a CSS path */
  const wave = (count: number, offset: number, lift: number, slope: number): string => {
    const amplitude = size * (REST_AMPLITUDE + (STIRRED_AMPLITUDE - REST_AMPLITUDE) * energy);
    // Empty sits just under the rim, full just over it, waves included
    const surface = (size + amplitude * 2) * (1 - level) - amplitude + lift;
    const k = (Math.PI * 2 * count) / size;
    let d = '';
    for (let i = 0; i <= STEPS; i += 1) {
      const x = (size * i) / STEPS;
      const y = surface + Math.sin(k * x + phase + offset) * amplitude + slope * (x - size / 2);
      d += `${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)} `;
    }
    return `path("${d}L${size} ${size} L0 ${size} Z")`;
  };

  const draw = () => {
    front.style.clipPath = wave(FRONT_WAVES, 0, 0, tilt);
    // The back wave sits a touch higher, its curve and sway out of step
    back.style.clipPath = wave(BACK_WAVES, Math.PI * 0.6, -size * 0.05, backTilt);
  };

  const step = (time: number) => {
    const dt = lastTime ? clamp((time - lastTime) / (1000 / 60), 0.5, 3) : 1;
    lastTime = time;

    level += (target - level) * (1 - Math.pow(1 - LEVEL_EASE, dt));
    energy *= Math.pow(ENERGY_DECAY, dt);
    tiltVelocity += -tilt * TILT_STIFFNESS * dt;
    tiltVelocity *= Math.pow(TILT_DAMPING, dt);
    tilt = clamp(tilt + tiltVelocity * dt, -TILT_MAX, TILT_MAX);
    backTilt += (tilt - backTilt) * (1 - Math.pow(1 - BACK_LAG, dt));
    draw();

    const settled =
      Math.abs(target - level) < SETTLED &&
      energy < SETTLED &&
      Math.abs(tilt) < SETTLED &&
      Math.abs(backTilt) < SETTLED &&
      Math.abs(tiltVelocity) < SETTLED;
    if (settled) {
      level = target;
      energy = 0;
      tilt = 0;
      backTilt = 0;
      tiltVelocity = 0;
      draw();
      frame = 0;
      lastTime = 0;
      return;
    }
    frame = requestAnimationFrame(step);
  };

  const stir = () => {
    if (reduced) {
      level = target;
      draw();
      return;
    }
    if (!frame) frame = requestAnimationFrame(step);
  };

  const onScroll = () => {
    const y = window.scrollY;
    const dy = y - lastY;
    lastY = y;

    button.toggleAttribute('data-visible', y > threshold);
    target = progress();

    if (!reduced) {
      energy = clamp(energy + Math.abs(dy) * ENERGY_PER_PX, 0, 1);
      phase += clamp(dy * PHASE_PER_PX, -PHASE_STEP_MAX, PHASE_STEP_MAX);
      // Scrolling down carries the glass up, so the water lags and tips back
      tiltVelocity = clamp(tiltVelocity - dy * TILT_PER_PX, -TILT_SPEED_MAX, TILT_SPEED_MAX);
    }
    stir();
  };

  button.addEventListener('click', () => {
    // base.css makes this smooth, or instant with reduced motion
    window.scrollTo({ top: 0 });
    document.getElementById('main')?.focus({ preventScroll: true });
  });

  button.addEventListener('pointerenter', () => {
    if (reduced) return;
    energy = clamp(energy + 0.3, 0, 1);
    tiltVelocity = clamp(tiltVelocity + TILT_SPEED_MAX * 0.6, -TILT_SPEED_MAX, TILT_SPEED_MAX);
    stir();
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    measure();
    onScroll();
  });

  measure();
  level = target = progress();
  button.toggleAttribute('data-visible', window.scrollY > threshold);
  draw();
}
