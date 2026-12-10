/**
 * ShareLinks' copy button: copies the article's address, shows a check and
 * "Link copied" for a moment, then goes back. If the clipboard can't be
 * used the click carries on as a normal link to the article.
 */
const DONE_MS = 2400;

export function initShareLinks(): void {
  document.querySelectorAll<HTMLElement>('[data-share]').forEach((share) => {
    const button = share.querySelector<HTMLAnchorElement>('[data-share-copy]');
    const status = share.querySelector<HTMLElement>('[data-share-status]');
    if (!button || !navigator.clipboard) return;
    let timer: number | undefined;

    button.addEventListener('click', async (event) => {
      event.preventDefault();
      try {
        await navigator.clipboard.writeText(button.href);
      } catch {
        window.location.href = button.href;
        return;
      }
      button.setAttribute('data-copied', '');
      if (status) status.textContent = status.dataset.copied ?? '';
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        button.removeAttribute('data-copied');
        if (status) status.textContent = '';
      }, DONE_MS);
    });
  });
}
