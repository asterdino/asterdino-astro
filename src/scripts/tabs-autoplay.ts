/**
 * Autoplay for a [data-tabs] root (see tabs.ts), shared by the client results
 * and the "See what's possible" examples.
 *
 * Timing lives in CSS: the selected tab's progress element runs a CSS
 * animation, and when it ends the next tab is selected. The root carries:
 *  - [data-autoplay="on" | "off"]: style the running animation on "on"
 *  - [data-paused]: set while the mouse is over the root (unless
 *    `pauseOnHover` is false), keyboard focus is inside it, it is off screen
 *    or the browser tab is hidden. Pause the
 *    animation with it (animation-play-state), so the bar always shows the
 *    real time left and no timers are needed.
 *
 * Picking a tab stops autoplay. The optional toggle button (render it
 * `hidden`, with data-label-pause / data-label-play) starts or stops it, and
 * keyboard focus on the toggle itself does not pause. With reduced motion, or
 * fewer than two tabs, autoplay never starts and the toggle stays hidden.
 */
import { TABS_CHANGE, type TabsChangeDetail, type TabsController } from './tabs';
import { prefersReducedMotion } from './utils';

type PauseReason = 'hover' | 'focus' | 'offscreen' | 'hidden';

export interface TabsAutoplayOptions {
  /** Selector of the progress elements whose animation times each tab */
  progress: string;
  toggle?: HTMLButtonElement | null;
  /** Share of the root that must be on screen for autoplay to run */
  visibleThreshold?: number;
  /** Hold the cycle while the mouse is over the root (default true) */
  pauseOnHover?: boolean;
}

export function setupTabsAutoplay(
  root: HTMLElement,
  tabs: TabsController,
  { progress, toggle = null, visibleThreshold = 0.2, pauseOnHover = true }: TabsAutoplayOptions,
): void {
  const setAutoplay = (on: boolean) => {
    root.dataset.autoplay = on ? 'on' : 'off';
    const label = on ? toggle?.dataset.labelPause : toggle?.dataset.labelPlay;
    if (toggle && label) toggle.setAttribute('aria-label', label);
  };

  root.addEventListener(TABS_CHANGE, (event) => {
    const { source } = (event as CustomEvent<TabsChangeDetail>).detail;
    if (source === 'user') setAutoplay(false);
  });

  if (prefersReducedMotion() || tabs.count < 2) {
    setAutoplay(false);
    return;
  }

  /* Pausing ------------------------------------------------------------------ */
  const reasons = new Set<PauseReason>();
  const pause = (reason: PauseReason, on: boolean) => {
    if (on) reasons.add(reason);
    else reasons.delete(reason);
    root.toggleAttribute('data-paused', reasons.size > 0);
  };

  const pausesOnFocus = (el: EventTarget | null) =>
    el instanceof HTMLElement && el !== toggle && root.contains(el) && el.matches(':focus-visible');

  if (pauseOnHover) {
    root.addEventListener('pointerenter', (event) => pause('hover', event.pointerType === 'mouse'));
    root.addEventListener('pointerleave', () => pause('hover', false));
  }
  root.addEventListener('focusin', (event) => pause('focus', pausesOnFocus(event.target)));
  root.addEventListener('focusout', (event) => pause('focus', pausesOnFocus(event.relatedTarget)));

  pause('offscreen', true);
  new IntersectionObserver(([entry]) => pause('offscreen', !entry.isIntersecting), {
    threshold: visibleThreshold,
  }).observe(root);

  pause('hidden', document.hidden);
  document.addEventListener('visibilitychange', () => pause('hidden', document.hidden));

  /* Advancing ---------------------------------------------------------------- */
  root.addEventListener('animationend', (event) => {
    const bar = event.target;
    if (root.dataset.autoplay !== 'on') return;
    if (!(bar instanceof HTMLElement) || !bar.matches(progress)) return;
    tabs.select((tabs.index + 1) % tabs.count);
  });

  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener('click', () => setAutoplay(root.dataset.autoplay !== 'on'));
  }

  setAutoplay(true);
}
