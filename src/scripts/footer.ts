/**
 * Footer behaviour (Footer.astro).
 *
 * Always on:
 *   - "Back to top": scrolls to the top and moves focus to <main>
 *
 * Motion (skipped with reduced motion; runs only while the footer is near the
 * viewport), ported from the reference site's GSAP version to plain rAF and
 * the Web Animations API:
 *   - The giant wordmark (GlowWordmark.astro): its letters rise one after
 *     another as the page reaches the bottom, tied to the scroll and gently
 *     smoothed. Both copies (sharp + smeared) move together.
 *   - The dino's eye stays shut while they rise. Once the page is at the very
 *     bottom it opens slowly, the lids parting from the middle, then blinks
 *     every few seconds. Scrolling back up shuts it again.
 * Without JS everything simply sits in place with the eye open.
 */
import { clamp, prefersReducedMotion } from './utils';

/* Letters: how far each starts below its place (logo units, the logo is ~220
   tall, so it starts fully out of sight), how long each one's rise takes and
   how much later each next letter starts, as shares of the scroll range */
const RISE = 240;
const LETTER = 0.5;
const STAGGER = 0.05;
/* Scroll smoothing: time constant (ms) of the catch-up */
const SMOOTH = 200;
/* The eye opens once the wordmark's bottom is within this many px of the
   viewport's bottom, after OPEN_DELAY ms */
const AT_BOTTOM = 4;
const OPEN_DELAY = 500;

/* Easings, matching the reference (GSAP power curves) */
const EASE_POWER1_OUT = 'cubic-bezier(0.25, 0.46, 0.45, 0.94)';
const EASE_POWER2_IN_OUT = 'cubic-bezier(0.65, 0, 0.35, 1)';
const EASE_POWER2_IN = 'cubic-bezier(0.32, 0, 0.67, 0)';
const EASE_POWER2_OUT = 'cubic-bezier(0.33, 1, 0.68, 1)';
const powerOut3 = (x: number) => 1 - (1 - x) ** 3;

/* Eye timings (ms): a slit first, then the slow opening, then a blink every
   BLINK_EVERY (close BLINK_CLOSE, open BLINK_OPEN) */
const SLIT = 350;
const OPEN = 1400;
const BLINK_EVERY = 2600;
const BLINK_CLOSE = 160;
const BLINK_OPEN = 240;
const SLIT_SCALE = 0.12;
const BLINK_SCALE = 0.08;

export function initFooter(): void {
  const root = document.querySelector<HTMLElement>('[data-footer]');
  if (!root) return;
  setupBackToTop(root);
  if (!prefersReducedMotion()) setupMark(root);
}

function setupBackToTop(root: HTMLElement): void {
  const link = root.querySelector<HTMLAnchorElement>('[data-footer-top]');
  link?.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    document.getElementById('main')?.focus({ preventScroll: true });
  });
}

function setupMark(root: HTMLElement): void {
  const mark = root.querySelector<HTMLElement>('[data-footer-mark]');
  if (!mark) return;

  const copies = Array.from(mark.querySelectorAll<SVGSVGElement>('.gmark__logo'));
  const perCopy = copies[0]?.querySelectorAll('.gmark__letter').length ?? 0;
  const letters = copies.flatMap((copy) =>
    Array.from(copy.querySelectorAll<SVGPathElement>('.gmark__letter')),
  );
  const eye = mark.querySelector<SVGPathElement>('.gmark__eye');
  if (!perCopy) return;

  const span = LETTER + STAGGER * (perCopy - 1);

  /* Letters ---------------------------------------------------------------- */
  let shown = 0; // smoothed progress
  let target = 0;
  let frame = 0;
  let last = 0;

  const measure = () => {
    const rect = mark.getBoundingClientRect();
    target = clamp((window.innerHeight - rect.top) / rect.height, 0, 1);
    return rect;
  };

  const paint = () => {
    const time = shown * span;
    letters.forEach((letter, index) => {
      const local = clamp((time - (index % perCopy) * STAGGER) / LETTER, 0, 1);
      letter.style.transform = `translateY(${RISE * (1 - powerOut3(local))}px)`;
    });
  };

  const step = (now: number) => {
    const dt = last ? now - last : 16;
    last = now;
    shown += (target - shown) * (1 - Math.exp(-dt / SMOOTH));
    if (Math.abs(target - shown) < 0.0005) shown = target;
    paint();
    frame = shown === target ? 0 : requestAnimationFrame(step);
    if (!frame) last = 0;
  };

  const kick = () => {
    if (!frame) frame = requestAnimationFrame(step);
  };

  /* Eye -------------------------------------------------------------------- */
  let eyeOpen = false;
  let eyeTimers: number[] = [];
  const stopEye = () => {
    eyeTimers.forEach(window.clearTimeout);
    eyeTimers = [];
    eye?.getAnimations().forEach((animation) => animation.cancel());
  };

  const shutEye = () => {
    stopEye();
    if (!eye) return;
    eye.style.opacity = '0';
    eye.style.transform = 'scaleY(0)';
  };

  const openEye = () => {
    stopEye();
    if (!eye) return;
    const hold = { fill: 'forwards' } as const;
    const slit = eye.animate(
      [
        { opacity: 0, transform: 'scaleY(0)' },
        { opacity: 1, transform: `scaleY(${SLIT_SCALE})` },
      ],
      { duration: SLIT, delay: OPEN_DELAY, easing: EASE_POWER1_OUT, ...hold },
    );
    slit.finished
      .then(() => {
        eye.style.opacity = '1';
        return eye.animate([{ transform: `scaleY(${SLIT_SCALE})` }, { transform: 'scaleY(1)' }], {
          duration: OPEN,
          easing: EASE_POWER2_IN_OUT,
          ...hold,
        }).finished;
      })
      .then(() => {
        eye.style.transform = 'scaleY(1)';
        eye.getAnimations().forEach((animation) => animation.cancel());
        const period = BLINK_EVERY + BLINK_CLOSE + BLINK_OPEN;
        eye.animate(
          [
            { transform: 'scaleY(1)', offset: 0 },
            { transform: 'scaleY(1)', offset: BLINK_EVERY / period, easing: EASE_POWER2_IN },
            {
              transform: `scaleY(${BLINK_SCALE})`,
              offset: (BLINK_EVERY + BLINK_CLOSE) / period,
              easing: EASE_POWER2_OUT,
            },
            { transform: 'scaleY(1)', offset: 1 },
          ],
          { duration: period, iterations: Infinity },
        );
      })
      .catch(() => {
        /* cancelled by shutEye: nothing to do */
      });
  };

  const checkEye = (rect: DOMRect) => {
    const atBottom = rect.bottom <= window.innerHeight + AT_BOTTOM;
    if (atBottom === eyeOpen) return;
    eyeOpen = atBottom;
    if (atBottom) openEye();
    else shutEye();
  };

  /* Wiring ----------------------------------------------------------------- */
  const onScroll = () => {
    checkEye(measure());
    kick();
  };

  shutEye();
  measure();
  shown = target;
  paint();

  let listening = false;
  new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !listening) {
        listening = true;
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        onScroll();
      } else if (!entry.isIntersecting && listening) {
        listening = false;
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        onScroll(); // settle the letters at their hidden start
      }
    },
    { rootMargin: '0px 0px 50% 0px' },
  ).observe(mark);
}
