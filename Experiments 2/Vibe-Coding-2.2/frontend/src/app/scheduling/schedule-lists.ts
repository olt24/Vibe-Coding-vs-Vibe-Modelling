import { ScheduleView } from '../core/schedule.models';

/** Entries per list (PREVIEW_COUNT). */
export const PREVIEW_COUNT = 3;

/** Up to 3 confirmed schedules ordered by next occurrence, ties by id (SCH-3). */
export function confirmedPreview(schedules: readonly ScheduleView[]): ScheduleView[] {
  return schedules
    .filter((s) => s.exactTimeSpecified && s.nextOccurrence !== null)
    .sort((a, b) => (a.nextOccurrence as string).localeCompare(b.nextOccurrence as string) || a.id - b.id)
    .slice(0, PREVIEW_COUNT);
}

/** Up to 3 unconfirmed schedules in creation order (SCH-3, I-20). */
export function unconfirmedPreview(schedules: readonly ScheduleView[]): ScheduleView[] {
  return schedules
    .filter((s) => !s.exactTimeSpecified)
    .sort((a, b) => a.id - b.id)
    .slice(0, PREVIEW_COUNT);
}

/** `yyyy-MM-ddTHH:mm` as `yyyy-MM-dd HH:mm`. */
export function displayTime(time: string): string {
  return time.replace('T', ' ');
}
