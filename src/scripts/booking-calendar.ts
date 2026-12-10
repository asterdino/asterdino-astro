/**
 * The booking calendar (BookingCalendar): the site's own month grid and
 * time pills, filled with free times from cal.com.
 *
 *  - Each month's free times come from cal.com's public slots service
 *    (no key needed), in the visitor's own time zone, once per month shown.
 *    Days without a free time are disabled. The first free day is chosen.
 *  - The arrows run from this month to the month 60 days ahead.
 *  - Picking a time opens the confirm step (data-step="confirm") with the
 *    time in words. Confirming sends the visitor to the event's cal.com page
 *    with the day, the time, their name, email and note filled in.
 *  - If cal.com can't be reached, the times make way for a link to that page.
 */
import { prefersReducedMotion } from './utils';

const SLOTS_API = 'https://api.cal.com/v2/slots';
const API_VERSION = '2024-09-04';
/** How far ahead the visitor can book */
const HORIZON_DAYS = 60;

type Slots = Map<string, Date[]>;

const pad = (n: number) => String(n).padStart(2, '0');
const monthKey = (y: number, m: number) => `${y}-${pad(m)}`;

/** "2026-12-10" for a moment, in a time zone */
const dayKey = (date: Date, zone: string) =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: zone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);

async function fetchMonth(user: string, event: string, y: number, m: number, zone: string): Promise<Slots> {
  const last = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const query = new URLSearchParams({
    username: user,
    eventTypeSlug: event,
    start: `${monthKey(y, m)}-01`,
    end: `${monthKey(y, m)}-${pad(last)}`,
    timeZone: zone,
  });
  const response = await fetch(`${SLOTS_API}?${query}`, { headers: { 'cal-api-version': API_VERSION } });
  if (!response.ok) throw new Error(`cal.com slots: ${response.status}`);

  const json = (await response.json()) as { data?: Record<string, ({ start?: string } | string)[]> };
  const slots: Slots = new Map();
  for (const list of Object.values(json.data ?? {})) {
    for (const slot of list ?? []) {
      const start = typeof slot === 'string' ? slot : slot.start;
      if (!start) continue;
      const date = new Date(start);
      const key = dayKey(date, zone);
      slots.set(key, [...(slots.get(key) ?? []), date]);
    }
  }
  slots.forEach((list) => list.sort((a, b) => a.getTime() - b.getTime()));
  return slots;
}

function initBooking(root: HTMLElement): void {
  const find = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector);
  const monthName = find('[data-booking-month]');
  const prev = find<HTMLButtonElement>('[data-booking-prev]');
  const next = find<HTMLButtonElement>('[data-booking-next]');
  const days = find('[data-booking-days]');
  const dayName = find('[data-booking-day]');
  const zoneLine = find('[data-booking-zone]');
  const slotList = find('[data-booking-slots]');
  const confirm = find('[data-booking-confirm]');
  const when = find('[data-booking-when]');
  const form = find<HTMLFormElement>('[data-booking-form]');
  const status = find('[data-booking-status]');
  if (
    !monthName ||
    !prev ||
    !next ||
    !days ||
    !dayName ||
    !zoneLine ||
    !slotList ||
    !confirm ||
    !when ||
    !form
  )
    return;

  const { calUser = '', calEvent = '', href = '' } = root.dataset;
  const minutes = Number(root.dataset.minutes) || 30;
  const msg = (key: string) => root.dataset[key] ?? '';
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';

  const monthFormat = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const dayFormat = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  });
  const timeFormat = new Intl.DateTimeFormat(undefined, {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: zone,
  });
  const dayLabel = (key: string) => dayFormat.format(new Date(`${key}T12:00:00Z`));

  const today = dayKey(new Date(), zone);
  const last = dayKey(new Date(Date.now() + HORIZON_DAYS * 864e5), zone);
  const first = { y: Number(today.slice(0, 4)), m: Number(today.slice(5, 7)) };
  const end = { y: Number(last.slice(0, 4)), m: Number(last.slice(5, 7)) };
  const shown = { ...first };

  const months = new Map<string, Promise<Slots>>();
  let slots: Slots = new Map();
  let pickedDay: string | null = null;
  let pickedTime: Date | null = null;

  zoneLine.textContent = msg('msgZone').replace('{zone}', zone.split('/').pop()?.replace(/_/g, ' ') ?? zone);

  const load = (y: number, m: number) => {
    const key = monthKey(y, m);
    if (!months.has(key)) {
      const request = fetchMonth(calUser, calEvent, y, m, zone);
      request.catch(() => months.delete(key));
      months.set(key, request);
    }
    return months.get(key)!;
  };

  const hideConfirm = () => {
    pickedTime = null;
    delete root.dataset.step;
    confirm.hidden = true;
  };

  const drawDays = () => {
    const lead = (new Date(Date.UTC(shown.y, shown.m - 1, 1)).getUTCDay() + 6) % 7;
    const count = new Date(Date.UTC(shown.y, shown.m, 0)).getUTCDate();
    const cells: HTMLElement[] = Array.from({ length: lead }, () => document.createElement('span'));

    for (let day = 1; day <= count; day++) {
      const key = `${monthKey(shown.y, shown.m)}-${pad(day)}`;
      const open = slots.has(key);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'booking__date';
      button.classList.toggle('is-open', open);
      button.classList.toggle('is-today', key === today);
      button.dataset.day = key;
      button.disabled = !open;
      button.setAttribute('aria-pressed', String(key === pickedDay));
      button.setAttribute('aria-label', open ? dayLabel(key) : `${dayLabel(key)}, ${msg('msgDayClosed')}`);
      button.textContent = String(day);
      cells.push(button);
    }
    days.replaceChildren(...cells);
  };

  const drawTimes = () => {
    if (!pickedDay) {
      dayName.textContent = msg('msgNoTimes');
      slotList.replaceChildren();
      return;
    }
    dayName.textContent = dayLabel(pickedDay);
    slotList.replaceChildren(
      ...(slots.get(pickedDay) ?? []).map((time) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'booking__slot';
        button.dataset.slot = time.toISOString();
        button.setAttribute('aria-pressed', String(time.getTime() === pickedTime?.getTime()));
        button.textContent = timeFormat.format(time);
        return button;
      }),
    );
  };

  const pickDay = (key: string | null) => {
    pickedDay = key;
    hideConfirm();
    days.querySelectorAll<HTMLButtonElement>('[data-day]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.day === key));
    });
    drawTimes();
  };

  const pickTime = (iso: string) => {
    pickedTime = new Date(iso);
    slotList.querySelectorAll<HTMLButtonElement>('[data-slot]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.slot === iso));
    });
    const until = new Date(pickedTime.getTime() + minutes * 6e4);
    when.textContent = `${dayLabel(pickedDay ?? '')} · ${timeFormat.format(pickedTime)} – ${timeFormat.format(until)}`;
    if (status) status.textContent = '';
    root.dataset.step = 'confirm';
    confirm.hidden = false;
    if (window.matchMedia('(max-width: 767px)').matches) {
      confirm.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
    }
  };

  const showFailure = () => {
    days.replaceChildren();
    slotList.replaceChildren();
    const link = document.createElement('a');
    link.href = href;
    link.textContent = msg('msgFailedLink');
    dayName.replaceChildren(`${msg('msgFailed')} `, link, '.');
  };

  const showMonth = async () => {
    monthName.textContent = monthFormat.format(new Date(Date.UTC(shown.y, shown.m - 1, 1)));
    prev.disabled = shown.y === first.y && shown.m === first.m;
    next.disabled = shown.y === end.y && shown.m === end.m;
    root.setAttribute('aria-busy', 'true');
    slots = new Map();
    drawDays();

    try {
      slots = await load(shown.y, shown.m);
    } catch {
      root.setAttribute('aria-busy', 'false');
      showFailure();
      return;
    }
    root.setAttribute('aria-busy', 'false');
    drawDays();
    pickDay(pickedDay && slots.has(pickedDay) ? pickedDay : ([...slots.keys()].sort()[0] ?? null));
  };

  const step = (by: number) => {
    shown.m += by;
    if (shown.m < 1) [shown.m, shown.y] = [12, shown.y - 1];
    if (shown.m > 12) [shown.m, shown.y] = [1, shown.y + 1];
    showMonth();
  };
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));

  days.addEventListener('click', (event) => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-day]');
    if (button && !button.disabled && button.dataset.day) pickDay(button.dataset.day);
  });
  slotList.addEventListener('click', (event) => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-slot]');
    if (button?.dataset.slot) pickTime(button.dataset.slot);
  });

  form.addEventListener('input', (event) => {
    const field = event.target as HTMLInputElement;
    if (field.getAttribute('aria-invalid') === 'true' && field.checkValidity())
      field.removeAttribute('aria-invalid');
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!pickedDay || !pickedTime) return;
    const invalid = Array.from(form.querySelectorAll('input')).filter((field) => !field.checkValidity());
    invalid.forEach((field) => field.setAttribute('aria-invalid', 'true'));
    if (invalid.length > 0) {
      invalid[0]?.focus();
      return;
    }

    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? '').trim();
    const query = new URLSearchParams({
      month: pickedDay.slice(0, 7),
      date: pickedDay,
      slot: pickedTime.toISOString(),
      name: value('name'),
      email: value('email'),
    });
    if (value('notes')) query.set('notes', value('notes'));
    if (status) status.textContent = msg('msgGoing');
    window.location.assign(`${href}?${query}`);
  });

  showMonth();
}

export function initBookingCalendar(): void {
  document.querySelectorAll<HTMLElement>('[data-booking]').forEach(initBooking);
}
