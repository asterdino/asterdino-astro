/**
 * The Journal's toolbar (BlogFilter.astro), inside a [data-blog] root:
 *  - one category at a time ([data-filter-category]; [data-filter-all]
 *    clears it, as does picking the open one again)
 *  - a search ([data-filter-search]) that narrows the list as you type:
 *    every word must appear in the card's [data-search] text; it works
 *    together with the category, and [data-filter-clear] empties it
 *  - a sort ([data-filter-sort]): newest, oldest or most read, which
 *    reorders the grid by each card's [data-date] and [data-views]
 *  - at rest (All, newest, no search) the featured card ([data-blog-featured])
 *    shows and its own grid card ([data-post-featured]) hides; otherwise the
 *    featured card steps aside and every match shows in the grid
 *  - the grid's heading follows ([data-blog-heading]): the search, else the
 *    category, else the sort (its data-oldest / data-popular text), else
 *    its own "latest" text; the count ([data-blog-count], read out
 *    politely) is every match; with no match the empty state
 *    ([data-blog-empty]) shows, its [data-filter-reset] back to rest
 *  - the choice is kept in the address (?category=…, ?q=…, ?sort=…), and
 *    read from it on load, so links from an article open the list filtered
 *  - cards that come back fade up one after another
 *  - infinite scroll: the grid's data-page-size cards show at first (the
 *    page marks the rest [data-later]); each time [data-blog-more], under
 *    the grid, nears the screen the next page fades in. Any change of
 *    filter, search or sort starts again from one page
 *  - the toolbar is sticky: [data-stuck] marks it while it rides under the
 *    header (it has left its place, [data-blog-filter-anchor]); changing
 *    the list then scrolls back to its top
 */
type Sort = 'newest' | 'oldest' | 'popular';

interface State {
  category: string | null;
  query: string;
  sort: Sort;
}

const STAGGER_MS = 50;
/** How far below the screen the list's end starts loading the next page */
const MORE_AHEAD = '0px 0px 600px 0px';
const SORTS: Sort[] = ['newest', 'oldest', 'popular'];

/** Lower case, accents dropped, so "Café" finds "cafe" */
const normalise = (text: string): string => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

const words = (query: string): string[] => normalise(query).split(/\s+/).filter(Boolean);

export function initBlogFilter(): void {
  const root = document.querySelector<HTMLElement>('[data-blog]');
  if (!root) return;

  const allChip = root.querySelector<HTMLButtonElement>('[data-filter-all]');
  const categoryChips = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter-category]'));
  const search = root.querySelector<HTMLInputElement>('[data-filter-search]');
  const clear = root.querySelector<HTMLButtonElement>('[data-filter-clear]');
  const sortMenu = root.querySelector<HTMLSelectElement>('[data-filter-sort]');
  const posts = Array.from(root.querySelectorAll<HTMLElement>('[data-post]'));
  const grid = posts[0]?.parentElement;
  const featured = root.querySelector<HTMLElement>('[data-blog-featured]');
  const heading = root.querySelector<HTMLElement>('[data-blog-heading]');
  const count = root.querySelector<HTMLElement>('[data-blog-count]');
  const empty = root.querySelector<HTMLElement>('[data-blog-empty]');
  const resets = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter-reset]'));
  const bar = root.querySelector<HTMLElement>('[data-blog-filter]');
  const anchor = root.querySelector<HTMLElement>('[data-blog-filter-anchor]');
  const moreMark = root.querySelector<HTMLElement>('[data-blog-more]');
  if (!allChip || !grid) return;

  const pageSize = Number(grid.dataset.pageSize) || posts.length;
  let limit = pageSize;

  const state: State = { category: null, query: '', sort: 'newest' };
  const latest = heading?.textContent?.trim() ?? '';
  const countText = (n: number) =>
    (n === 1 ? count?.dataset.one : count?.dataset.many)?.replace('{n}', String(n)) ?? '';
  const resultsText = (query: string) => heading?.dataset.results?.replace('{q}', query) ?? query;

  const atRest = () => !state.category && !state.query.trim() && state.sort === 'newest';
  const chipFor = (category: string | null) =>
    category ? categoryChips.find((chip) => chip.dataset.filterCategory === category) : allChip;

  const matches = (post: HTMLElement, terms: string[]): boolean => {
    if (atRest()) return !('postFeatured' in post.dataset);
    if (state.category && post.dataset.category !== state.category) return false;
    const text = post.dataset.search ?? '';
    return terms.every((term) => text.includes(term));
  };

  const date = (post: HTMLElement) => Number(post.dataset.date ?? 0);
  const views = (post: HTMLElement) => Number(post.dataset.views ?? 0);
  const compare: Record<Sort, (a: HTMLElement, b: HTMLElement) => number> = {
    newest: (a, b) => date(b) - date(a),
    oldest: (a, b) => date(a) - date(b),
    popular: (a, b) => views(b) - views(a) || date(b) - date(a),
  };

  const writeAddress = () => {
    const url = new URL(window.location.href);
    ['category', 'q', 'sort'].forEach((key) => url.searchParams.delete(key));
    if (state.category) url.searchParams.set('category', state.category);
    if (state.query.trim()) url.searchParams.set('q', state.query.trim());
    if (state.sort !== 'newest') url.searchParams.set('sort', state.sort);
    history.replaceState(history.state, '', url);
  };

  // Stuck once the band sits lower than its place in the page
  const isStuck = () =>
    Boolean(bar && anchor && bar.getBoundingClientRect().top > anchor.getBoundingClientRect().top + 1);

  const backToList = () => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    anchor?.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  };

  /** reset: back to one page (any change of filter, search or sort);
   *  scroll: back to the list's top when the toolbar is stuck */
  const apply = ({ animate = true, remember = true, reset = true, scroll = true } = {}) => {
    if (reset) limit = pageSize;
    // Read before the list changes: a shorter list can scroll the page up
    const wasStuck = isStuck();
    const chip = chipFor(state.category);
    [allChip, ...categoryChips].forEach((button) =>
      button.setAttribute('aria-pressed', String(button === chip)),
    );

    const ordered = [...posts].sort(compare[state.sort]);
    ordered.forEach((post) => grid.append(post));

    const terms = words(state.query);
    let matched = 0;
    let entering = 0;
    ordered.forEach((post) => {
      const match = matches(post, terms);
      if (match) matched += 1;
      const show = match && matched <= limit;
      const wasHidden = post.hidden || 'later' in post.dataset;
      post.removeAttribute('data-later');
      post.hidden = !show;
      if (!show) return;
      if (animate && wasHidden) {
        post.style.setProperty('--blog-enter-delay', `${entering * STAGGER_MS}ms`);
        post.removeAttribute('data-entering');
        void post.offsetWidth; // restart the animation
        post.setAttribute('data-entering', '');
        entering += 1;
      }
      // Revealed already, or the scroll reveal would keep it invisible
      post.querySelector('[data-reveal]')?.classList.add('is-revealed');
    });

    if (featured) featured.hidden = !atRest();
    if (heading) {
      const query = state.query.trim();
      const bySort = state.sort === 'newest' ? latest : (heading.dataset[state.sort] ?? latest);
      heading.textContent = query ? resultsText(query) : (chip?.dataset.filterLabel ?? bySort);
    }
    if (count) count.textContent = countText(matched);
    if (empty) empty.hidden = matched > 0;
    if (moreMark) moreMark.hidden = matched <= limit;
    if (clear) clear.hidden = !state.query;
    if (remember) writeAddress();
    if (animate && scroll && wasStuck) backToList();
  };

  // The next page, while the list's end is near the screen
  const nearEnd = () =>
    Boolean(moreMark && !moreMark.hidden && moreMark.getBoundingClientRect().top < window.innerHeight * 1.5);
  const loadMore = () => {
    limit += pageSize;
    apply({ remember: false, reset: false, scroll: false });
    // A short page can leave the end in view: keep going
    window.requestAnimationFrame(() => {
      if (nearEnd()) loadMore();
    });
  };
  if (moreMark) {
    new IntersectionObserver((entries) => entries.some((entry) => entry.isIntersecting) && loadMore(), {
      rootMargin: MORE_AHEAD,
    }).observe(moreMark);
  }

  allChip.addEventListener('click', () => {
    state.category = null;
    apply();
  });
  categoryChips.forEach((chip) =>
    chip.addEventListener('click', () => {
      const value = chip.dataset.filterCategory ?? null;
      state.category = state.category === value ? null : value;
      apply();
    }),
  );

  search?.addEventListener('input', () => {
    state.query = search.value;
    apply();
  });
  clear?.addEventListener('click', () => {
    if (search) search.value = '';
    state.query = '';
    apply();
    search?.focus();
  });

  sortMenu?.addEventListener('change', () => {
    const value = sortMenu.value as Sort;
    state.sort = SORTS.includes(value) ? value : 'newest';
    apply();
  });

  resets.forEach((button) =>
    button.addEventListener('click', () => {
      state.category = null;
      state.query = '';
      state.sort = 'newest';
      if (search) search.value = '';
      if (sortMenu) sortMenu.value = 'newest';
      apply();
    }),
  );

  if (bar && anchor) {
    let ticking = false;
    const track = () => {
      bar.toggleAttribute('data-stuck', isStuck());
      ticking = false;
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(track);
          ticking = true;
        }
      },
      { passive: true },
    );
    // The band also moves without a scroll: when the header slides, or the
    // window changes size
    bar.addEventListener('transitionend', track);
    window.addEventListener('resize', track, { passive: true });
    track();
  }

  // Start from the address
  const params = new URLSearchParams(window.location.search);
  const category = params.get('category');
  const sort = params.get('sort') as Sort | null;
  if (category && chipFor(category)) state.category = category;
  state.query = params.get('q') ?? '';
  if (sort && SORTS.includes(sort)) state.sort = sort;
  if (search) search.value = state.query;
  if (sortMenu) sortMenu.value = state.sort;
  apply({ animate: false, remember: false });
}
