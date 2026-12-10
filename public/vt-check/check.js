// Page transition diagnostics for phones without a console. Loaded in the
// head of /vt-check/ pages. Opening one switches on logging for this tab;
// the site's own pages then log too (see PageTransition.astro).
(() => {
  sessionStorage.setItem('vt-debug', '1');

  const log = (entry) => {
    const list = JSON.parse(sessionStorage.getItem('vt-log') || '[]');
    list.push({ at: new Date().toLocaleTimeString(), ...entry });
    sessionStorage.setItem('vt-log', JSON.stringify(list.slice(-40)));
    render();
  };

  addEventListener('pageswap', (event) => {
    if (!event.viewTransition) log({ side: 'leave', page: location.pathname, offered: false });
  });

  addEventListener('pagereveal', (event) => {
    const entry = {
      side: 'arrive',
      page: location.pathname,
      how: window.navigation?.activation?.navigationType ?? '?',
      offered: !!event.viewTransition,
    };
    if (!event.viewTransition) return log(entry);
    event.viewTransition.ready.then(
      () => log({ ...entry, result: 'ran' }),
      (error) => log({ ...entry, result: `skipped: ${error.name}: ${error.message}` }),
    );
  });

  function render() {
    const box = document.getElementById('log');
    if (!box) return;
    const list = JSON.parse(sessionStorage.getItem('vt-log') || '[]');
    box.textContent = list.length
      ? list
          .slice()
          .reverse()
          .map((e) => {
            const verdict =
              e.side === 'leave'
                ? 'NOT offered by the page left'
                : e.offered
                  ? e.result
                  : 'NO transition arrived';
            return `${e.at}  ${e.side === 'leave' ? 'left  ' : 'arrived'} ${e.page}  (${e.how ?? ''})\n          → ${verdict}`;
          })
          .join('\n')
      : 'Nothing yet. Tap a link below.';
  }

  addEventListener('DOMContentLoaded', () => {
    const facts = {
      Browser: navigator.userAgent,
      'Reduced motion': matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'ON (transitions turned off on purpose)'
        : 'off',
      'View transitions (same page)': 'startViewTransition' in document ? 'yes' : 'NO',
      'View transitions (between pages)': 'onpagereveal' in window ? 'yes' : 'NO',
      'Navigation API': 'navigation' in window ? 'yes' : 'no',
      'Data saver': navigator.connection?.saveData ? 'ON' : 'off',
      Screen: `${innerWidth}×${innerHeight} @${devicePixelRatio}x`,
    };
    document.getElementById('facts').innerHTML = Object.entries(facts)
      .map(([k, v]) => `<dt>${k}</dt><dd>${v.replace(/</g, '&lt;')}</dd>`)
      .join('');

    document.getElementById('same-page').addEventListener('click', async (event) => {
      const out = document.getElementById('same-page-result');
      if (!document.startViewTransition) return (out.textContent = 'Not supported in this browser.');
      const vt = document.startViewTransition(() => document.body.classList.toggle('flipped'));
      try {
        await vt.ready;
        out.textContent = 'Ran ✓ (did the page slide?)';
      } catch (error) {
        out.textContent = `Skipped: ${error.name}: ${error.message}`;
      }
      event.target.blur();
    });

    document.getElementById('clear').addEventListener('click', () => {
      sessionStorage.removeItem('vt-log');
      render();
    });

    render();
  });
})();
