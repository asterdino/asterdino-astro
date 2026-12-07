/**
 * Wires up every [data-carousel]: arrow buttons scroll one slide at a time
 * and are disabled at either end of the track.
 */
export function initCarousels(): void {
  document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((carousel) => {
    if (carousel.dataset.carouselReady) return;
    carousel.dataset.carouselReady = 'true';

    const track = carousel.querySelector<HTMLElement>('[data-carousel-track]');
    const prev = carousel.querySelector<HTMLButtonElement>('[data-carousel-prev]');
    const next = carousel.querySelector<HTMLButtonElement>('[data-carousel-next]');
    if (!track || !prev || !next) return;

    const slideStep = () => {
      const first = track.firstElementChild as HTMLElement | null;
      if (!first) return track.clientWidth;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return first.getBoundingClientRect().width + gap;
    };

    const updateButtons = () => {
      const maxScroll = track.scrollWidth - track.clientWidth - 2;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= maxScroll;
      const hideControls = track.scrollWidth <= track.clientWidth + 2;
      (prev.parentElement as HTMLElement).hidden = hideControls;
    };

    prev.addEventListener('click', () => track.scrollBy({ left: -slideStep() }));
    next.addEventListener('click', () => track.scrollBy({ left: slideStep() }));
    track.addEventListener('scroll', () => window.requestAnimationFrame(updateButtons), { passive: true });
    new ResizeObserver(updateButtons).observe(track);

    track.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        track.scrollBy({ left: slideStep() });
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        track.scrollBy({ left: -slideStep() });
      }
    });

    updateButtons();
  });
}
