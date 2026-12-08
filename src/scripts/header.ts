/**
 * Header behaviour:
 *  - desktop dropdowns open on hover (fine pointers) and on click/keyboard
 *  - Escape / outside click closes menus
 *  - mobile panel toggle
 *  - hides while scrolling down, reappears when scrolling up
 *  - `is-on-dark` while a `[data-header-dark]` section sits behind the
 *    header (Section.astro marks every dark or brand section; the footer
 *    is marked too), so the logo, nav and menu toggle turn white; the CTA
 *    ([data-header-actions]) takes that section's data-surface
 */
const HOVER_CLOSE_DELAY = 160;
const SCROLL_HIDE_THRESHOLD = 140;
const SCROLL_DELTA = 6;

export function initHeader(): void {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;

  initDropdowns(header);
  initMobileNav(header);
  initScrollState(header);
}

/**
 * Header theme from each dark section's *layout* position, not its on-screen
 * box, so the header's own slide transform never affects the answer: while it
 * is hidden or gliding back in, it already has the right colours.
 */
function darkSectionBehind(header: HTMLElement, darkSections: HTMLElement[]): HTMLElement | undefined {
  const probe = window.scrollY + header.offsetHeight / 2;
  return darkSections.find((el) => {
    const top = layoutTop(el);
    return top <= probe && top + el.offsetHeight >= probe;
  });
}

/** Distance from the top of the document to `el`, from layout only (ignores transforms). */
function layoutTop(el: HTMLElement): number {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

function initDropdowns(header: HTMLElement): void {
  const items = Array.from(header.querySelectorAll<HTMLElement>('[data-dropdown]'));
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');

  const setOpen = (item: HTMLElement, open: boolean) => {
    item.querySelector('button')?.setAttribute('aria-expanded', String(open));
  };

  const closeAll = (except?: HTMLElement) => {
    items.forEach((item) => item !== except && setOpen(item, false));
  };

  items.forEach((item) => {
    const trigger = item.querySelector<HTMLButtonElement>('button');
    if (!trigger) return;
    let closeTimer: number | undefined;

    trigger.addEventListener('click', () => {
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      closeAll(item);
      setOpen(item, !isOpen);
    });

    item.addEventListener('mouseenter', () => {
      if (!canHover.matches) return;
      window.clearTimeout(closeTimer);
      closeAll(item);
      setOpen(item, true);
    });

    item.addEventListener('mouseleave', () => {
      if (!canHover.matches) return;
      closeTimer = window.setTimeout(() => setOpen(item, false), HOVER_CLOSE_DELAY);
    });

    item.addEventListener('focusout', (event) => {
      if (!item.contains(event.relatedTarget as Node | null)) setOpen(item, false);
    });

    item.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setOpen(item, false);
        trigger.focus();
      }
    });
  });

  document.addEventListener('click', (event) => {
    if (!header.contains(event.target as Node)) closeAll();
  });
}

function initMobileNav(header: HTMLElement): void {
  const toggle = header.querySelector<HTMLButtonElement>('[data-mobile-toggle]');
  const panel = header.querySelector<HTMLElement>('[data-mobile-nav]');
  if (!toggle || !panel) return;

  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    panel.hidden = !open;
    header.classList.toggle('is-menu-open', open);
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));

  panel.querySelectorAll('[data-mobile-close]').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });

  window.matchMedia('(min-width: 1181px)').addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });
}

function initScrollState(header: HTMLElement): void {
  const darkSections = Array.from(document.querySelectorAll<HTMLElement>('[data-header-dark]'));
  const actions = header.querySelector<HTMLElement>('[data-header-actions]');
  let lastY = window.scrollY;
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    const delta = y - lastY;
    const menuOpen =
      header.classList.contains('is-menu-open') || header.querySelector('[aria-expanded="true"]') !== null;

    header.classList.toggle('is-scrolled', y > 10);
    const behind = darkSectionBehind(header, darkSections);
    header.classList.toggle('is-on-dark', Boolean(behind));
    // The CTA takes the surface of the section behind it (the hero is
    // "brand"), so it is black over the hero and accent elsewhere
    if (actions) actions.dataset.surface = behind?.dataset.surface ?? 'light';

    if (Math.abs(delta) > SCROLL_DELTA) {
      const hide = delta > 0 && y > SCROLL_HIDE_THRESHOLD && !menuOpen;
      header.classList.toggle('is-hidden', hide);
      lastY = y;
    }
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true },
  );
  window.addEventListener('resize', update, { passive: true });

  update();
  // Turn on theme transitions only after the first theme has been painted
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => header.classList.add('is-ready'));
  });
}
