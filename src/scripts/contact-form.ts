/**
 * Progressive enhancement for the contact form.
 *  - Native constraint validation with accessible error states.
 *  - When `site.contact.formEndpoint` is set, submits via fetch (JSON accept).
 *  - Without an endpoint (development), it simulates success so the UX can
 *    be reviewed end-to-end.
 */
export function initContactForm(): void {
  document.querySelectorAll<HTMLFormElement>('[data-contact-form]').forEach((form) => {
    const status = form.querySelector<HTMLElement>('[data-form-status]');
    const submit = form.querySelector<HTMLButtonElement>('[type="submit"]');
    const endpoint = form.dataset.endpoint ?? '';
    const successMessage = form.dataset.success ?? 'Thank you!';

    const setStatus = (message: string) => {
      if (status) status.textContent = message;
    };

    form.addEventListener('input', (event) => {
      const field = event.target as HTMLInputElement;
      if (field.getAttribute('aria-invalid') === 'true' && field.checkValidity()) {
        field.removeAttribute('aria-invalid');
      }
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const invalid = Array.from(
        form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea, select'),
      ).filter((field) => !field.checkValidity());

      invalid.forEach((field) => field.setAttribute('aria-invalid', 'true'));
      if (invalid.length > 0) {
        invalid[0]?.focus();
        setStatus('Please fill in the highlighted fields.');
        return;
      }

      submit?.setAttribute('disabled', '');
      setStatus('Sending…');

      try {
        if (endpoint) {
          const response = await fetch(endpoint, {
            method: 'POST',
            body: new FormData(form),
            headers: { Accept: 'application/json' },
          });
          if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        } else {
          await new Promise((resolve) => window.setTimeout(resolve, 600));
        }
        form.reset();
        setStatus(successMessage);
      } catch {
        setStatus('Something went wrong. Please email us directly.');
      } finally {
        submit?.removeAttribute('disabled');
      }
    });
  });
}
