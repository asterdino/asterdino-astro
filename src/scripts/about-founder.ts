/**
 * "Read more" folds ([data-expand]): each [data-expand-toggle] button opens
 * or closes the fold its aria-controls names. The fold's card gets
 * data-open (its CSS unfolds the row and turns the + into a −), the button
 * aria-expanded, and its label ([data-expand-label]) swaps between
 * data-label-more and data-label-less. Used by the founder card on the
 * about page.
 */
export function initExpanders(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-expand-toggle]').forEach((toggle) => {
    if (toggle.dataset.expandReady) return;
    toggle.dataset.expandReady = 'true';
    const card = toggle.closest<HTMLElement>('[data-expand]');
    const label = toggle.querySelector<HTMLElement>('[data-expand-label]');
    if (!card) return;

    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      card.toggleAttribute('data-open', open);
      if (label) label.textContent = (open ? toggle.dataset.labelLess : toggle.dataset.labelMore) ?? '';
    });
  });
}
