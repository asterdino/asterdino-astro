/**
 * The case gallery (components/case-studies/CaseGallery.astro): a cover-flow
 * of case studies built on tabs.
 *
 * The dots are the tabs and the quotes their panels (scripts/tabs.ts);
 * autoplay is scripts/tabs-autoplay.ts, timed by the current dot's fill.
 * This script moves the cards to follow the selected tab. Each card gets
 * its place in the ring (--offset, and --distance from the middle); the
 * CSS turns that into position, size, turn, blur and fog. Only the middle
 * card can be reached by keyboard or screen reader.
 *
 * The arrows, a click on a card beside the middle one, and a swipe or a
 * mouse drag bring in a project. They all go through its tab, so each one
 * counts as the visitor's choice and stops autoplay. While a pointer drags,
 * the cards follow it (--gallery-drag) with their transitions off
 * ([data-dragging]). A drag never opens the card it started on.
 *
 * Markup: a [data-gallery] root (also [data-tabs]) holding
 * [data-gallery-stage] > [data-gallery-track] > [data-gallery-slide] cards,
 * [data-gallery-previous] / [data-gallery-next] arrows, a
 * [data-gallery-controls] row and a [data-gallery-toggle] button. The
 * arrows, the controls and the toggle are rendered `hidden` and shown here.
 */
import { setupTabs, TABS_CHANGE, type TabsChangeDetail } from './tabs';
import { setupTabsAutoplay } from './tabs-autoplay';
import { ringOffset } from '../lib/ring';

/** Movement before a press becomes a drag, in px */
const DRAG_START = 8;
/** Drag that brings in the next project, in px */
const SWIPE = 48;
/** The cards follow the pointer at this share of its movement */
const DRAG_FOLLOW = 0.6;

export function initCaseGalleries(): void {
  document.querySelectorAll<HTMLElement>('[data-gallery]').forEach((root) => {
    if (root.dataset.galleryReady) return;
    root.dataset.galleryReady = 'true';

    const tabs = setupTabs(root);
    const stage = root.querySelector<HTMLElement>('[data-gallery-stage]');
    const track = root.querySelector<HTMLElement>('[data-gallery-track]');
    if (!tabs || !stage || !track) return;

    const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-gallery-slide]'));
    const tabButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const reach = Number(root.dataset.galleryReach) || 2;
    const count = slides.length;

    /* Placing the cards ----------------------------------------------------- */
    const place = (active: number) => {
      slides.forEach((slide, index) => {
        const offset = ringOffset(index, active, count);
        const distance = Math.abs(offset);
        const isActive = offset === 0;
        slide.style.setProperty('--offset', String(offset));
        slide.style.setProperty('--distance', String(distance));
        slide.toggleAttribute('data-active', isActive);
        slide.toggleAttribute('data-far', distance > reach);
        if (isActive) slide.removeAttribute('aria-hidden');
        else slide.setAttribute('aria-hidden', 'true');
        slide.querySelectorAll<HTMLAnchorElement>('a').forEach((link) => {
          if (isActive) link.removeAttribute('tabindex');
          else link.tabIndex = -1;
        });
      });
    };

    root.addEventListener(TABS_CHANGE, (event) => {
      place((event as CustomEvent<TabsChangeDetail>).detail.index);
    });

    /** Bring in a project as the visitor's choice (through its tab) */
    const go = (index: number) => tabButtons[((index % count) + count) % count]?.click();

    /* Arrows ---------------------------------------------------------------- */
    const previous = root.querySelector<HTMLButtonElement>('[data-gallery-previous]');
    const next = root.querySelector<HTMLButtonElement>('[data-gallery-next]');
    previous?.addEventListener('click', () => go(tabs.index - 1));
    next?.addEventListener('click', () => go(tabs.index + 1));

    /* A card beside the middle one comes in, rather than opening ------------- */
    let dragged = false;

    slides.forEach((slide, index) => {
      slide.addEventListener('click', (event) => {
        if (slide.hasAttribute('data-active')) return;
        event.preventDefault();
        go(index);
      });
    });

    /* Swipe and drag -------------------------------------------------------- */
    let pointer: number | null = null;
    let startX = 0;
    let startY = 0;
    let moved = 0;
    let dragging = false;

    const setDrag = (px: number) => track.style.setProperty('--gallery-drag', `${px}px`);

    stage.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 || (event.target as Element).closest('button')) return;
      pointer = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      moved = 0;
    });

    stage.addEventListener('pointermove', (event) => {
      if (event.pointerId !== pointer) return;
      const x = event.clientX - startX;
      const y = event.clientY - startY;

      if (!dragging) {
        if (Math.abs(x) < DRAG_START && Math.abs(y) < DRAG_START) return;
        // Mostly up or down: the page is scrolling, so let it
        if (Math.abs(y) > Math.abs(x)) {
          pointer = null;
          return;
        }
        dragging = true;
        root.toggleAttribute('data-dragging', true);
        stage.setPointerCapture(event.pointerId);
      }

      moved = x;
      setDrag(moved * DRAG_FOLLOW);
    });

    const release = (event: PointerEvent) => {
      if (event.pointerId !== pointer) return;
      pointer = null;
      if (!dragging) return;

      dragging = false;
      // Until the click this release fires (if any) has passed
      dragged = true;
      window.setTimeout(() => (dragged = false));
      root.toggleAttribute('data-dragging', false);
      track.style.removeProperty('--gallery-drag');
      if (Math.abs(moved) >= SWIPE) go(tabs.index + (moved < 0 ? 1 : -1));
    };

    stage.addEventListener('pointerup', release);
    stage.addEventListener('pointercancel', release);

    // The click that ends a drag opens nothing
    stage.addEventListener(
      'click',
      (event) => {
        if (!dragged) return;
        event.preventDefault();
        event.stopPropagation();
      },
      true,
    );

    // Links and images would start the browser's own drag instead
    stage.addEventListener('dragstart', (event) => event.preventDefault());

    /* Controls and autoplay ------------------------------------------------- */
    [previous, next, root.querySelector<HTMLElement>('[data-gallery-controls]')].forEach((element) => {
      if (element) element.hidden = false;
    });

    setupTabsAutoplay(root, tabs, {
      progress: '[data-gallery-progress]',
      toggle: root.querySelector<HTMLButtonElement>('[data-gallery-toggle]'),
    });
  });
}
