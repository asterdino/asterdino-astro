/**
 * The services hero's layer stack (components/services/ServiceStack.astro).
 *
 * CSS does the drawing and the moving; this only sets [data-open]:
 *  - a mouse opens it by hovering the object and closes it by leaving the
 *    visual; hovering a card opens it too and lights that card's plate and
 *    line (.is-lit on everything with its data-stack-index);
 *  - touch and keyboard toggle it with the button over the object, and it
 *    closes when focus or a tap goes elsewhere, or on Escape.
 * On phones the cards unfold under the object, so once it has opened the
 * page scrolls to show it whole, moving the hero's text up out of the way.
 * It also tilts the stack a little towards the mouse (--stack-pointer-x/-y)
 * and holds the orbit beads (SMIL) still while it is open, off screen, in a
 * hidden tab or with reduced motion asked for.
 *
 * Markup: [data-service-stack] holding [data-stack-core], [data-stack-deck], the cards
 * ([data-stack-card]), and the bead groups inside an <svg>.
 */
import { prefersReducedMotion } from './utils';

/** Phones list the cards under the object; opening scrolls them into view */
const PHONE = '(max-width: 767px)';

export function initServiceStacks(): void {
  document.querySelectorAll<HTMLElement>('[data-service-stack]').forEach((stack) => {
    if (stack.dataset.stackReady) return;
    stack.dataset.stackReady = 'true';

    const core = stack.querySelector<HTMLButtonElement>('[data-stack-core]');
    const art = stack.querySelector<SVGSVGElement>('svg');
    if (!core || !art) return;

    const deck = stack.querySelector<HTMLElement>('[data-stack-deck]');
    deck?.addEventListener('transitionend', (event) => {
      if (event.target === deck && event.propertyName === 'grid-template-rows') reveal();
    });

    const cards = Array.from(stack.querySelectorAll<HTMLElement>('[data-stack-card]'));
    const indexed = Array.from(stack.querySelectorAll<Element>('[data-stack-index]'));
    const reduce = prefersReducedMotion();
    let open = false;
    let onScreen = true;
    let pointerType = 'mouse';

    const syncBeads = () => {
      if (reduce || open || !onScreen || document.hidden) art.pauseAnimations();
      else art.unpauseAnimations();
    };

    const setOpen = (next: boolean) => {
      if (next === open) return;
      open = next;
      stack.dataset.open = String(open);
      core.setAttribute('aria-expanded', String(open));
      if (!open) light(null);
      syncBeads();
      if (open && reduce && window.matchMedia(PHONE).matches) requestAnimationFrame(reveal);
    };

    /* Once the list has unfolded, so the whole of it is measured */
    const reveal = () => {
      if (open) stack.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
    };

    const light = (index: string | null) => {
      indexed.forEach((element) => {
        element.classList.toggle(
          'is-lit',
          index !== null && element.getAttribute('data-stack-index') === index,
        );
      });
    };

    /* Mouse ------------------------------------------------------------------ */
    core.addEventListener('pointerdown', (event) => {
      pointerType = event.pointerType;
    });

    core.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') setOpen(true);
    });

    stack.addEventListener('pointermove', (event) => {
      if (reduce || event.pointerType !== 'mouse') return;
      const box = stack.getBoundingClientRect();
      stack.style.setProperty(
        '--stack-pointer-x',
        (((event.clientX - box.left) / box.width - 0.5) * 2).toFixed(3),
      );
      stack.style.setProperty(
        '--stack-pointer-y',
        (((event.clientY - box.top) / box.height - 0.5) * 2).toFixed(3),
      );
    });

    stack.addEventListener('pointerleave', (event) => {
      stack.style.setProperty('--stack-pointer-x', '0');
      stack.style.setProperty('--stack-pointer-y', '0');
      if (event.pointerType === 'mouse') setOpen(false);
    });

    cards.forEach((card) => {
      card.addEventListener('pointerenter', (event) => {
        if (event.pointerType !== 'mouse') return;
        setOpen(true);
        light(card.dataset.stackIndex ?? null);
      });
      card.addEventListener('pointerleave', () => light(null));
      card.addEventListener('focus', () => light(card.dataset.stackIndex ?? null));
      card.addEventListener('blur', () => light(null));
    });

    /* Touch and keyboard ----------------------------------------------------- */
    /* A keyboard click has no detail; a mouse has already opened it by hover */
    core.addEventListener('click', (event) => {
      if (event.detail === 0 || pointerType !== 'mouse') setOpen(!open);
    });

    stack.addEventListener('focusout', (event) => {
      const next = event.relatedTarget as Node | null;
      if (!next || !stack.contains(next)) setOpen(false);
    });

    stack.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !open) return;
      setOpen(false);
      core.focus();
    });

    document.addEventListener('pointerdown', (event) => {
      if (open && !stack.contains(event.target as Node)) setOpen(false);
    });

    /* Beads: still while unseen ----------------------------------------------- */
    new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      syncBeads();
    }).observe(stack);
    document.addEventListener('visibilitychange', syncBeads);
    syncBeads();
  });
}
