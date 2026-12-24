import { ListedSchedule, Schedule } from '../core/models';

/** Entries of each schedule list (PREVIEW_COUNT). */
export const LIST_LIMIT = 3;

/** The confirmed schedules that are due soonest; equal times keep the creation order (SRS SCH-3). */
export function upcoming(schedules: ListedSchedule[]): ListedSchedule[] {
  return (
    schedules
      .filter(schedule => schedule.exactTimeSpecified && schedule.nextOccurrence !== null)
      // All times are written alike, so their text sorts like the times; the sort is stable.
      .sort((a, b) => a.nextOccurrence!.localeCompare(b.nextOccurrence!))
      .slice(0, LIST_LIMIT)
  );
}

/** The first unconfirmed schedules in creation order, which is the order the backend gives (I-20). */
export function unconfirmed(schedules: ListedSchedule[]): ListedSchedule[] {
  return schedules.filter(schedule => !schedule.exactTimeSpecified).slice(0, LIST_LIMIT);
}

/** An amount with its unit, such as `1 hour` or `30 minutes`. */
export function amountText(amount: number, unit: string): string {
  return `${amount} ${amount === 1 ? unit.slice(0, -1) : unit}`;
}

export function durationText(schedule: Schedule): string {
  return amountText(schedule.duration, schedule.durationUnit);
}

export function intervalText(schedule: Schedule): string {
  return `every ${amountText(schedule.repeatEvery, schedule.repeatUnit)}`;
}

/** A time of the backend, `yyyy-MM-ddTHH:mm`, as it is shown. */
export function timeText(time: string): string {
  return time.replace('T', ' ');
}
