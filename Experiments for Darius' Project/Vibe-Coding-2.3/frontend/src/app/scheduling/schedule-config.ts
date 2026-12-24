import { ScheduleRequest } from '../core/models';

/** The six machines in line order: schedule key, name shown and calendar colour (dark enough for white text). */
export const SCHEDULE_MACHINES: { key: string; label: string; colour: string }[] = [
  { key: 'sortingLine', label: 'SortingLine', colour: '#1565c0' },
  { key: 'vacuumGripper1', label: 'VacuumGripper #1', colour: '#6a1b9a' },
  { key: 'conveyorBelt', label: 'ConveyorBelt', colour: '#2e7d32' },
  { key: 'vacuumGripper2', label: 'VacuumGripper #2', colour: '#ad1457' },
  { key: 'multiProcessing', label: 'MultiProcessingwithOven', colour: '#b45309' },
  { key: 'highBay', label: 'HighBay', colour: '#37474f' },
];

export const DURATION_UNITS = ['minutes', 'hours'];
export const REPEAT_UNITS = ['hours', 'days', 'weeks', 'months', 'years'];

const MAX_INT = 2147483647;

export function machineOf(key: string) {
  return SCHEDULE_MACHINES.find((m) => m.key === key) ?? { key, label: key, colour: '#616161' };
}

/** What the create form holds; emptied fields are null or ''. */
export interface ScheduleForm {
  description: string;
  machine: string;
  startDate: Date | null;
  duration: number | null;
  durationUnit: string;
  repeatEvery: number | null;
  repeatUnit: string;
}

export function emptyForm(): ScheduleForm {
  return { description: '', machine: '', startDate: null, duration: null, durationUnit: 'minutes', repeatEvery: null, repeatUnit: 'weeks' };
}

/** yyyy-MM-dd of a date as the user picked it (local time). */
export function dateKey(date: Date): string {
  const two = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
}

function isPositive(value: number | null): boolean {
  return typeof value === 'number' && Number.isInteger(value) && value > 0 && value <= MAX_INT;
}

/** The first problem as a message naming it, or null (SCH-1). */
export function validate(form: ScheduleForm): string | null {
  if (!form.description || form.description.trim() === '') {
    return 'A description is required.';
  }
  if (!SCHEDULE_MACHINES.some((m) => m.key === form.machine)) {
    return 'A machine is required.';
  }
  const date = form.startDate;
  if (!date || Number.isNaN(date.getTime()) || date.getFullYear() < 1000 || date.getFullYear() > 9999) {
    return 'A start date written as yyyy-MM-dd is required.';
  }
  if (!isPositive(form.duration)) {
    return 'The duration must be a positive whole number.';
  }
  if (!DURATION_UNITS.includes(form.durationUnit)) {
    return 'A duration unit is required.';
  }
  if (!isPositive(form.repeatEvery)) {
    return 'The interval must be a positive whole number.';
  }
  if (!REPEAT_UNITS.includes(form.repeatUnit)) {
    return 'An interval unit is required.';
  }
  return null;
}

/** The request of a valid form. */
export function toRequest(form: ScheduleForm): ScheduleRequest {
  return {
    description: form.description,
    machine: form.machine,
    startDate: dateKey(form.startDate as Date),
    duration: form.duration as number,
    durationUnit: form.durationUnit,
    repeatEvery: form.repeatEvery as number,
    repeatUnit: form.repeatUnit,
  };
}
