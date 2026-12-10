/**
 * An article's "On this page" (ArticleToc.astro):
 *  - marks the link of the heading being read (aria-current), the last
 *    heading above a line a third of the way down the screen
 *  - fills the rail (--toc-progress, 0 to 1) as the reader goes from the
 *    top of [data-article-body] to its end
 * One rAF-throttled scroll listener; nothing runs while nothing scrolls.
 */
import { clamp } from './utils';

export function initArticleToc(): void {
  const toc = document.querySelector<HTMLElement>('[data-article-toc]');
  const body = document.querySelector<HTMLElement>('[data-article-body]');
  if (!toc || !body) return;

  const links = Array.from(toc.querySelectorAll<HTMLAnchorElement>('[data-toc-link]'));
  const headings = links
    .map((link) => document.getElementById(link.dataset.tocLink ?? ''))
    .filter((heading): heading is HTMLElement => heading !== null);
  const progress = toc.querySelector<HTMLElement>('[data-toc-progress]');

  let frame = 0;
  let current: HTMLAnchorElement | undefined;

  const update = () => {
    frame = 0;
    const line = window.innerHeight / 3;

    let active = 0;
    headings.forEach((heading, index) => {
      if (heading.getBoundingClientRect().top <= line) active = index;
    });
    const link = links[active];
    if (link !== current) {
      current?.removeAttribute('aria-current');
      link?.setAttribute('aria-current', 'true');
      current = link;
    }

    if (progress) {
      const box = body.getBoundingClientRect();
      const read = clamp((line - box.top) / box.height, 0, 1);
      toc.style.setProperty('--toc-progress', read.toFixed(3));
    }
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  update();
}
