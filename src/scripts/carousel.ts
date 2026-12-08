/**
 * Wires up every [data-carousel]: arrow buttons scroll one slide at a time
 * and are disabled at either end of the track.
 *
 * With a control line (components/ui/CarouselControls.astro) it also fills
 * in the [data-carousel-dot] of every card in view ([data-on]) and keeps the
 * [data-carousel-count] counter on "last card in view / all cards". The
 * controls hide when every card already fits.
 *
 * With a mouse the track can also be grabbed and thrown (carousel-drag.ts).
 */
import { twoDigits } from '../lib/text';
import { setupCarouselDrag } from './carousel-drag';

/** Share of a card that must be in view for it to count as seen */
const SEEN = 0.6;

export function initCarousels(): void {
  document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((carousel) => {
    if (carousel.dataset.carouselReady) return;
    carousel.dataset.carouselReady = 'true';

    const track = carousel.querySelector<HTMLElement>('[data-carousel-track]');
    const prev = carousel.querySelector<HTMLButtonElement>('[data-carousel-prev]');
    const next = carousel.querySelector<HTMLButtonElement>('[data-carousel-next]');
    if (!track || !prev || !next) return;

    const controls =
      carousel.querySelector<HTMLElement>('[data-carousel-controls]') ?? (prev.parentElement as HTMLElement);
    const counter = carousel.querySelector<HTMLElement>('[data-carousel-count]');
    const dots = Array.from(carousel.querySelectorAll<HTMLElement>('[data-carousel-dot]'));
    const slides = Array.from(track.children) as HTMLElement[];

    const slideStep = () => {
      const first = track.firstElementChild as HTMLElement | null;
      if (!first) return track.clientWidth;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return first.getBoundingClientRect().width + gap;
    };

    /** Which slides are at least SEEN in view; null while not laid out */
    const inView = () => {
      const view = track.getBoundingClientRect();
      if (view.width === 0) return null;
      return slides.map((slide) => {
        const box = slide.getBoundingClientRect();
        const shown = Math.min(box.right, view.right) - Math.max(box.left, view.left);
        return box.width > 0 && shown / box.width >= SEEN;
      });
    };

    const refreshDrag = setupCarouselDrag(track);

    const update = () => {
      refreshDrag();
      const maxScroll = track.scrollWidth - track.clientWidth - 2;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= maxScroll;
      controls.hidden = track.scrollWidth <= track.clientWidth + 2;

      const shown = inView();
      if (!shown) return;
      dots.forEach((dot, index) => dot.toggleAttribute('data-on', Boolean(shown[index])));
      const last = shown.lastIndexOf(true) + 1;
      if (counter && last > 0) {
        counter.textContent = `${twoDigits(last)} / ${twoDigits(slides.length)}`;
      }
    };

    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    prev.addEventListener('click', () => track.scrollBy({ left: -slideStep() }));
    next.addEventListener('click', () => track.scrollBy({ left: slideStep() }));
    track.addEventListener('scroll', schedule, { passive: true });
    new ResizeObserver(schedule).observe(track);

    track.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        track.scrollBy({ left: slideStep() });
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        track.scrollBy({ left: -slideStep() });
      }
    });

    update();
  });
}
