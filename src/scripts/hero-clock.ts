/**
 * The studio's live local time in the hero, the same for every visitor.
 *
 * Markup: a [data-hero-clock] element (hidden until this runs) with the
 * studio's IANA time zone in data-zone, holding a [data-hero-clock-time]
 * <time>. The city and country under it are plain text in the markup.
 *
 * Time: "1:20 pm" in that zone, updated on each new minute.
 */
export function initHeroClock(): void {
  document.querySelectorAll<HTMLElement>('[data-hero-clock]').forEach((clock) => {
    if (clock.dataset.ready) return;
    clock.dataset.ready = 'true';

    const time = clock.querySelector<HTMLTimeElement>('[data-hero-clock-time]');
    const timeZone = clock.dataset.zone;
    if (!time || !timeZone) return;

    const display = new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit' });
    const machine = new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    });

    const render = () => {
      const now = new Date();
      time.textContent = display.format(now).toLowerCase();
      time.dateTime = machine.format(now);
      // Wake again just after the next minute starts
      window.setTimeout(render, 60_000 - (now.getTime() % 60_000) + 50);
    };

    render();
    clock.hidden = false;
  });
}
