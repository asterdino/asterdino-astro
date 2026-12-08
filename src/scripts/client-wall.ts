/**
 * Client logo wall: always moving, evenly (ported from the reference site's
 * trust section, using the Web Animations API instead of GSAP).
 *
 * Each slot rolls to a client that is not on the wall every 4.2 s (± 0.6 s),
 * from a random starting phase, so every slot changes equally often, the order
 * keeps reshuffling, and slots whose clocks meet roll together. A swap is one
 * coupled roll by the full slot height, like a reel turning: the incoming logo
 * pushes the outgoing one out, with a soft fade at the edges.
 *
 * Pauses off-screen and in background tabs; off with reduced motion (the first
 * logos simply stay).
 *
 * Markup: [data-client-wall] holds `.clients__slot` windows, each with one
 * logo; [data-client-pool] is a <template> with the remaining logos.
 */
import { prefersReducedMotion } from './utils';

const ROLL = 1100; // ms per swap
const EVERY = 4200; // ms from one roll of a slot to its next
const JITTER = 600; // ± ms, so the order keeps shuffling
const TICK = 100; // ms between clock checks while the wall is on screen
const EASE_ROLL = 'cubic-bezier(0.87, 0, 0.13, 1)'; // expo in-out
const EASE_FADE_OUT = 'cubic-bezier(0.55, 0, 1, 0.45)';
const EASE_FADE_IN = 'cubic-bezier(0, 0.55, 0.45, 1)';

export function initClientWall(): void {
  const wall = document.querySelector<HTMLElement>('[data-client-wall]');
  const template = document.querySelector<HTMLTemplateElement>('[data-client-pool]');
  if (!wall || !template || prefersReducedMotion()) return;

  const slots = Array.from(wall.querySelectorAll<HTMLElement>('.clients__slot'));
  const pool = Array.from(template.content.children).map((el) => el.cloneNode(true) as HTMLElement);
  if (!slots.length || !pool.length) return;

  const busy = new Set<HTMLElement>();
  const due = new Map<HTMLElement, number>(); // when each slot rolls next (performance.now ms)
  let visible = false;
  let timer = 0;

  /** One coupled roll: old and new logo move together by the full slot height. */
  const swap = (slot: HTMLElement) => {
    const current = slot.firstElementChild as HTMLElement | null;
    const next = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
    if (!current || !next) {
      if (next) pool.push(next);
      return;
    }

    busy.add(slot);
    const travel = slot.offsetHeight;
    slot.append(next);

    const roll = { duration: ROLL, easing: EASE_ROLL, fill: 'both' } as const;
    const out = current.animate(
      [{ transform: 'translateY(0)' }, { transform: `translateY(${-travel}px)` }],
      roll,
    );
    next.animate([{ transform: `translateY(${travel}px)` }, { transform: 'translateY(0)' }], roll);
    current.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: ROLL * 0.6,
      delay: ROLL * 0.35,
      easing: EASE_FADE_OUT,
      fill: 'both',
    });
    next.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: ROLL * 0.6,
      delay: 50,
      easing: EASE_FADE_IN,
      fill: 'both',
    });

    out.finished.then(() => {
      current.remove();
      // Both logos end at their natural state (in place, opaque), so the
      // finished animations can simply be dropped.
      current.getAnimations().forEach((animation) => animation.cancel());
      next.getAnimations().forEach((animation) => animation.cancel());
      pool.push(current);
      busy.delete(slot);
    });
  };

  const shown = (slot: HTMLElement) => slot.getClientRects().length > 0;
  const plan = (slot: HTMLElement, from: number) =>
    due.set(slot, from + EVERY + (Math.random() * 2 - 1) * JITTER);
  const restart = () => {
    const now = performance.now();
    slots.forEach((slot) => due.set(slot, now + 250 + Math.random() * EVERY));
  };

  const step = () => {
    const now = performance.now();
    slots.forEach((slot) => {
      if (busy.has(slot) || !shown(slot) || (due.get(slot) ?? 0) > now) return;
      if (!pool.length) {
        due.set(slot, now + 200); // every spare logo is mid-roll: try again shortly
        return;
      }
      plan(slot, now);
      swap(slot);
    });
  };

  const tick = () => {
    window.clearTimeout(timer);
    if (!visible || document.hidden) return;
    timer = window.setTimeout(() => {
      step();
      tick();
    }, TICK);
  };

  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !visible) restart(); // back on screen: fresh random phases
    visible = entry.isIntersecting;
    tick();
  }).observe(wall);

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) restart();
    tick();
  });
}
