/**
 * Design guide helpers.
 *
 * - `[data-token="--name"]` elements show the token's resolved value, read
 *   live from the stylesheet, so the guide always matches tokens.css.
 * - `[data-measure-row]` rows show the rendered size of their sample at the
 *   current viewport (fluid tokens change with the window width).
 * - `[data-copy="text"]` buttons copy their text to the clipboard.
 */
import { readToken } from './utils';

const COPIED_RESET_MS = 1400;

function fillTokenValues(root: ParentNode): void {
  root.querySelectorAll<HTMLElement>('[data-token]').forEach((element) => {
    const name = element.dataset.token;
    if (!name) return;
    element.textContent = readToken(name) || '—';
  });
}

function formatPx(value: string): string {
  const number = Number.parseFloat(value);
  return Number.isFinite(number) ? `${Math.round(number * 10) / 10}px` : value;
}

function fillMeasurements(root: ParentNode): void {
  root.querySelectorAll<HTMLElement>('[data-measure-row]').forEach((row) => {
    const source = row.querySelector<HTMLElement>('[data-measure-source]');
    const output = row.querySelector<HTMLElement>('[data-measure-output]');
    const property = source?.dataset.measureSource;
    if (!source || !output || !property) return;
    output.textContent = formatPx(getComputedStyle(source).getPropertyValue(property));
  });
}

function initCopyButtons(root: ParentNode): void {
  root.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const text = button.dataset.copy;
      if (!text || !navigator.clipboard) return;
      try {
        await navigator.clipboard.writeText(text);
        button.dataset.copied = 'true';
        window.setTimeout(() => delete button.dataset.copied, COPIED_RESET_MS);
      } catch {
        /* Clipboard permission denied — nothing to do. */
      }
    });
  });
}

/** Marks the nav link of the chapter currently in view with aria-current. */
function initScrollSpy(root: ParentNode): void {
  const links = new Map<string, HTMLAnchorElement>();
  root.querySelectorAll<HTMLAnchorElement>('[data-guide-nav] a[href^="#"]').forEach((link) => {
    links.set(link.hash.slice(1), link);
  });
  if (!links.size || !('IntersectionObserver' in window)) return;

  const setCurrent = (id: string) => {
    links.forEach((link, key) => {
      if (key === id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting);
      if (visible.length) setCurrent(visible[0].target.id);
    },
    /* A thin band a third of the way down the viewport decides "current". */
    { rootMargin: '-30% 0px -65% 0px' },
  );

  root.querySelectorAll<HTMLElement>('[data-guide-section]').forEach((section) => observer.observe(section));
}

export function initDesignGuide(): void {
  const root = document.querySelector<HTMLElement>('[data-design-guide]');
  if (!root) return;

  fillTokenValues(root);
  fillMeasurements(root);
  initCopyButtons(root);
  initScrollSpy(root);

  let frame = 0;
  window.addEventListener(
    'resize',
    () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        fillTokenValues(root);
        fillMeasurements(root);
      });
    },
    { passive: true },
  );
}
