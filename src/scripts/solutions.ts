/**
 * "See what's possible": the problem chips are tabs (scripts/tabs.ts) that
 * cycle on their own (scripts/tabs-autoplay.ts) until the visitor picks one;
 * hovering does not hold them.
 *
 * It also measures where the card's flow row sits in the stage and stores it
 * as --solutions-line-y on the stage, so the hands and their beams line up
 * with it. Every answer's flow is on the same line (the answers share rows
 * through subgrid), so measuring the first one is enough.
 *
 * Markup: a [data-solutions] root that is also a [data-tabs] root, with a
 * [data-solutions-progress] fill in each chip, a [data-solutions-toggle]
 * button (rendered `hidden`, with data-label-pause / data-label-play), a
 * [data-solutions-stage] and one [data-solutions-flow] inside it.
 */
import { setupTabs } from './tabs';
import { setupTabsAutoplay } from './tabs-autoplay';

/** Top of `el` relative to `ancestor`, through offsetParents. Unlike
 *  getBoundingClientRect this ignores transforms, so the card's zoom-in
 *  reveal doesn't throw it off. */
function offsetTopWithin(el: HTMLElement, ancestor: HTMLElement): number {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node && node !== ancestor) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

function trackFlowLine(root: HTMLElement): void {
  const stage = root.querySelector<HTMLElement>('[data-solutions-stage]');
  const flow = root.querySelector<HTMLElement>('[data-solutions-flow]');
  if (!stage || !flow) return;

  const update = () => {
    const y = offsetTopWithin(flow, stage) + flow.offsetHeight / 2;
    stage.style.setProperty('--solutions-line-y', `${Math.round(y)}px`);
  };

  // The stage covers width changes; the flow moves when the card's text
  // rewraps or the web font arrives, which changes the card's height.
  const observer = new ResizeObserver(update);
  observer.observe(stage);
  const card = flow.closest<HTMLElement>('.solutions__card');
  if (card) observer.observe(card);
  update();
}

export function initSolutions(): void {
  document.querySelectorAll<HTMLElement>('[data-solutions]').forEach((root) => {
    if (root.dataset.solutionsReady) return;
    root.dataset.solutionsReady = 'true';

    trackFlowLine(root);

    const tabs = setupTabs(root);
    if (!tabs) return;

    setupTabsAutoplay(root, tabs, {
      progress: '[data-solutions-progress]',
      toggle: root.querySelector<HTMLButtonElement>('[data-solutions-toggle]'),
      // Keeps cycling under the mouse; only picking a chip stops it
      pauseOnHover: false,
    });
  });
}
