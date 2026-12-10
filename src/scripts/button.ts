/**
 * Button arrow (Button.astro): keeps it moving forward.
 *
 * The arrow runs round a loop: in through the right end to the active spot
 * at the start, then straight back across, through the label, to the rest
 * spot. CSS transitions alone can only head back to the rest value, so
 * leaving would play the way in backwards. Instead this script counts laps:
 * --button-tip and --button-tail are set to a running number, whole at rest
 * and halfway when active, and every change of state sends both to the next
 * such stop ahead of where the tip is now. The arrow so always carries on to
 * the right, even when the pointer leaves halfway through.
 *
 * CSS keeps the drawing and every timing (it reads only where in its lap
 * each value is). Without this script the CSS fallback plays the way in
 * backwards on leave. It also marks each change on data-button-state, which
 * starts the label's little bounce.
 */
import { readToken } from './utils';

const SELECTOR = '.button--arrow';
/* Where in a lap each state sits */
const REST = 0;
const ACTIVE = 0.5;
/* Slack when the tip is already at a stop */
const EPSILON = 0.001;

/** The first stop at `phase` within a lap, at or ahead of `value` */
const nextStop = (value: number, phase: number): number => Math.ceil(value - phase - EPSILON) + phase;

export function initButtons(): void {
  document.querySelectorAll<HTMLElement>(SELECTOR).forEach(setup);
}

function setup(button: HTMLElement): void {
  const canHover = window.matchMedia('(hover: hover)');
  let hovered = false;
  let focused = false;
  let pressed = false;
  let active = false;

  const send = (stop: number) => {
    button.style.setProperty('--button-tip', String(stop));
    button.style.setProperty('--button-tail', String(stop));
  };

  const update = () => {
    const next = hovered || focused || pressed;
    if (next === active) return;
    active = next;
    /* Starts the label's bounce (Button.astro); unset until the first change */
    button.dataset.buttonState = active ? 'active' : 'rest';
    const tip = Number.parseFloat(readToken('--button-tip', button)) || 0;
    send(nextStop(tip, active ? ACTIVE : REST));
  };

  /* Hover only where it's real, as in the CSS, so taps don't stick */
  button.addEventListener('pointerenter', (event) => {
    hovered = canHover.matches && event.pointerType !== 'touch';
    update();
  });
  button.addEventListener('pointerleave', () => {
    hovered = false;
    pressed = false;
    update();
  });
  button.addEventListener('pointerdown', () => {
    pressed = true;
    update();
  });
  for (const type of ['pointerup', 'pointercancel']) {
    button.addEventListener(type, () => {
      pressed = false;
      update();
    });
  }
  button.addEventListener('focus', () => {
    focused = button.matches(':focus-visible');
    update();
  });
  button.addEventListener('blur', () => {
    focused = false;
    update();
  });

  /* From here on the script owns the values, not the :hover rules */
  send(REST);
}
