import { ScheduleBody, ScheduleUpdateBody, ScheduleView } from '../core/schedule.models';
import { SCHEDULE_MACHINES } from '../core/schedule.models';

/** The create form of SCH-1; the date is `yyyy-MM-dd` or empty, numbers are null when empty or not a number. */
export interface ScheduleForm {
  description: string;
  machine: string;
  startDate: string;
  duration: number | null;
  durationUnit: string;
  repeatEvery: number | null;
  repeatUnit: string;
}

export const MAX_INT = 2147483647;

/** An empty form: units preset, everything else to be filled in. */
export function emptyScheduleForm(): ScheduleForm {
  return { description: '', machine: '', startDate: '', duration: null, durationUnit: 'minutes', repeatEvery: null, repeatUnit: 'weeks' };
}

/** A real calendar date written yyyy-MM-dd (2027-02-30 is not one). */
function isRealDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}

function positive(value: number | null): value is number {
  return value !== null && Number.isInteger(value) && value >= 1 && value <= MAX_INT;
}

/** The first problem with the form as a message naming it, or null when it is valid (all fields required). */
export function validateSchedule(f: ScheduleForm): string | null {
  if (f.description.trim() === '') {
    return 'The description is required.';
  }
  if (!SCHEDULE_MACHINES.some((m) => m.key === f.machine)) {
    return 'Choose a machine.';
  }
  if (!isRealDate(f.startDate)) {
    return 'The start date is required: pick or type a date.';
  }
  const year = Number(f.startDate.slice(0, 4));
  if (year < 1970 || year > 9999) {
    return 'The start date must be in the years 1970 to 9999.';
  }
  if (!positive(f.duration)) {
    return 'The duration must be a whole number of 1 or more.';
  }
  if (!positive(f.repeatEvery)) {
    return 'The interval must be a whole number of 1 or more.';
  }
  return null;
}

export function toScheduleBody(f: ScheduleForm): ScheduleBody {
  return {
    description: f.description,
    machine: f.machine,
    startDate: f.startDate,
    duration: f.duration as number,
    durationUnit: f.durationUnit,
    repeatEvery: f.repeatEvery as number,
    repeatUnit: f.repeatUnit,
  };
}

/** The edit form of SCH-5: the create fields plus a start time and the applied flag. */
export interface ScheduleEditForm extends ScheduleForm {
  /** `HH:mm`. */
  startTimeOfDay: string;
  applyToMonitoring: boolean;
}

export function editFormOf(s: ScheduleView): ScheduleEditForm {
  return {
    description: s.description,
    machine: s.machine,
    startDate: s.startTime.slice(0, 10),
    startTimeOfDay: s.startTime.slice(11, 16),
    duration: s.duration,
    durationUnit: s.durationUnit,
    repeatEvery: s.repeatEvery,
    repeatUnit: s.repeatUnit,
    applyToMonitoring: s.applyToMonitoring,
  };
}

/** The first problem with the edit form, or null: the create checks plus a valid time of day. */
export function validateEdit(f: ScheduleEditForm): string | null {
  const problem = validateSchedule(f);
  if (problem) {
    return problem;
  }
  const match = /^(\d{2}):(\d{2})$/.exec(f.startTimeOfDay);
  if (!match || Number(match[1]) > 23 || Number(match[2]) > 59) {
    return 'The start time is required: enter a time such as 06:30.';
  }
  return null;
}

/** `timePicked` is true only for a slot chosen from the suggestions (step 18). */
export function toUpdateBody(f: ScheduleEditForm, timePicked = false): ScheduleUpdateBody {
  return {
    description: f.description,
    machine: f.machine,
    startTime: `${f.startDate}T${f.startTimeOfDay}`,
    duration: f.duration as number,
    durationUnit: f.durationUnit,
    repeatEvery: f.repeatEvery as number,
    repeatUnit: f.repeatUnit,
    applyToMonitoring: f.applyToMonitoring,
    timePicked,
  };
}

/** "1 week", "2 weeks". */
export function plural(count: number, unit: string): string {
  return `${count} ${count === 1 ? unit.replace(/s$/, '') : unit}`;
}
