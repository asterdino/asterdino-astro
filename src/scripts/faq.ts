/**
 * Smooth open/close for native <details> accordions, one item open at a time.
 *
 * Why it was jumpy before, and what this does instead:
 *  - The `name` attribute makes the browser close the other item instantly
 *    the moment a new one opens, cutting its exit animation. With JS running
 *    we drop `name` and close the others ourselves, animated.
 *  - The panel (.faq__answer) carries no padding, so its height really runs
 *    to zero; the padding lives on the inner wrapper.
 *  - Opening and closing share one duration and easing, so when one item
 *    swaps for another the list's total height barely moves.
 *  - Every animation starts from the panel's height on screen right now, so
 *    clicking mid-animation reverses smoothly instead of snapping.
 *
 * Timing comes from the motion tokens (--duration-slow, --ease-out).
 */
import { prefersReducedMotion, readToken } from './utils';

interface Panel {
  item: HTMLDetailsElement;
  panel: HTMLElement;
  inner: HTMLElement;
  animation?: Animation;
}

export function initFaq(): void {
  document.querySelectorAll<HTMLElement>('[data-faq]').forEach((list) => {
    // More than one section on a page may call this: set each list up once
    if (list.dataset.faqReady) return;
    list.dataset.faqReady = 'true';
    const panels: Panel[] = [];

    list.querySelectorAll<HTMLDetailsElement>('details').forEach((item) => {
      const summary = item.querySelector('summary');
      const panel = item.querySelector<HTMLElement>('summary + *');
      const inner = panel?.firstElementChild;
      if (!summary || !panel || !(inner instanceof HTMLElement)) return;

      item.removeAttribute('name');
      const entry: Panel = { item, panel, inner };
      panels.push(entry);

      summary.addEventListener('click', (event) => {
        event.preventDefault();
        const opening = !item.open || item.classList.contains('is-closing');
        if (opening) panels.filter((other) => other !== entry).forEach((other) => toggle(other, false));
        toggle(entry, opening);
      });
    });
  });
}

function toggle(entry: Panel, open: boolean): void {
  const { item, panel, inner } = entry;
  const isOpen = item.open && !item.classList.contains('is-closing');
  if (open === isOpen) return;

  if (prefersReducedMotion()) {
    entry.animation?.cancel();
    item.classList.remove('is-closing');
    item.open = open;
    return;
  }

  const duration = parseFloat(readToken('--duration-slow')) || 600;
  const easing = readToken('--ease-out') || 'ease-out';
  const rise = readToken('--space-2xs') || '0.5rem';

  // Where the panel is right now, mid-animation included
  const from = item.open ? panel.getBoundingClientRect().height : 0;
  const fromOpacity = item.open ? Number(getComputedStyle(inner).opacity) : 0;
  entry.animation?.cancel();
  inner.getAnimations().forEach((animation) => animation.cancel());

  item.classList.toggle('is-closing', !open);
  if (open) item.open = true;
  const to = open ? panel.scrollHeight : 0;

  // `forwards` holds the end height until onfinish tidies up, so a closing
  // panel never flashes back to full height for a frame
  const animation = panel.animate([{ height: `${from}px` }, { height: `${to}px` }], {
    duration,
    easing,
    fill: 'forwards',
  });
  entry.animation = animation;
  inner.animate(
    open
      ? [
          { opacity: fromOpacity, transform: `translateY(calc(-1 * ${rise}))` },
          { opacity: 1, transform: 'none' },
        ]
      : [{ opacity: fromOpacity }, { opacity: 0 }],
    // Text fades out quicker than the panel shrinks, so nothing is clipped
    { duration: open ? duration : duration / 2, easing, fill: 'both' },
  );

  animation.onfinish = () => {
    if (!open) {
      item.open = false;
      item.classList.remove('is-closing');
    }
    animation.cancel();
    entry.animation = undefined;
    inner.getAnimations().forEach((running) => running.cancel());
  };
}
