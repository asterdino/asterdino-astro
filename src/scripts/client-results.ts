/**
 * Client results: the tabbed case studies under the services.
 *
 * Tab switching is scripts/tabs.ts and autoplay is scripts/tabs-autoplay.ts
 * (the selected logo's bar fills over --results-interval, then the next
 * project slides in; hover, focus, off screen or a hidden browser tab pause
 * it; picking a logo stops it; the round toggle starts or stops it).
 *
 * On phones the projects are a swipeable row instead (see the section's CSS)
 * with the Services carousel controls (scripts/carousel.ts) under it. The
 * logos, their bars and the play button are hidden there, so nothing
 * auto-advances. This keeps every card shown and the tabs underneath in step:
 * a finished swipe selects that project, as a click on its logo would, so a
 * wider screen (a phone turned sideways) opens on the same one.
 *
 * Markup: a [data-results] root that is also a [data-tabs] and a
 * [data-carousel] root, holding a [data-results-track] of panels that is also
 * the [data-carousel-track], [data-results-progress] bars and a
 * [data-results-toggle] button (rendered `hidden`) whose data-label-pause /
 * data-label-play hold its two labels.
 */
import { setupTabs, TABS_CHANGE, type TabsChangeDetail, type TabsController } from './tabs';
import { setupTabsAutoplay } from './tabs-autoplay';
import { initCarousels } from './carousel';

/** Keep in step with the 767px breakpoint in ClientResults.astro */
const PHONE = '(max-width: 767px)';
/** Quiet time after the last scroll event before a swipe counts as done */
const SETTLE_MS = 120;

function setupResultsCarousel(root: HTMLElement, tabs: TabsController): void {
  const track = root.querySelector<HTMLElement>('[data-results-track]');
  const tabButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  if (!track) return;

  const panels = Array.from(track.children) as HTMLElement[];
  const phone = window.matchMedia(PHONE);

  const showAll = () => panels.forEach((panel) => (panel.hidden = false));

  const centre = (index: number, behavior: ScrollBehavior) => {
    const panel = panels[index];
    if (!panel) return;
    track.scrollTo({ left: panel.offsetLeft - (track.clientWidth - panel.offsetWidth) / 2, behavior });
  };

  /** The card nearest the middle of the row */
  const nearest = () => {
    const middle = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    panels.forEach((panel, i) => {
      const distance = Math.abs(panel.offsetLeft + panel.offsetWidth / 2 - middle);
      const bestDistance = Math.abs(panels[best].offsetLeft + panels[best].offsetWidth / 2 - middle);
      if (distance < bestDistance) best = i;
    });
    return best;
  };

  /* Panels are slides on phones and tab panels elsewhere */
  const apply = () => {
    const carousel = phone.matches;
    panels.forEach((panel, i) => {
      if (carousel) {
        panel.setAttribute('role', 'group');
        panel.setAttribute('aria-roledescription', 'slide');
        panel.setAttribute('aria-label', `${i + 1} / ${panels.length}`);
        panel.removeAttribute('aria-labelledby');
      } else {
        panel.setAttribute('role', 'tabpanel');
        panel.removeAttribute('aria-roledescription');
        panel.removeAttribute('aria-label');
        panel.setAttribute('aria-labelledby', tabButtons[i]?.id ?? '');
      }
    });

    if (carousel) {
      showAll();
      centre(tabs.index, 'instant');
    } else {
      tabs.select(tabs.index);
    }
  };

  root.addEventListener(TABS_CHANGE, (event) => {
    if (!phone.matches) return;
    const { index } = (event as CustomEvent<TabsChangeDetail>).detail;
    showAll();
    centre(index, 'smooth');
  });

  /* A finished swipe (or arrow press) picks that project, as a click on its
     logo would */
  let settle = 0;
  track.addEventListener(
    'scroll',
    () => {
      if (!phone.matches) return;
      window.clearTimeout(settle);
      settle = window.setTimeout(() => {
        const index = nearest();
        if (index !== tabs.index) tabButtons[index]?.click();
      }, SETTLE_MS);
    },
    { passive: true },
  );

  phone.addEventListener('change', apply);
  apply();
}

export function initClientResults(): void {
  document.querySelectorAll<HTMLElement>('[data-results]').forEach((root) => {
    if (root.dataset.resultsReady) return;
    root.dataset.resultsReady = 'true';

    const tabs = setupTabs(root);
    if (!tabs) return;

    setupResultsCarousel(root, tabs);
    initCarousels();

    setupTabsAutoplay(root, tabs, {
      progress: '[data-results-progress]',
      toggle: root.querySelector<HTMLButtonElement>('[data-results-toggle]'),
    });
  });
}
