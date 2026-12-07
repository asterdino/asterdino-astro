/**
 * Smooth open/close animation for native <details> accordions and
 * single-open behaviour (for browsers without `name` grouping support).
 */
import { prefersReducedMotion } from './utils';

const DURATION = 300;
const EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';

export function initFaq(): void {
  document.querySelectorAll<HTMLElement>('[data-faq]').forEach((list) => {
    const items = Array.from(list.querySelectorAll<HTMLDetailsElement>('details'));

    items.forEach((item) => {
      const summary = item.querySelector('summary');
      const content = item.querySelector<HTMLElement>('summary + *');
      if (!summary || !content) return;

      summary.addEventListener('click', (event) => {
        if (prefersReducedMotion()) return;
        event.preventDefault();

        if (item.open) {
          collapse(item, content);
        } else {
          items
            .filter((other) => other !== item && other.open)
            .forEach((other) => {
              const otherContent = other.querySelector<HTMLElement>('summary + *');
              if (otherContent) collapse(other, otherContent);
            });
          expand(item, content);
        }
      });
    });
  });
}

function expand(item: HTMLDetailsElement, content: HTMLElement): void {
  item.open = true;
  const height = content.scrollHeight;
  content.animate(
    [
      { height: '0px', opacity: 0 },
      { height: `${height}px`, opacity: 1 },
    ],
    { duration: DURATION, easing: EASING },
  );
}

function collapse(item: HTMLDetailsElement, content: HTMLElement): void {
  const height = content.scrollHeight;
  const animation = content.animate(
    [
      { height: `${height}px`, opacity: 1 },
      { height: '0px', opacity: 0 },
    ],
    { duration: DURATION, easing: EASING },
  );
  content.style.overflow = 'hidden';
  animation.onfinish = () => {
    item.open = false;
    content.style.overflow = '';
  };
}
