/**
 * Accessible tabs (WAI-ARIA "tabs with automatic activation").
 *
 * Markup contract, inside any [data-tabs] root:
 *  - [role="tablist"] holding [role="tab"] buttons, each with aria-controls
 *  - [role="tabpanel"] elements whose ids match; inactive panels are `hidden`
 *
 * Click or Arrow/Home/End keys select a tab. Only the selected tab sits in the
 * tab order (roving tabindex). A scrollable tablist keeps the selection centred.
 *
 * Every selection dispatches a `tabs:change` event on the root (see
 * TabsChangeDetail), and `setupTabs(root)` returns a controller, so a section
 * can layer behaviour on top (e.g. autoplay in client-results.ts).
 */
export const TABS_CHANGE = 'tabs:change';

export interface TabsChangeDetail {
  index: number;
  tab: HTMLButtonElement;
  /** `user`: a click or key press. `script`: TabsController.select(). */
  source: 'user' | 'script';
}

export interface TabsController {
  readonly count: number;
  readonly index: number;
  /** Select a tab from code, without moving focus. */
  select(index: number): void;
}

const controllers = new WeakMap<HTMLElement, TabsController>();

/** Wires up one [data-tabs] root. Safe to call again: returns the same controller. */
export function setupTabs(root: HTMLElement): TabsController | undefined {
  const existing = controllers.get(root);
  if (existing) return existing;

  const list = root.querySelector<HTMLElement>('[role="tablist"]');
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  if (!list || tabs.length === 0) return undefined;

  let current = Math.max(
    0,
    tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true'),
  );

  const select = (index: number, source: TabsChangeDetail['source'], focus = false) => {
    const tab = tabs[index];
    if (!tab) return;
    current = index;

    tabs.forEach((item) => {
      const isActive = item === tab;
      item.setAttribute('aria-selected', String(isActive));
      item.tabIndex = isActive ? 0 : -1;
      const panelId = item.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (panel) panel.hidden = !isActive;
    });

    if (focus) tab.focus({ preventScroll: true });

    if (list.scrollWidth > list.clientWidth) {
      list.scrollTo({
        left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
        behavior: 'smooth',
      });
    }

    root.dispatchEvent(new CustomEvent<TabsChangeDetail>(TABS_CHANGE, { detail: { index, tab, source } }));
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index, 'user'));

    tab.addEventListener('keydown', (event) => {
      const last = tabs.length - 1;
      const target =
        event.key === 'ArrowRight'
          ? index === last
            ? 0
            : index + 1
          : event.key === 'ArrowLeft'
            ? index === 0
              ? last
              : index - 1
            : event.key === 'Home'
              ? 0
              : event.key === 'End'
                ? last
                : undefined;

      if (target === undefined) return;
      event.preventDefault();
      select(target, 'user', true);
    });
  });

  const controller: TabsController = {
    count: tabs.length,
    get index() {
      return current;
    },
    select: (index) => select(index, 'script'),
  };
  controllers.set(root, controller);
  return controller;
}

/** Wires up every [data-tabs] root on the page. */
export function initTabs(): void {
  document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((root) => setupTabs(root));
}
