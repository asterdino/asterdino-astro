/**
 * The brand story card and its dialog (about/BrandStory.astro), in the
 * about page's founder section.
 *
 * Brand story card: the words take turns every WORD_TIME while the card is
 * on screen; the leaving word is marked data-state="out", the arriving one
 * "in", and the dot under it data-current.
 *
 * Brand story dialog: the card's button opens it as a modal; the close
 * button, Escape or a click on the dimmed page closes it and focus goes
 * back to the button. Each time it opens, and on "Replay", the art plays
 * again (data-play is taken off and put back).
 *
 * Reduced motion: the words stay on the first, and the art draws at once
 * (its CSS has no motion).
 */
import { prefersReducedMotion } from './utils';

const WORD_TIME = 2200;

function setupWords(card: HTMLElement): void {
  const words = Array.from(card.querySelectorAll<HTMLElement>('[data-story-word]'));
  const dots = Array.from(card.querySelectorAll<HTMLElement>('.story-card__dot'));
  if (words.length < 2 || prefersReducedMotion()) return;

  let current = 0;
  let timer = 0;

  const show = (next: number) => {
    words.forEach((word, index) => {
      if (index === next) word.dataset.state = 'in';
      else if (index === current) word.dataset.state = 'out';
      else delete word.dataset.state;
    });
    dots.forEach((dot, index) => dot.toggleAttribute('data-current', index === next));
    current = next;
  };

  const run = (on: boolean) => {
    window.clearInterval(timer);
    if (on) timer = window.setInterval(() => show((current + 1) % words.length), WORD_TIME);
  };

  new IntersectionObserver(([entry]) => run(entry.isIntersecting)).observe(card);
}

function setupDialog(): void {
  const dialog = document.querySelector<HTMLDialogElement>('[data-story-dialog]');
  const opener = document.querySelector<HTMLElement>('[data-story-open]');
  const art = dialog?.querySelector<HTMLElement>('[data-story-art]');
  if (!dialog || !opener) return;

  const replay = () => {
    if (!art) return;
    delete art.dataset.play;
    // Read layout so the animations start again from the top
    void art.offsetWidth;
    art.dataset.play = '';
  };

  opener.addEventListener('click', () => {
    dialog.showModal();
    replay();
  });
  dialog.addEventListener('close', () => opener.focus());
  dialog.querySelector('[data-story-close]')?.addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-story-replay]')?.addEventListener('click', replay);
  // A click on the dimmed page (the dialog box itself, outside the sheet)
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

export function initBrandStory(): void {
  document.querySelectorAll<HTMLElement>('[data-story-card]').forEach(setupWords);
  setupDialog();
}
