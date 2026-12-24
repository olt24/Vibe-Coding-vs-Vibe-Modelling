/** Calendar arithmetic on days written as `yyyy-MM-dd`, free of time zones. */
export interface Month {
  year: number;
  /** 0 for January. */
  month: number;
}

export const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October',
  'November', 'December'];

const DAY_MILLIS = 86_400_000;

/** Midnight UTC of a day; days of the month may lie outside it and carry over. */
function utc(year: number, month: number, day: number): Date {
  const date = new Date(0);
  date.setUTCFullYear(year, month, day);
  return date;
}

const iso = (date: Date) => date.toISOString().slice(0, 10);

export function monthOf(day: string): Month {
  return { year: Number(day.slice(0, 4)), month: Number(day.slice(5, 7)) - 1 };
}

export function addMonths(month: Month, amount: number): Month {
  const first = utc(month.year, month.month + amount, 1);
  return { year: first.getUTCFullYear(), month: first.getUTCMonth() };
}

export function monthTitle(month: Month): string {
  return `${MONTH_NAMES[month.month]} ${month.year}`;
}

/** The days of the whole weeks that cover a month; weeks start on Monday. */
export function gridDays(month: Month): string[] {
  const first = utc(month.year, month.month, 1);
  const last = utc(month.year, month.month + 1, 0);
  const sinceMonday = (date: Date) => (date.getUTCDay() + 6) % 7;
  const start = first.getTime() - sinceMonday(first) * DAY_MILLIS;
  const end = last.getTime() + (6 - sinceMonday(last)) * DAY_MILLIS;
  return Array.from({ length: (end - start) / DAY_MILLIS + 1 }, (_, index) => iso(new Date(start + index * DAY_MILLIS)));
}
