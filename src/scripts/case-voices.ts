/**
 * Client voices (components/case-studies/CaseVoices.astro): the round
 * [data-voices-toggle] button stops or starts both gliding rows. It flips
 * the [data-voices] root's data-playing ("true" / "false"), which the CSS
 * reads, and swaps its own label (data-label-pause / data-label-play).
 * The rows also stop while off screen, so they cost nothing out of view.
 */
export function initCaseVoices(): void {
  document.querySelectorAll<HTMLElement>('[data-voices]').forEach((root) => {
    const toggle = root.querySelector<HTMLButtonElement>('[data-voices-toggle]');
    if (!toggle) return;

    let chosen = true; // the visitor's choice
    let onScreen = false;

    const render = () => {
      root.dataset.playing = String(chosen && onScreen);
      toggle.setAttribute(
        'aria-label',
        (chosen ? toggle.dataset.labelPause : toggle.dataset.labelPlay) ?? '',
      );
      toggle.dataset.chosen = String(chosen);
    };

    toggle.addEventListener('click', () => {
      chosen = !chosen;
      render();
    });

    new IntersectionObserver((entries) => {
      onScreen = entries.some((entry) => entry.isIntersecting);
      render();
    }).observe(root);

    render();
  });
}
