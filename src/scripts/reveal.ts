/**
 * Scroll reveal: adds `.is-revealed` to `[data-reveal]` elements once they
 * enter the viewport. Siblings inside a `[data-reveal-group]` are staggered.
 * While scrolling, an element waits until it is a little way up the screen;
 * anything already on screen when the page loads, even just its top edge,
 * reveals straight away instead of waiting for the first scroll.
 * Styles live in utilities.css.
 */
const STAGGER_MS = 80;

export function initReveal(root: ParentNode = document): void {
  const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (targets.length === 0) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  // Stagger children of reveal groups.
  root.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
    Array.from(group.querySelectorAll<HTMLElement>(':scope > [data-reveal]')).forEach((child, index) => {
      if (!child.style.getPropertyValue('--reveal-delay')) {
        child.style.setProperty('--reveal-delay', `${index * STAGGER_MS}ms`);
      }
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
  );

  // First look only: reveal what is on screen at load, by the full viewport
  const onLoad = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-revealed');
      observer.unobserve(entry.target);
    }
    onLoad.disconnect();
  });

  targets.forEach((el) => {
    onLoad.observe(el);
    observer.observe(el);
  });
}
