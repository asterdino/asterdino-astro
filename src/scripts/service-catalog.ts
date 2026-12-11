/**
 * The services overview (ServiceCatalog): the picture beside each chapter
 * follows its open row. faq.ts opens and closes the rows; this only watches
 * which one is open and shows its picture. When the open row closes and
 * none is open, the last picture stays.
 */
export function initServiceCatalog(): void {
  document.querySelectorAll<HTMLElement>('[data-catalog]').forEach((chapter) => {
    const rows = Array.from(chapter.querySelectorAll<HTMLDetailsElement>('[data-catalog-row]'));
    const pictures = Array.from(chapter.querySelectorAll<HTMLElement>('[data-catalog-media]'));

    const show = () => {
      const open = rows.find((row) => row.open && !row.classList.contains('is-closing'));
      if (!open) return;
      const index = open.dataset.catalogRow;
      pictures.forEach((picture) =>
        picture.toggleAttribute('data-active', picture.dataset.catalogMedia === index),
      );
    };

    rows.forEach((row) => {
      row.querySelector('summary')?.addEventListener('click', () => requestAnimationFrame(show));
      row.addEventListener('toggle', show);
    });
  });
}
