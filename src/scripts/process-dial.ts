/**
 * How it works: the process dial (components/sections/ProcessDial.astro).
 *
 * The stage is sticky; the runway under it is one --dial-step-scroll per
 * step. Everything on the stage follows one number, the dial position f
 * (0 at the first step, 1 at the second…), read from how far the runway
 * has scrolled, so it moves exactly with the page (no snapping):
 *  - the wheel turns by f steps (--dial-progress)
 *  - each step sits (i - f) steps from the centre (--dial-offset), fading
 *    and blurring with the distance (--dial-dist, --dial-soft) until it is
 *    all but gone a step away, so one step shows at a time
 *  - the photo frame shows photo floor(f) turning into the next one
 * Each number on the dial is a button that scrolls to its step.
 */
import { clamp, prefersReducedMotion } from './utils';
import { createWave, type Wave } from './process-dial-wave';

const pad = (n: number) => String(n).padStart(2, '0');

export function initProcessDial(): void {
  document.querySelectorAll<HTMLElement>('[data-dial]').forEach(setup);
}

function setup(track: HTMLElement): void {
  const stage = track.querySelector<HTMLElement>('[data-dial-stage]');
  const runway = track.querySelector<HTMLElement>('[data-dial-runway]');
  const frame = track.querySelector<HTMLElement>('[data-dial-frame]');
  const canvas = track.querySelector<HTMLCanvasElement>('[data-dial-canvas]');
  const counter = track.querySelector<HTMLElement>('[data-dial-index]');
  const steps = [...track.querySelectorAll<HTMLElement>('[data-dial-step]')];
  const nums = [...track.querySelectorAll<HTMLElement>('[data-dial-num]')];
  const photos = [...track.querySelectorAll<HTMLElement>('.dial__photo')];
  const images = [...track.querySelectorAll<HTMLImageElement>('img[data-dial-image]')];
  const last = steps.length - 1;
  if (!stage || !runway || last < 1) return;

  /** Where the dial is: 0 at the first step, `last` at the final one */
  const dialAt = () => {
    // the stage pins once the track's top reaches the stage's sticky top
    const pinAt = parseFloat(getComputedStyle(stage).top) || 0;
    const scrolled = pinAt - track.getBoundingClientRect().top;
    return clamp(scrolled / Math.max(1, runway.offsetHeight), 0, 1) * last;
  };

  let wave: Wave | null = null;
  let f = -1;
  let active = 0;

  const render = () => {
    const next = dialAt();
    if (Math.abs(next - f) < 0.0005) return;
    f = next;
    track.style.setProperty('--dial-progress', f.toFixed(4));

    steps.forEach((step, i) => {
      const offset = i - f;
      const away = Math.abs(offset);
      // fading from the centre out; sharp for the last stretch into the
      // centre, then blurring until it is fully soft a step away
      const soft = clamp((away - 0.18) / 0.82, 0, 1);
      step.style.setProperty('--dial-offset', offset.toFixed(4));
      step.style.setProperty('--dial-dist', Math.min(away, 1).toFixed(4));
      step.style.setProperty('--dial-soft', soft.toFixed(4));
      step.toggleAttribute('data-far', away > 1.5);
    });

    photos.forEach((photo, i) =>
      photo.style.setProperty('--dial-dist', Math.min(Math.abs(i - f), 1).toFixed(4)),
    );
    wave?.draw(f);

    const now = clamp(Math.round(f), 0, last);
    if (now !== active) {
      active = now;
      nums.forEach((num, i) => num.classList.toggle('is-active', i === now));
      steps.forEach((step, i) => step.classList.toggle('is-active', i === now));
      if (counter) counter.textContent = pad(now + 1);
    }
  };

  // A step's number on the dial scrolls the page to that step
  const goTo = (index: number) => {
    const pinAt = parseFloat(getComputedStyle(stage).top) || 0;
    const top =
      track.getBoundingClientRect().top + window.scrollY - pinAt + (index / last) * runway.offsetHeight;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };
  track
    .querySelectorAll<HTMLElement>('[data-dial-go]')
    .forEach((button) => button.addEventListener('click', () => goTo(Number(button.dataset.dialGo))));

  let queued = false;
  const queueRender = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      render();
    });
  };
  window.addEventListener('scroll', queueRender, { passive: true });
  window.addEventListener('resize', queueRender, { passive: true });

  // The wave needs every photo; it loads them when the section is about a
  // screen away, and until it is ready the photos crossfade on their own
  if (frame && canvas && images.length === steps.length && !prefersReducedMotion()) {
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        near.disconnect();
        createWave(canvas, images, frame).then((created) => {
          if (!created) return;
          wave = created;
          frame.toggleAttribute('data-gl', true);
          wave.draw(Math.max(f, 0));
        });
      },
      { rootMargin: '100% 0px' },
    );
    near.observe(track);
  }

  render();
}
