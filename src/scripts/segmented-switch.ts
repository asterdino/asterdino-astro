/**
 * Two-way pill switch (components/ui/SegmentedSwitch.astro).
 *
 * Markup: a [data-segmented-switch] group with data-target (an element id)
 * and two buttons, each with data-value. Pressing one marks it
 * aria-pressed, moves the thumb (data-selected="0" | "1") and writes its
 * value to the target's data-show; the section's CSS does the rest.
 * Arrow keys move between the two options.
 */
export function initSegmentedSwitches(): void {
  document.querySelectorAll<HTMLElement>('[data-segmented-switch]').forEach((root) => {
    if (root.dataset.ready) return;
    root.dataset.ready = 'true';

    const options = Array.from(root.querySelectorAll<HTMLButtonElement>('button[data-value]'));
    const target = document.getElementById(root.dataset.target ?? '');
    if (!target || options.length === 0) return;

    const select = (index: number) => {
      options.forEach((option, i) => option.setAttribute('aria-pressed', String(i === index)));
      root.dataset.selected = String(index);
      target.dataset.show = options[index].dataset.value;
    };

    options.forEach((option, index) => {
      option.addEventListener('click', () => select(index));
      option.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        const next = (index + (event.key === 'ArrowRight' ? 1 : options.length - 1)) % options.length;
        select(next);
        options[next].focus();
      });
    });
  });
}
