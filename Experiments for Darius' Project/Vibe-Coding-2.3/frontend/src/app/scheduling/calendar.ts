/** A month; `month` runs from 0 (January) to 11. */
export interface Month {
  year: number;
  month: number;
}

const NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function monthOf(date: string): Month {
  return { year: Number(date.slice(0, 4)), month: Number(date.slice(5, 7)) - 1 };
}

export function shiftMonth(m: Month, by: number): Month {
  const index = m.year * 12 + m.month + by;
  return { year: Math.floor(index / 12), month: ((index % 12) + 12) % 12 };
}

export function monthTitle(m: Month): string {
  return `${NAMES[m.month]} ${m.year}`;
}

/**
 * The weeks (Monday to Sunday) that cover a month, as yyyy-MM-dd; they include the days of the
 * neighbouring months that complete the first and last week. UTC arithmetic avoids clock changes.
 */
export function monthGrid(m: Month): string[][] {
  const first = Date.UTC(m.year, m.month, 1);
  const lead = (new Date(first).getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(m.year, m.month + 1, 0)).getUTCDate();
  const weeks: string[][] = [];
  for (let offset = -lead; offset < days; offset += 7) {
    weeks.push(
      WEEKDAYS.map((_, i) => new Date(Date.UTC(m.year, m.month, 1 + offset + i)).toISOString().slice(0, 10)),
    );
  }
  return weeks;
}
