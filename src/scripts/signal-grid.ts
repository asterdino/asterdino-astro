/**
 * Signal grid spotlight: while a fine pointer moves over the grid's section,
 * the accent copy of the grid is revealed around it (`--signal-x/y`,
 * `.is-lit`). Touch devices and reduced-motion users keep the static grid.
 */
export function initSignalGrid(): void {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll<HTMLElement>('[data-signal-grid]').forEach((grid) => {
    const host = grid.parentElement;
    if (!host || grid.dataset.signalReady) return;
    grid.dataset.signalReady = 'true';

    let frame = 0;

    host.addEventListener('pointermove', (event) => {
      if (!finePointer.matches || reduceMotion.matches) return;

      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const bounds = grid.getBoundingClientRect();
        grid.style.setProperty('--signal-x', `${event.clientX - bounds.left}px`);
        grid.style.setProperty('--signal-y', `${event.clientY - bounds.top}px`);
        grid.classList.add('is-lit');
      });
    });

    host.addEventListener('pointerleave', () => {
      window.cancelAnimationFrame(frame);
      grid.classList.remove('is-lit');
    });
  });
}
