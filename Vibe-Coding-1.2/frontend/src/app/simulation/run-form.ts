/**
 * The form of a run's parameters: the defaults and ranges of SRS Table 3.2, with the limits that
 * PLAN.md I-12 sets for the user interface. The backend checks them again and has the last word.
 */

import { AbstractControl, FormControl, FormGroup, ValidationErrors, ValidatorFn } from '@angular/forms';

import { MACHINES, MachineName } from '../live/live.model';
import { RunParameters } from './run.model';

export interface Range {
  min: number;
  max: number;
}

export const DAYS: Range = { min: 0, max: 365 };
export const HOURS: Range = { min: 0, max: 23 };
export const MINUTES: Range = { min: 0, max: 59 };
export const SPEED: Range = { min: 1, max: 500 };
export const INTERVAL: Range = { min: 1, max: 5 };
export const MULTIPLIER: Range = { min: 0.5, max: 2 };
/** 365 days. The limits of the three parts alone would allow almost a day more. */
export const MAX_DURATION_MINUTES = 525_600;

/** The key of an error; its value is the message to show. */
export const INVALID = 'invalid';

/** Requires a whole number in the range; an empty input is invalid too. */
export function wholeNumber({ min, max }: Range): ValidatorFn {
  const message = `Enter a whole number from ${min} to ${max}.`;
  return ({ value }: AbstractControl): ValidationErrors | null =>
    Number.isInteger(value) && value >= min && value <= max ? null : { [INVALID]: message };
}

/** Requires a number in the range with at most one decimal; an empty input is invalid too. */
export function oneDecimal({ min, max }: Range): ValidatorFn {
  const message = `Enter a number from ${min.toFixed(1)} to ${max.toFixed(1)} with at most one decimal.`;
  return ({ value }: AbstractControl): ValidationErrors | null =>
    // Judged as written out, which is also how it is sent: no tolerance is needed.
    typeof value === 'number' && value >= min && value <= max && /^\d+(\.\d)?$/.test(String(value))
      ? null : { [INVALID]: message };
}

/** The three parts together; says nothing while a part is itself invalid. */
function totalDuration(group: AbstractControl): ValidationErrors | null {
  const total = totalMinutes(group as DurationGroup);
  return total === null || (total >= 1 && total <= MAX_DURATION_MINUTES)
    ? null : { [INVALID]: 'The duration must be 1 minute to 365 days (525,600 minutes).' };
}

type NumberControl = FormControl<number | null>;

export type DurationGroup = FormGroup<{
  simulationDays: NumberControl;
  simulationHours: NumberControl;
  simulationMinutes: NumberControl;
}>;

export type RunForm = FormGroup<{
  duration: DurationGroup;
  speedMultiplier: NumberControl;
  packageGenerationInterval: NumberControl;
  machinePowerMultipliers: FormGroup<Record<MachineName, NumberControl>>;
}>;

/** A new form holding the defaults. */
export function createRunForm(): RunForm {
  const control = (value: number, validator: ValidatorFn) => new FormControl<number | null>(value, validator);
  const multipliers = Object.fromEntries(
    MACHINES.map((machine) => [machine, control(1, oneDecimal(MULTIPLIER))])
  ) as Record<MachineName, NumberControl>;
  return new FormGroup({
    duration: new FormGroup({
      simulationDays: control(0, wholeNumber(DAYS)),
      simulationHours: control(2, wholeNumber(HOURS)),
      simulationMinutes: control(30, wholeNumber(MINUTES))
    }, { validators: totalDuration }),
    speedMultiplier: control(2, wholeNumber(SPEED)),
    packageGenerationInterval: control(1, oneDecimal(INTERVAL)),
    machinePowerMultipliers: new FormGroup(multipliers)
  });
}

/** T in minutes, or null while one of the three parts is invalid. */
export function totalMinutes(duration: DurationGroup): number | null {
  const { simulationDays, simulationHours, simulationMinutes } = duration.controls;
  if (simulationDays.errors || simulationHours.errors || simulationMinutes.errors) {
    return null;
  }
  return simulationDays.value! * 24 * 60 + simulationHours.value! * 60 + simulationMinutes.value!;
}

/** How long the run takes in reality, T ÷ s, to the nearest second; null while T or s cannot be told. */
export function realSeconds(form: RunForm): number | null {
  const minutes = totalMinutes(form.controls.duration);
  const speed = form.controls.speedMultiplier;
  return minutes === null || speed.errors ? null : Math.round(minutes * 60 / speed.value!);
}

/**
 * Puts all of these parameters into the form. T is put as days, hours below 24 and minutes below 60. There is
 * only one such way to write a duration, so parts that the form accepts come out as they are. The API also
 * allows others, such as 600 minutes and no hours (PLAN.md I-12), which come out within the limits.
 */
export function fillRunForm(form: RunForm, parameters: RunParameters): void {
  const { simulationDays, simulationHours, simulationMinutes, ...others } = parameters;
  const total = simulationDays * 24 * 60 + simulationHours * 60 + simulationMinutes;
  form.setValue({
    duration: {
      simulationDays: Math.floor(total / (24 * 60)),
      simulationHours: Math.floor((total % (24 * 60)) / 60),
      simulationMinutes: total % 60
    },
    ...others,
    machinePowerMultipliers: { ...others.machinePowerMultipliers }
  });
}

/** What to send; only for a valid form. */
export function runParameters(form: RunForm): RunParameters {
  const { duration, ...others } = form.getRawValue();
  return { ...duration, ...others } as RunParameters;
}
