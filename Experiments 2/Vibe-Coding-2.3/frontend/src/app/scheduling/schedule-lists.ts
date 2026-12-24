import { PREVIEW_COUNT } from '../dashboard/dashboard-format';
import { Schedule } from '../core/models';

/** Up to 3 confirmed schedules, the earliest next occurrence first (SCH-3). */
export function upcoming(schedules: Schedule[]): Schedule[] {
  return schedules
    .filter((s) => s.exactTimeSpecified && s.nextOccurrence !== null)
    .sort((a, b) => a.nextOccurrence!.localeCompare(b.nextOccurrence!) || a.scheduleId - b.scheduleId)
    .slice(0, PREVIEW_COUNT);
}

/** Up to 3 unconfirmed schedules in creation order (I-20). */
export function unconfirmed(schedules: Schedule[]): Schedule[] {
  return schedules
    .filter((s) => !s.exactTimeSpecified)
    .sort((a, b) => a.scheduleId - b.scheduleId)
    .slice(0, PREVIEW_COUNT);
}

/** "2027-03-10 13:30" for "2027-03-10T13:30". */
export function dateTimeText(value: string): string {
  return value.replace('T', ' ');
}

/** "30 minutes", "1 week": the unit is singular for 1. */
export function amountText(amount: number, unit: string): string {
  return `${amount} ${amount === 1 ? unit.replace(/s$/, '') : unit}`;
}
