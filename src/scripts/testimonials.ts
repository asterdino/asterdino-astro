/**
 * Testimonials: a flat carousel (components/sections/Testimonials.astro).
 *
 * Arrows, keyboard, the counter and the progress line come from
 * scripts/carousel.ts; touch and trackpad scroll the row natively with
 * snapping, and a mouse can grab and throw it (scripts/carousel-drag.ts). This adds the card in front (the one snapped to the start): it
 * gets [data-front], which turns it brand blue.
 *
 * Markup: a [data-testimonials] root that is also a [data-carousel] root,
 * holding the [data-carousel-track] list of cards.
 */
import { initCarousels } from './carousel';
import { clamp } from './utils';

export function initTestimonials(): void {
  initCarousels();
  document.querySelectorAll<HTMLElement>('[data-testimonials]').forEach((root) => {
    if (root.dataset.testimonialsReady) return;
    root.dataset.testimonialsReady = 'true';
    setup(root);
  });
}

function setup(root: HTMLElement): void {
  const track = root.querySelector<HTMLElement>('[data-carousel-track]');
  if (!track) return;
  const cards = Array.from(track.children) as HTMLElement[];
  const count = cards.length;
  if (count === 0) return;

  let front = -1;

  /** Which card sits at the start of the row: scroll offset / card step */
  const update = () => {
    const step =
      count > 1 ? cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left : 0;
    const index = step > 0 ? clamp(Math.round(track.scrollLeft / step), 0, count - 1) : 0;
    if (index === front) return;
    front = index;
    cards.forEach((card, i) => card.toggleAttribute('data-front', i === index));
  };

  let frame = 0;
  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
  };
  track.addEventListener('scroll', schedule, { passive: true });
  new ResizeObserver(schedule).observe(track);
  update();
}
