import { Schedule, ScheduleUpdate } from '../core/models';
import { ScheduleForm, dateKey, validate } from './schedule-config';

/** What the edit dialog holds: the create fields, the time of day and "apply to monitoring" (SCH-5). */
export interface EditForm extends ScheduleForm {
  /** HH:mm, '' when emptied. */
  time: string;
  applyToMonitoring: boolean;
}

export function formOf(schedule: Schedule): EditForm {
  const [year, month, day] = schedule.startTime.slice(0, 10).split('-').map(Number);
  return {
    description: schedule.description,
    machine: schedule.machine,
    startDate: new Date(year, month - 1, day),
    time: schedule.startTime.slice(11, 16),
    duration: schedule.duration,
    durationUnit: schedule.durationUnit,
    repeatEvery: schedule.repeatEvery,
    repeatUnit: schedule.repeatUnit,
    applyToMonitoring: schedule.applyToMonitoring,
  };
}

/** The first problem, or null; the same checks as on creation, plus the time. */
export function validateEdit(form: EditForm): string | null {
  return validate(form) ?? (/^([01]\d|2[0-3]):[0-5]\d$/.test(form.time) ? null : 'A start time is required.');
}

export function toUpdate(form: EditForm, timePicked: boolean): ScheduleUpdate {
  return {
    description: form.description,
    machine: form.machine,
    duration: form.duration as number,
    durationUnit: form.durationUnit,
    repeatEvery: form.repeatEvery as number,
    repeatUnit: form.repeatUnit,
    startTime: `${dateKey(form.startDate as Date)}T${form.time}`,
    applyToMonitoring: form.applyToMonitoring,
    timePicked,
  };
}
