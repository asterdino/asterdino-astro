/**
 * The case studies' index (components/case-studies/CaseIndex.astro), inside
 * a [data-cases] root:
 *  - one service at a time ([data-filter-service]; [data-filter-all] clears
 *    it, as does picking the open one again), and an industry menu
 *    ([data-filter-industry]); the two work together. Every item in both
 *    views carries [data-case], its data-categories (space separated) and
 *    data-industry
 *  - the count ([data-case-count], read out politely) follows the matches;
 *    with none, the empty state ([data-case-empty]) shows and its
 *    [data-filter-reset] clears both
 *  - items that come back fade up one after another, and so do the items
 *    of a view the Grid / List switch turns to
 *  - the choice is kept in the address (?service=, ?industry=, ?view=list)
 *    and read from it on load
 *  - list view, with a mouse: the hovered row's image ([data-case-preview])
 *    follows the pointer on a soft lag, tilting a little with its speed
 */
import { initSegmentedSwitches } from './segmented-switch';

interface State {
  service: string | null;
  industry: string | null;
}

const STAGGER_MS = 50;
/** How much of the gap to the pointer the preview closes each frame */
const FOLLOW = 0.18;
/** Degrees of tilt per pixel of movement in a frame, and the most it tilts */
const TILT = 0.4;
const TILT_MAX = 8;
/** The preview sits this far right of and above the pointer, in px */
const OFFSET = 24;

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initCaseFilter(): void {
  const root = document.querySelector<HTMLElement>('[data-cases]');
  if (!root) return;
  // The Grid / List switch must be ready before the address can turn it
  initSegmentedSwitches();

  const allChip = root.querySelector<HTMLButtonElement>('[data-filter-all]');
  const serviceChips = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter-service]'));
  const industryMenu = root.querySelector<HTMLSelectElement>('[data-filter-industry]');
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-case]'));
  const views = root.querySelector<HTMLElement>('#case-views');
  const count = root.querySelector<HTMLElement>('[data-case-count]');
  const empty = root.querySelector<HTMLElement>('[data-case-empty]');
  const resets = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter-reset]'));
  const viewButtons = Array.from(
    root.querySelectorAll<HTMLButtonElement>('[data-segmented-switch] [data-value]'),
  );
  if (!allChip || !views) return;

  const state: State = { service: null, industry: null };
  const countText = (n: number) =>
    (n === 1 ? count?.dataset.one : count?.dataset.many)?.replace('{n}', String(n)) ?? '';

  const matches = (item: HTMLElement) =>
    (!state.service || (item.dataset.categories ?? '').split(' ').includes(state.service)) &&
    (!state.industry || item.dataset.industry === state.industry);

  const currentView = () => views.dataset.show ?? 'grid';
  /** The items of the view on show */
  const inView = (item: HTMLElement) =>
    item.closest(currentView() === 'list' ? '[data-case-list]' : '.cases__grid') !== null;

  /** Fade the given items up, one after another */
  const enter = (entering: HTMLElement[]) => {
    entering.forEach((item, index) => {
      item.style.setProperty('--cases-enter-delay', `${index * STAGGER_MS}ms`);
      item.removeAttribute('data-entering');
      void item.offsetWidth; // restart the animation
      item.setAttribute('data-entering', '');
      // Revealed already, or the scroll reveal would keep it invisible
      item.querySelector('[data-reveal]')?.classList.add('is-revealed');
    });
  };

  const writeAddress = () => {
    const url = new URL(window.location.href);
    ['service', 'industry', 'view'].forEach((key) => url.searchParams.delete(key));
    if (state.service) url.searchParams.set('service', state.service);
    if (state.industry) url.searchParams.set('industry', state.industry);
    if (currentView() === 'list') url.searchParams.set('view', 'list');
    history.replaceState(history.state, '', url);
  };

  const apply = ({ animate = true, remember = true } = {}) => {
    [allChip, ...serviceChips].forEach((chip) => {
      const picked = chip === allChip ? !state.service : chip.dataset.filterService === state.service;
      chip.setAttribute('aria-pressed', String(picked));
    });
    if (industryMenu) industryMenu.value = state.industry ?? '';

    let matched = 0;
    const entering: HTMLElement[] = [];
    items.forEach((item) => {
      const show = matches(item);
      if (show && inView(item)) {
        matched += 1;
        if (item.hidden) entering.push(item);
      }
      item.hidden = !show;
    });

    if (animate) enter(entering);
    if (count) count.textContent = countText(matched);
    if (empty) empty.hidden = matched > 0;
    views.hidden = matched === 0;
    if (remember) writeAddress();
  };

  allChip.addEventListener('click', () => {
    state.service = null;
    apply();
  });
  serviceChips.forEach((chip) =>
    chip.addEventListener('click', () => {
      const value = chip.dataset.filterService ?? null;
      state.service = state.service === value ? null : value;
      apply();
    }),
  );
  industryMenu?.addEventListener('change', () => {
    state.industry = industryMenu.value || null;
    apply();
  });
  resets.forEach((button) =>
    button.addEventListener('click', () => {
      state.service = null;
      state.industry = null;
      apply();
    }),
  );

  // The Grid / List switch sets data-show itself (scripts/segmented-switch.ts);
  // here the new view's items fade up and the address follows
  viewButtons.forEach((button) =>
    button.addEventListener('click', () => {
      window.requestAnimationFrame(() => {
        enter(items.filter((item) => !item.hidden && inView(item)));
        writeAddress();
      });
    }),
  );

  initPreview(root);

  // Start from the address
  const params = new URLSearchParams(window.location.search);
  const service = params.get('service');
  const industry = params.get('industry');
  if (service && serviceChips.some((chip) => chip.dataset.filterService === service)) state.service = service;
  if (
    industry &&
    industryMenu &&
    Array.from(industryMenu.options).some((option) => option.value === industry)
  ) {
    state.industry = industry;
  }
  if (params.get('view') === 'list') viewButtons.find((button) => button.dataset.value === 'list')?.click();
  apply({ animate: false, remember: false });
}

/** List view: the hovered row's image follows the pointer */
function initPreview(root: HTMLElement): void {
  const list = root.querySelector<HTMLElement>('[data-case-list]');
  const preview = root.querySelector<HTMLElement>('[data-case-preview]');
  if (!list || !preview) return;
  const fineHover = window.matchMedia('(hover: hover) and (pointer: fine)');
  const previews = new Map(
    Array.from(preview.querySelectorAll<HTMLElement>('[data-case-preview-item]')).map((item) => [
      item.dataset.casePreviewItem,
      item,
    ]),
  );

  const target = { x: 0, y: 0 };
  const at = { x: 0, y: 0 };
  let frame = 0;
  let current: HTMLElement | undefined;

  const place = () => {
    const dx = target.x - at.x;
    const dy = target.y - at.y;
    at.x += dx * FOLLOW;
    at.y += dy * FOLLOW;
    const tilt = Math.max(-TILT_MAX, Math.min(TILT_MAX, dx * FOLLOW * TILT));
    preview.style.setProperty('--cases-preview-x', `${at.x}px`);
    preview.style.setProperty('--cases-preview-y', `${at.y}px`);
    preview.style.setProperty('--cases-preview-tilt', `${tilt}deg`);
    frame = Math.abs(dx) + Math.abs(dy) > 0.5 ? window.requestAnimationFrame(place) : 0;
  };

  /** Where the preview's top-left goes for a pointer at (x, y), kept inside the list */
  const aim = (event: PointerEvent) => {
    const box = list.getBoundingClientRect();
    const width = preview.offsetWidth;
    const height = preview.offsetHeight;
    const x = event.clientX - box.left + OFFSET;
    const y = event.clientY - box.top - height - OFFSET / 2;
    target.x = Math.min(Math.max(x, 0), box.width - width);
    target.y = Math.min(Math.max(y, -height / 2), box.height - height / 2);
  };

  const show = (slug: string | undefined) => {
    const next = slug ? previews.get(slug) : undefined;
    if (next === current) return;
    current?.removeAttribute('data-current');
    next?.setAttribute('data-current', '');
    current = next;
  };

  list.addEventListener('pointermove', (event) => {
    if (!fineHover.matches || prefersReducedMotion() || event.pointerType !== 'mouse') return;
    const row = (event.target as Element).closest<HTMLElement>('[data-case]');
    aim(event);
    if (!preview.hasAttribute('data-active')) {
      // Appear where the pointer is, rather than sliding in from the last spot
      at.x = target.x;
      at.y = target.y;
    }
    show(row?.dataset.case);
    preview.toggleAttribute('data-active', Boolean(row));
    if (!frame) frame = window.requestAnimationFrame(place);
  });

  list.addEventListener('pointerleave', () => {
    preview.removeAttribute('data-active');
  });
}
