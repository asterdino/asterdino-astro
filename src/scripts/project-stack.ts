/**
 * Scroll-linked depth for the sticky project deck.
 *
 * For every card we measure how far the *next* cards have travelled towards
 * their pinned position (0 → 1 each). A card's depth is the sum of the
 * progress of all cards above it in the deck; CSS turns `--stack-depth` into
 * scale and dimming (see Projects.astro).
 */
import { clamp, prefersReducedMotion } from './utils';

export function initProjectStack(): void {
  const stack = document.querySelector<HTMLElement>('[data-project-stack]');
  if (!stack || prefersReducedMotion()) return;

  const cards = Array.from(stack.querySelectorAll<HTMLElement>('[data-project-card]'));
  if (cards.length < 2) return;

  let active = false;
  let ticking = false;

  const update = () => {
    ticking = false;
    const isSticky = getComputedStyle(cards[0]!).position === 'sticky';

    const arrival = cards.map((card) => {
      if (!isSticky) return 0;
      const pinnedTop = parseFloat(getComputedStyle(card).top) || 0;
      const rect = card.getBoundingClientRect();
      const travel = rect.height || window.innerHeight;
      return clamp(1 - (rect.top - pinnedTop) / travel, 0, 1);
    });

    cards.forEach((card, index) => {
      const depth = arrival.slice(index + 1).reduce((sum, value) => sum + value, 0);
      card.style.setProperty('--stack-depth', depth.toFixed(3));
    });
  };

  const requestUpdate = () => {
    if (!active || ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  };

  new IntersectionObserver(
    ([entry]) => {
      active = Boolean(entry?.isIntersecting);
      if (active) requestUpdate();
    },
    { rootMargin: '20% 0px' },
  ).observe(stack);

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
}
