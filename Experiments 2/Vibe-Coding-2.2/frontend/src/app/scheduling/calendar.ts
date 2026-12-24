import { Occurrence } from '../core/schedule.models';

export interface CalendarDay {
  /** `yyyy-MM-dd`. */
  date: string;
  day: number;
  inMonth: boolean;
}

export interface Month {
  year: number;
  /** 0 to 11. */
  month: number;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** `yyyy-MM-dd` of a local date; never goes through UTC. */
export function isoDate(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function monthOf(d: Date): Month {
  return { year: d.getFullYear(), month: d.getMonth() };
}

export function shiftMonth(m: Month, delta: number): Month {
  const d = new Date(m.year, m.month + delta, 1);
  return monthOf(d);
}

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function monthTitle(m: Month): string {
  return `${MONTH_NAMES[m.month]} ${m.year}`;
}

/** The weeks of a month, Monday first, from the Monday on or before the 1st to the Sunday on or after the last day. */
export function monthGrid(m: Month): CalendarDay[][] {
  const first = new Date(m.year, m.month, 1);
  const offset = (first.getDay() + 6) % 7; // Monday = 0
  const last = new Date(m.year, m.month + 1, 0);
  const total = Math.ceil((offset + last.getDate()) / 7) * 7;
  const weeks: CalendarDay[][] = [];
  for (let i = 0; i < total; i++) {
    const d = new Date(m.year, m.month, 1 - offset + i);
    if (i % 7 === 0) {
      weeks.push([]);
    }
    weeks[weeks.length - 1].push({ date: isoDate(d), day: d.getDate(), inMonth: d.getMonth() === m.month });
  }
  return weeks;
}

/** The first and last date shown in the grid. */
export function gridRange(grid: CalendarDay[][]): { from: string; to: string } {
  return { from: grid[0][0].date, to: grid[grid.length - 1][6].date };
}

/** Occurrences by day (`yyyy-MM-dd`), keeping their order. */
export function groupByDay(occurrences: readonly Occurrence[]): Map<string, Occurrence[]> {
  const days = new Map<string, Occurrence[]>();
  for (const o of occurrences) {
    const day = o.startTime.slice(0, 10);
    const list = days.get(day);
    if (list) {
      list.push(o);
    } else {
      days.set(day, [o]);
    }
  }
  return days;
}

/** Occurrences a day shows before "+n more" (SCH-2, usability on busy days). */
export const VISIBLE_PER_DAY = 3;
