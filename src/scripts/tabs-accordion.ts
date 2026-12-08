/**
 * Tabs on wide screens, an accordion on phones.
 *
 * Markup contract: a [data-tabs] root (see tabs.ts) marked
 * [data-tabs-accordion], with one [data-tabs-toggle] button per panel. Each
 * toggle has an id and aria-controls naming its panel, and sits just above
 * it; CSS shows the toggles and hides the tablist on phones.
 *
 * On phones every toggle opens or closes only its own panel: opening one
 * never closes another, so nothing above the tapped title moves. The panel
 * selected as a tab starts open. Back on a wide screen, the last panel opened
 * becomes the selected tab.
 *
 * Panels are role="tabpanel" (named by their tab) as tabs and role="region"
 * (named by their toggle) as an accordion.
 */
import { setupTabs } from './tabs';

/** Keep in step with the 767px breakpoint in the section's CSS */
const PHONE = '(max-width: 767px)';

export function setupTabsAccordion(root: HTMLElement): void {
  if (root.dataset.tabsAccordionReady) return;
  root.dataset.tabsAccordionReady = 'true';

  const tabs = setupTabs(root);
  const toggles = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-tabs-toggle]'));
  if (!tabs || toggles.length === 0) return;

  const rows = toggles.map((toggle) => {
    const panel = document.getElementById(toggle.getAttribute('aria-controls') ?? '');
    const tab = panel ? root.querySelector<HTMLElement>(`[role="tab"][aria-controls="${panel.id}"]`) : null;
    return { toggle, panel, tabId: tab?.id ?? '' };
  });

  const phone = window.matchMedia(PHONE);
  const open = new Set<number>();
  let lastOpened = tabs.index;

  const render = () => {
    rows.forEach(({ toggle, panel }, index) => {
      const isOpen = open.has(index);
      toggle.setAttribute('aria-expanded', String(isOpen));
      if (panel) panel.hidden = !isOpen;
    });
  };

  const apply = () => {
    const accordion = phone.matches;
    rows.forEach(({ toggle, panel, tabId }) => {
      if (!panel) return;
      panel.setAttribute('role', accordion ? 'region' : 'tabpanel');
      panel.setAttribute('aria-labelledby', accordion ? toggle.id : tabId);
    });

    if (accordion) {
      open.clear();
      open.add(tabs.index);
      lastOpened = tabs.index;
      render();
    } else {
      tabs.select(lastOpened);
    }
  };

  rows.forEach(({ toggle }, index) => {
    toggle.addEventListener('click', () => {
      if (open.has(index)) {
        open.delete(index);
      } else {
        open.add(index);
        lastOpened = index;
      }
      render();
    });
  });

  phone.addEventListener('change', apply);
  apply();
}

/** Wires up every [data-tabs-accordion] root on the page. */
export function initTabsAccordions(): void {
  document.querySelectorAll<HTMLElement>('[data-tabs-accordion]').forEach((root) => setupTabsAccordion(root));
}
