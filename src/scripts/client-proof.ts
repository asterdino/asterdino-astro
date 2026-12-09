/**
 * Person cards in the client proof's avatar stack (components/ui/ClientProof.astro,
 * in the hero and the contact section).
 *
 * Markup: each [data-proof-person] holds a button (aria-controls → its card).
 * CSS opens the card on hover (pointer devices) and on keyboard focus; this
 * adds what CSS can't:
 *  - A click or tap on the avatar pins the card open (data-open), which is
 *    how phones open it. Opening one closes the others; a click elsewhere
 *    closes them all (across every stack on the page).
 *  - Escape closes the open card and hides a hovered or focused one
 *    (data-dismissed) until the pointer or focus leaves that person.
 */
export function initClientProof(): void {
  const people = [...document.querySelectorAll<HTMLElement>('[data-proof-person]')];
  if (!people.length || people[0].dataset.ready) return;

  const setOpen = (person: HTMLElement, open: boolean) => {
    person.toggleAttribute('data-open', open);
    person.querySelector('button')?.setAttribute('aria-expanded', String(open));
  };

  people.forEach((person) => {
    person.dataset.ready = 'true';
    const button = person.querySelector('button');

    button?.addEventListener('click', () => {
      const open = !person.hasAttribute('data-open');
      people.forEach((other) => setOpen(other, other === person && open));
      person.removeAttribute('data-dismissed');
    });

    const undismiss = () => person.removeAttribute('data-dismissed');
    person.addEventListener('pointerleave', undismiss);
    person.addEventListener('focusout', (event) => {
      if (!person.contains(event.relatedTarget as Node | null)) undismiss();
    });
  });

  document.addEventListener('click', (event) => {
    const target = event.target as Node;
    people.forEach((person) => {
      if (!person.contains(target)) setOpen(person, false);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    people.forEach((person) => {
      if (person.hasAttribute('data-open') || person.matches(':hover, :focus-within')) {
        setOpen(person, false);
        person.setAttribute('data-dismissed', '');
      }
    });
  });
}
