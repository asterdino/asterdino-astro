/**
 * Behind the scenes (about/AboutGallery.astro).
 *
 * The rise (desktop, with motion): while the stage holds still, the track's
 * --gallery-progress runs from 0 to 1 with the scroll, and each column's
 * --rise follows it from 0 (waiting below) to 1 (in place). The middle
 * column (data-plane 0) sets off first; each plane further out waits
 * PLANE_DELAY longer, and every column takes RISE_SPAN of the hold to
 * arrive, easing out. Elsewhere the CSS defaults (both 1) leave everything
 * in place.
 *
 * The lightbox: a photo ([data-gallery-tile], its large file in href and
 * its caption in data-caption) opens the dialog at that photo; the arrows
 * (on screen or on the keyboard) step through all of them, looping; the
 * close button, Escape or a click beside the photo close it, and focus goes
 * back to the photo that opened it.
 */
import { clamp, prefersReducedMotion } from './utils';
import { twoDigits } from '../lib/text';

const PLANE_DELAY = 0.1;
const RISE_SPAN = 0.6;
/** Keep in step with the desktop breakpoint in the section's CSS */
const DESKTOP = '(min-width: 1025px)';

const easeOut = (value: number) => 1 - (1 - value) ** 3;

function setupRise(track: HTMLElement): void {
  const columns = Array.from(track.querySelectorAll<HTMLElement>('[data-gallery-column]'));
  const desktop = window.matchMedia(DESKTOP);
  let pending = false;

  const update = () => {
    pending = false;
    if (!desktop.matches) {
      track.style.removeProperty('--gallery-progress');
      columns.forEach((column) => column.style.removeProperty('--rise'));
      return;
    }
    const box = track.getBoundingClientRect();
    const hold = box.height - window.innerHeight;
    const progress = hold > 0 ? clamp(-box.top / hold, 0, 1) : 1;
    track.style.setProperty('--gallery-progress', progress.toFixed(4));
    columns.forEach((column) => {
      const delay = Number(column.dataset.plane ?? 0) * PLANE_DELAY;
      const rise = easeOut(clamp((progress - delay) / RISE_SPAN, 0, 1));
      column.style.setProperty('--rise', rise.toFixed(4));
    });
  };

  const request = () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  };

  // Only while the section is near the screen
  new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener('scroll', request, { passive: true });
        request();
      } else {
        window.removeEventListener('scroll', request);
      }
    },
    { rootMargin: '50% 0px' },
  ).observe(track);
  window.addEventListener('resize', request, { passive: true });
  desktop.addEventListener('change', request);
  update();
}

function setupLightbox(section: HTMLElement): void {
  const dialog = section.querySelector<HTMLDialogElement>('[data-gallery-dialog]');
  const photo = dialog?.querySelector<HTMLImageElement>('[data-gallery-photo]');
  const caption = dialog?.querySelector<HTMLElement>('[data-gallery-caption]');
  const counter = dialog?.querySelector<HTMLElement>('[data-gallery-count]');
  if (!dialog || !photo || !caption || !counter) return;

  const tiles = Array.from(section.querySelectorAll<HTMLAnchorElement>('[data-gallery-tile]'));
  // One entry per photo (each shows twice: the wall and the phone carousel)
  const photos: { src: string; caption: string }[] = [];
  tiles.forEach((tile) => {
    photos[Number(tile.dataset.galleryTile)] = { src: tile.href, caption: tile.dataset.caption ?? '' };
  });
  const total = twoDigits(photos.length);
  let current = 0;
  let opener: HTMLElement | null = null;

  const show = (index: number) => {
    current = (index + photos.length) % photos.length;
    const { src, caption: text } = photos[current];
    photo.src = src;
    caption.textContent = text;
    counter.textContent = `${twoDigits(current + 1)} / ${total}`;
  };

  tiles.forEach((tile) => {
    tile.addEventListener('click', (event) => {
      event.preventDefault();
      opener = tile;
      show(Number(tile.dataset.galleryTile));
      dialog.showModal();
    });
  });

  dialog.querySelector('[data-gallery-previous]')?.addEventListener('click', () => show(current - 1));
  dialog.querySelector('[data-gallery-next]')?.addEventListener('click', () => show(current + 1));
  dialog.querySelector('[data-gallery-close]')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  // A click beside the photo and the bar closes it
  dialog.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    if (target === dialog || target.classList.contains('gallery-dialog__frame')) dialog.close();
  });
  dialog.addEventListener('close', () => opener?.focus());
}

export function initAboutGallery(): void {
  document.querySelectorAll<HTMLElement>('[data-gallery]').forEach((track) => {
    if (track.dataset.galleryReady) return;
    track.dataset.galleryReady = 'true';
    if (!prefersReducedMotion()) setupRise(track);
    const section = track.closest<HTMLElement>('section');
    if (section) setupLightbox(section);
  });
}
