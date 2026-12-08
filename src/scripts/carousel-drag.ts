/**
 * Grab-and-throw for a scrolling carousel track, with a mouse.
 *
 * Touch and trackpads already scroll the track natively, so this only takes
 * over for a mouse: press and drag to move the row, let go mid-swipe and it
 * glides on, slowing down, then settles on the nearest card.
 *
 * Grabbed, the cards shrink to --scale-grab, rippling out from the one in
 * hand; let go, they spring back to size on --ease-spring, rippling out from
 * the middle. While held the track gets [data-dragging] (grabbing cursor, see
 * "Carousel drag" in styles/utilities.css) and its snapping is switched off
 * inline. A drag never fires the click of a link or button it started on.
 *
 * The track gets [data-draggable] only while it can actually scroll, so the
 * grab cursor never shows on a row that fits.
 */
import { clamp, prefersReducedMotion, readToken } from './utils';

/** Pixels the pointer must move before a press becomes a drag */
const THRESHOLD = 6;
/** How far ahead a release throws the row: milliseconds of its speed */
const THROW = 260;
/** Glide duration per pixel travelled, and its bounds (ms) */
const GLIDE_PER_PX = 0.9;
const GLIDE_MIN = 280;
const GLIDE_MAX = 900;
/** Only pointer samples this recent (ms) count towards the release speed */
const SAMPLE_WINDOW = 100;

/** Card shrink on grab: duration, and the delay between neighbours (ms) */
const SQUEEZE = 500;
const SQUEEZE_STAGGER = 35;
/** Card spring back on release: duration, and the delay between neighbours */
const SPRING = 1100;
const SPRING_STAGGER = 30;
/** easeOutQuart: the shrink starts quick and eases into place */
const SQUEEZE_EASE = 'cubic-bezier(0.165, 0.84, 0.44, 1)';

/** easeOutCubic: fast start, soft landing, like a thrown card slowing down */
const easeOut = (t: number) => 1 - (1 - t) ** 3;

export function setupCarouselDrag(track: HTMLElement): () => void {
  let pointerId = -1;
  let startX = 0;
  let startScroll = 0;
  let dragging = false;
  let glide = 0;
  let samples: { x: number; t: number }[] = [];

  const maxScroll = () => track.scrollWidth - track.clientWidth;
  const slides = () => Array.from(track.children) as HTMLElement[];

  /** Scale every card to `to`, each starting `stagger` ms after the one
   *  before it, counted out from card `from` */
  const scaleCards = (to: number, from: number, duration: number, easing: string, stagger: number) => {
    slides().forEach((slide, index) => {
      const current = getComputedStyle(slide).scale;
      slide.getAnimations().forEach((animation) => {
        if (animation instanceof CSSAnimation || animation instanceof CSSTransition) return;
        animation.cancel();
      });
      slide.animate([{ scale: current === 'none' ? '1' : current }, { scale: String(to) }], {
        duration,
        easing,
        delay: Math.abs(index - from) * stagger,
        fill: 'both',
      });
    });
  };

  const squeeze = (target: EventTarget | null) => {
    if (prefersReducedMotion()) return;
    const list = slides();
    const hit = list.findIndex((slide) => slide.contains(target as Node));
    const scale = parseFloat(readToken('--scale-grab')) || 1;
    scaleCards(scale, hit >= 0 ? hit : (list.length - 1) / 2, SQUEEZE, SQUEEZE_EASE, SQUEEZE_STAGGER);
  };

  const springBack = () => {
    if (prefersReducedMotion()) return;
    const spring = readToken('--ease-spring');
    const easing = CSS.supports('transition-timing-function', spring) ? spring : SQUEEZE_EASE;
    scaleCards(1, (slides().length - 1) / 2, SPRING, easing, SPRING_STAGGER);
  };

  /** Scroll offsets at which each card is snapped, honouring its snap-align */
  const snapPoints = () => {
    const view = track.getBoundingClientRect();
    const style = getComputedStyle(track);
    const padStart = parseFloat(style.scrollPaddingLeft) || 0;
    const padEnd = parseFloat(style.scrollPaddingRight) || 0;
    const max = maxScroll();
    return slides().map((slide) => {
      // The card may be mid-shrink: its centre holds still, so measure from
      // that with its unscaled width
      const box = slide.getBoundingClientRect();
      const middle = box.left + box.width / 2;
      const half = slide.offsetWidth / 2;
      const align = getComputedStyle(slide).scrollSnapAlign.split(' ').pop();
      let offset = middle - half - view.left - padStart;
      if (align === 'center') offset = middle - (view.left + view.width / 2);
      else if (align === 'end') offset = middle + half - view.right + padEnd;
      return clamp(track.scrollLeft + offset, 0, max);
    });
  };

  /** The snap point closest to a scroll offset */
  const nearest = (aim: number) => {
    const points = snapPoints();
    if (!points.length) return clamp(aim, 0, maxScroll());
    return points.reduce((best, point) => (Math.abs(point - aim) < Math.abs(best - aim) ? point : best));
  };

  /** Hold: snapping and smooth scrolling off, so the row follows exactly */
  const hold = () => {
    track.setAttribute('data-dragging', '');
    track.style.scrollSnapType = 'none';
    track.style.scrollBehavior = 'auto';
  };

  const finish = () => {
    track.removeAttribute('data-dragging');
    track.style.removeProperty('scroll-snap-type');
    track.style.removeProperty('scroll-behavior');
  };

  /** Glide from where the row is to `target`, then hand back to snapping */
  const glideTo = (target: number) => {
    const from = track.scrollLeft;
    const distance = target - from;
    if (Math.abs(distance) < 1 || prefersReducedMotion()) {
      track.scrollLeft = target;
      finish();
      return;
    }
    const duration = clamp(Math.abs(distance) * GLIDE_PER_PX, GLIDE_MIN, GLIDE_MAX);
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      track.scrollLeft = from + distance * easeOut(t);
      if (t < 1) glide = requestAnimationFrame(step);
      else finish();
    };
    glide = requestAnimationFrame(step);
  };

  const stopGlide = () => cancelAnimationFrame(glide);

  const onDown = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    if (maxScroll() <= 1) return;
    stopGlide();
    pointerId = event.pointerId;
    startX = event.clientX;
    startScroll = track.scrollLeft;
    dragging = false;
    samples = [{ x: event.clientX, t: event.timeStamp }];
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerId !== pointerId) return;
    const dx = event.clientX - startX;
    if (!dragging) {
      if (Math.abs(dx) < THRESHOLD) return;
      dragging = true;
      hold();
      squeeze(event.target);
      track.setPointerCapture(pointerId);
    }
    event.preventDefault();
    track.scrollLeft = startScroll - dx;
    samples.push({ x: event.clientX, t: event.timeStamp });
    while (samples.length > 2 && event.timeStamp - samples[0].t > SAMPLE_WINDOW) samples.shift();
  };

  const onUp = (event: PointerEvent) => {
    if (event.pointerId !== pointerId) return;
    pointerId = -1;
    // A press that caught a glide but never moved: hand back to snapping
    if (!dragging) {
      if (track.hasAttribute('data-dragging')) glideTo(nearest(track.scrollLeft));
      return;
    }
    if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);

    // Swallow the click that follows the release, so a drag never opens a
    // link. If no click follows (released off the track), drop the guard.
    const guard = (click: MouseEvent) => {
      click.preventDefault();
      click.stopPropagation();
    };
    track.addEventListener('click', guard, { capture: true, once: true });
    setTimeout(() => track.removeEventListener('click', guard, { capture: true }), 0);
    dragging = false;
    springBack();

    // Release speed (px/ms) from the last few samples: throw the row that
    // much further, then land on the card nearest that spot
    const first = samples[0];
    const last = samples[samples.length - 1];
    const elapsed = last.t - first.t;
    const velocity = elapsed > 0 ? (last.x - first.x) / elapsed : 0;
    const aim = track.scrollLeft - velocity * THROW;
    glideTo(nearest(aim));
  };

  // Links and images inside cards would otherwise start a native drag
  const onDragStart = (event: DragEvent) => event.preventDefault();

  track.addEventListener('pointerdown', onDown);
  track.addEventListener('pointermove', onMove);
  track.addEventListener('pointerup', onUp);
  track.addEventListener('pointercancel', onUp);
  track.addEventListener('dragstart', onDragStart);

  /** Call on scroll or resize: shows the grab cursor only when it can move */
  return () => track.toggleAttribute('data-draggable', maxScroll() > 1);
}
