/**
 * Client results: the tabbed case studies under the services.
 *
 * Tab switching is scripts/tabs.ts and autoplay is scripts/tabs-autoplay.ts
 * (the selected logo's bar fills over --results-interval, then the next
 * project slides in; hover, focus, off screen or a hidden browser tab pause
 * it; picking a logo stops it; the round toggle starts or stops it). This adds
 * the scroll hint.
 *
 * Markup: a [data-results] root that is also a [data-tabs] root. Inside it,
 * [data-results-progress] bars in the tabs and a [data-results-toggle] button
 * (rendered `hidden`) whose data-label-pause / data-label-play hold its two
 * labels. A mockup wrapper marked [data-results-scroll] gets `.is-scrolled`
 * once its screenshot is scrolled away from the top, which hides the scroll
 * hint.
 */
import { setupTabs } from './tabs';
import { setupTabsAutoplay } from './tabs-autoplay';

export function initClientResults(): void {
  document.querySelectorAll<HTMLElement>('[data-results]').forEach((root) => {
    if (root.dataset.resultsReady) return;
    root.dataset.resultsReady = 'true';

    const tabs = setupTabs(root);
    if (!tabs) return;

    /* Scroll hint: hide once the visitor scrolls a screenshot */
    root.querySelectorAll<HTMLElement>('[data-results-scroll]').forEach((media) => {
      const viewport = media.querySelector<HTMLElement>('.browser__viewport');
      viewport?.addEventListener(
        'scroll',
        () => media.classList.toggle('is-scrolled', viewport.scrollTop > 0),
        { passive: true },
      );
    });

    setupTabsAutoplay(root, tabs, {
      progress: '[data-results-progress]',
      toggle: root.querySelector<HTMLButtonElement>('[data-results-toggle]'),
    });
  });
}
