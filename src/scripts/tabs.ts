/**
 * Accessible tabs (WAI-ARIA "tabs with automatic activation").
 *
 * Markup contract, inside any [data-tabs] root:
 *  - [role="tablist"] holding [role="tab"] buttons, each with aria-controls
 *  - [role="tabpanel"] elements whose ids match; inactive panels are `hidden`
 *
 * Click or Arrow/Home/End keys select a tab. Only the selected tab sits in the
 * tab order (roving tabindex). A scrollable tablist keeps the selection centred.
 */
export function initTabs(): void {
  document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((root) => {
    if (root.dataset.tabsReady) return;
    root.dataset.tabsReady = 'true';

    const list = root.querySelector<HTMLElement>('[role="tablist"]');
    const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    if (!list || tabs.length === 0) return;

    const select = (tab: HTMLButtonElement, focus = false) => {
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
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => select(tab));

      tab.addEventListener('keydown', (event) => {
        const last = tabs.length - 1;
        const target =
          event.key === 'ArrowRight'
            ? tabs[index === last ? 0 : index + 1]
            : event.key === 'ArrowLeft'
              ? tabs[index === 0 ? last : index - 1]
              : event.key === 'Home'
                ? tabs[0]
                : event.key === 'End'
                  ? tabs[last]
                  : undefined;

        if (!target) return;
        event.preventDefault();
        select(target, true);
      });
    });
  });
}
