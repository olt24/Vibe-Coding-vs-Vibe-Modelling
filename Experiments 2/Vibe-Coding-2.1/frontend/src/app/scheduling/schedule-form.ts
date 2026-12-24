import { DurationUnit, NewSchedule, RepeatUnit, Schedule, ScheduleMachine, ScheduleUpdate } from '../core/models';
import { toIsoDate } from './iso-date-adapter';

export const DURATION_UNITS: DurationUnit[] = ['minutes', 'hours'];

export const REPEAT_UNITS: RepeatUnit[] = ['hours', 'days', 'weeks', 'months', 'years'];

const LARGEST_INTEGER = 2147483647;

/** What the user has entered for a schedule. */
export interface ScheduleForm {
  description: string;
  machine: ScheduleMachine | null;
  startDate: Date | null;
  duration: number | null;
  durationUnit: DurationUnit;
  repeatEvery: number | null;
  repeatUnit: RepeatUnit;
}

export function emptyForm(): ScheduleForm {
  return {
    description: '',
    machine: null,
    startDate: null,
    duration: null,
    durationUnit: 'minutes',
    repeatEvery: null,
    repeatUnit: 'weeks'
  };
}

function positive(value: number | null): boolean {
  return value !== null && Number.isInteger(value) && value >= 1 && value <= LARGEST_INTEGER;
}

/** The first problem that forbids creating a schedule, as a message naming it, or null (SRS SCH-1). */
export function problemOf(form: ScheduleForm): string | null {
  if (!form.description.trim()) {
    return 'Enter a description; it must not be blank.';
  }
  if (!form.machine) {
    return 'Choose a machine.';
  }
  const year = form.startDate?.getFullYear();
  if (year === undefined || !(year >= 0 && year <= 9999)) {
    return 'Enter a start date as yyyy-MM-dd, or pick one.';
  }
  if (!positive(form.duration)) {
    return 'The duration must be a whole number from 1.';
  }
  if (!positive(form.repeatEvery)) {
    return 'The interval must be a whole number from 1.';
  }
  return null;
}

/** The request for a form without a problem. */
export function requestOf(form: ScheduleForm): NewSchedule {
  return {
    description: form.description,
    machine: form.machine!,
    startDate: toIsoDate(form.startDate!),
    duration: form.duration!,
    durationUnit: form.durationUnit,
    repeatEvery: form.repeatEvery!,
    repeatUnit: form.repeatUnit
  };
}

/** What the user has entered while editing: also the time of day and whether to apply the schedule. */
export interface EditForm extends ScheduleForm {
  startTime: string;
  applyToMonitoring: boolean;
}

export function editFormOf(schedule: Schedule): EditForm {
  const [year, month, day] = schedule.startTime.slice(0, 10).split('-').map(Number);
  const startDate = new Date(2000, 0, 1);
  startDate.setFullYear(year, month - 1, day);
  return {
    description: schedule.description,
    machine: schedule.machine,
    startDate,
    startTime: schedule.startTime.slice(11),
    duration: schedule.duration,
    durationUnit: schedule.durationUnit,
    repeatEvery: schedule.repeatEvery,
    repeatUnit: schedule.repeatUnit,
    applyToMonitoring: schedule.applyToMonitoring
  };
}

/** The checks of creation, and the time of day (SRS SCH-5). */
export function editProblemOf(form: EditForm): string | null {
  return problemOf(form) ?? (/^\d{2}:\d{2}$/.test(form.startTime) ? null : 'Enter a start time as hours and minutes.');
}

/** The request for an edit form without a problem. */
export function updateOf(form: EditForm, timePicked: boolean): ScheduleUpdate {
  const { startDate, ...shared } = requestOf(form);
  return {
    ...shared,
    startTime: `${startDate}T${form.startTime}`,
    applyToMonitoring: form.applyToMonitoring,
    timePicked
  };
}
