/**
 * Progressive enhancement for the contact form.
 *  - Native constraint validation with accessible error states.
 *  - When `site.contact.formEndpoint` is set, submits via fetch (JSON accept).
 *  - Without an endpoint (development), it simulates success so the UX can
 *    be reviewed end-to-end.
 *  - Attachments: pick or drop files, capped by count and total size, each
 *    shown as a removable chip.
 */
export function initContactForm(): void {
  document.querySelectorAll<HTMLFormElement>('[data-contact-form]').forEach((form) => {
    const status = form.querySelector<HTMLElement>('[data-form-status]');
    const submit = form.querySelector<HTMLButtonElement>('[type="submit"]');
    const endpoint = form.dataset.endpoint ?? '';
    const successMessage = form.dataset.success ?? 'Thank you!';

    initAttachments(form);

    const setStatus = (message: string) => {
      if (status) status.textContent = message;
    };

    // The browser's own check runs first and stops the submit, so mark the
    // fields it rejects here too
    form.addEventListener(
      'invalid',
      (event) => (event.target as HTMLElement).setAttribute('aria-invalid', 'true'),
      true,
    );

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

/** Runs after the browser has put a form's fields back to their defaults */
function afterReset(form: HTMLFormElement, callback: () => void): void {
  form.addEventListener('reset', () => window.setTimeout(callback));
}

/* ---- Attachments ---------------------------------------------------------- */

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function accepts(file: File, accept: string): boolean {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  return accept
    .split(',')
    .map((type) => type.trim().toLowerCase())
    .some((type) => (type.startsWith('.') ? name.endsWith(type) : file.type === type));
}

function initAttachments(form: HTMLFormElement): void {
  const root = form.querySelector<HTMLElement>('[data-attach]');
  const input = root?.querySelector<HTMLInputElement>('[data-attach-input]');
  const drop = root?.querySelector<HTMLElement>('[data-attach-drop]');
  const list = root?.querySelector<HTMLUListElement>('[data-attach-list]');
  const message = root?.querySelector<HTMLElement>('[data-attach-message]');
  if (!root || !input || !drop || !list || !message) return;

  const maxFiles = Number(root.dataset.maxFiles) || Infinity;
  const maxBytes = Number(root.dataset.maxBytes) || Infinity;
  const removeLabel = root.dataset.msgRemove ?? 'Remove';
  let files: File[] = [];

  const sync = () => {
    const transfer = new DataTransfer();
    files.forEach((file) => transfer.items.add(file));
    input.files = transfer.files;

    list.replaceChildren(
      ...files.map((file, index) => {
        const item = document.createElement('li');
        item.className = 'form__file';

        const name = document.createElement('span');
        name.className = 'form__file-name';
        name.textContent = file.name;
        name.title = file.name;

        const size = document.createElement('span');
        size.className = 'form__file-size';
        size.textContent = formatBytes(file.size);

        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'form__file-remove';
        remove.setAttribute('aria-label', `${removeLabel} ${file.name}`);
        remove.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
        remove.addEventListener('click', () => {
          files = files.filter((_, i) => i !== index);
          message.textContent = '';
          sync();
          input.focus();
        });

        item.append(name, size, remove);
        return item;
      }),
    );
    list.hidden = files.length === 0;
  };

  const add = (incoming: File[]) => {
    let error = '';
    const next = [...files];
    for (const file of incoming) {
      if (next.some((kept) => kept.name === file.name && kept.size === file.size)) continue;
      if (!accepts(file, input.accept)) {
        error = root.dataset.msgBadType ?? '';
        continue;
      }
      if (next.length >= maxFiles) {
        error = root.dataset.msgTooMany ?? '';
        break;
      }
      const total = next.reduce((sum, kept) => sum + kept.size, 0);
      if (total + file.size > maxBytes) {
        error = root.dataset.msgTooBig ?? '';
        continue;
      }
      next.push(file);
    }
    files = next;
    message.textContent = error;
    sync();
  };

  input.addEventListener('change', () => {
    // The picker replaces the input's list, so add the new picks to ours
    const picked = Array.from(input.files ?? []);
    if (picked.length > 0) add(picked);
    else sync();
  });

  ['dragenter', 'dragover'].forEach((type) =>
    drop.addEventListener(type, (event) => {
      event.preventDefault();
      drop.classList.add('is-dragging');
    }),
  );
  ['dragleave', 'dragend', 'drop'].forEach((type) =>
    drop.addEventListener(type, () => drop.classList.remove('is-dragging')),
  );
  drop.addEventListener('drop', (event) => {
    event.preventDefault();
    add(Array.from(event.dataTransfer?.files ?? []));
  });

  afterReset(form, () => {
    files = [];
    message.textContent = '';
    sync();
  });
}
