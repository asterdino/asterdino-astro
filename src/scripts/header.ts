/**
 * Header behaviour:
 *  - the Services panel opens on hover (fine pointers) and on click/keyboard
 *  - Escape, an outside click or a click on the dimmed page closes menus
 *  - in the Services panel, pointing at a Care & Support service puts its
 *    summary in the line under the card's name
 *  - the full-screen phone menu, and the Services panel that slides over it
 *  - hides while scrolling down, reappears when scrolling up on a white bar
 *    (`is-solid`), always in its light theme; the bar fades away again at
 *    the very top. It is white while any menu is open, too.
 *  - `is-on-dark` while a `[data-header-dark]` section sits behind the
 *    header (Section.astro marks every dark or brand section; the footer
 *    is marked too), so the logo, nav and menu toggle turn white; the CTA
 *    ([data-header-actions]) takes that section's data-surface
 */
const HOVER_CLOSE_DELAY = 160;
/** The summary line's fade when it changes, in ms */
const LEDE_FADE = 200;
/** Asks the scroll state to run again (a menu opened or closed) */
const REFRESH_EVENT = 'header:refresh';
const SCROLL_HIDE_THRESHOLD = 140;
const SCROLL_DELTA = 6;
/** Below this, the page counts as "at the top" */
const SCROLL_TOP = 10;

export function initHeader(): void {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;

  initDropdowns(header);
  initLedes(header);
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
    header.dispatchEvent(new Event(REFRESH_EVENT));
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

  // Outside the header, or on the dimmed page under the open panel
  document.addEventListener('click', (event) => {
    const target = event.target as Element;
    if (!header.contains(target) || target.closest('[data-header-scrim]')) closeAll();
  });
}

/**
 * Each `[data-lede-scope]` (Care & Support in the Services panel) has one
 * `[data-lede]` line: its own summary at rest, the summary of the service
 * pointed at or focused (`data-summary`) while there is one.
 */
function initLedes(header: HTMLElement): void {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  header.querySelectorAll<HTMLElement>('[data-lede-scope]').forEach((scope) => {
    const lede = scope.querySelector<HTMLElement>('[data-lede]');
    const list = scope.querySelector<HTMLElement>('ul');
    if (!lede || !list) return;
    const atRest = lede.textContent?.trim() ?? '';

    const say = (text: string) => {
      if (lede.textContent === text) return;
      lede.textContent = text;
      if (!reduceMotion.matches) {
        lede.animate([{ opacity: 0 }, { opacity: 1 }], { duration: LEDE_FADE, easing: 'ease-out' });
      }
    };

    list.querySelectorAll<HTMLElement>('[data-summary]').forEach((link) => {
      const summary = link.dataset.summary ?? atRest;
      link.addEventListener('pointerenter', () => say(summary));
      link.addEventListener('focus', () => say(summary));
    });
    list.addEventListener('pointerleave', () => say(atRest));
    list.addEventListener('focusout', (event) => {
      if (!list.contains(event.relatedTarget as Node | null)) say(atRest);
    });
  });
}

function initMobileNav(header: HTMLElement): void {
  const toggle = header.querySelector<HTMLButtonElement>('[data-mobile-toggle]');
  const panel = header.querySelector<HTMLElement>('[data-mobile-nav]');
  if (!toggle || !panel) return;

  const servicesToggle = panel.querySelector<HTMLButtonElement>('[data-mobile-services]');
  const servicesPanel = panel.querySelector<HTMLElement>('[data-mobile-services-panel]');
  const back = panel.querySelector<HTMLButtonElement>('[data-mobile-back]');

  /** Services slides in over the menu; focus follows to its back button */
  const setServices = (open: boolean, moveFocus = true) => {
    panel.toggleAttribute('data-services-open', open);
    servicesToggle?.setAttribute('aria-expanded', String(open));
    if (servicesPanel) {
      servicesPanel.inert = !open;
      if (open) servicesPanel.scrollTop = 0;
    }
    if (moveFocus) (open ? back : servicesToggle)?.focus({ preventScroll: true });
  };

  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    panel.hidden = !open;
    if (!open) setServices(false, false);
    header.classList.toggle('is-menu-open', open);
    header.dispatchEvent(new Event(REFRESH_EVENT));
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  servicesToggle?.addEventListener('click', () => setServices(true));
  back?.addEventListener('click', () => setServices(false));

  panel.querySelectorAll('[data-mobile-close]').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || panel.hidden) return;
    if (panel.hasAttribute('data-services-open')) {
      setServices(false);
      return;
    }
    setOpen(false);
    toggle.focus();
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
  let solid = false;

  const update = () => {
    const y = window.scrollY;
    const delta = y - lastY;
    const panelOpen = header.querySelector('[data-dropdown] [aria-expanded="true"]') !== null;
    const menuOpen = header.classList.contains('is-menu-open') || panelOpen;

    header.classList.toggle('is-scrolled', y > SCROLL_TOP);

    if (Math.abs(delta) > SCROLL_DELTA) {
      const hide = delta > 0 && y > SCROLL_HIDE_THRESHOLD && !menuOpen;
      header.classList.toggle('is-hidden', hide);
      // White bar while scrolling up; kept while sliding away so it never
      // fades mid-slide, dropped when scrolling down near the top
      if (delta < 0) solid = true;
      else if (!hide) solid = false;
      lastY = y;
    }
    // A menu open below the top keeps the bar white once it closes, too:
    // scrolling with it open never hides the bar, so without this the bar
    // would be left there see-through over the page until the next scroll
    if (menuOpen && y > SCROLL_TOP) solid = true;
    if (y <= SCROLL_TOP) solid = false;
    // An open menu sits on the white bar as well
    const showSolid = solid || menuOpen;
    header.classList.toggle('is-solid', showSolid);
    header.classList.toggle('is-panel-open', panelOpen);

    // On the white bar the header keeps its light theme
    const behind = showSolid ? undefined : darkSectionBehind(header, darkSections);
    header.classList.toggle('is-on-dark', Boolean(behind));
    // The CTA takes the surface of the section behind it (the hero is
    // "brand"), so it is white over the hero and accent elsewhere
    if (actions) actions.dataset.surface = behind?.dataset.surface ?? 'light';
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
  header.addEventListener(REFRESH_EVENT, update);

  update();
  // Turn on theme transitions only after the first theme has been painted
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => header.classList.add('is-ready'));
  });
}
