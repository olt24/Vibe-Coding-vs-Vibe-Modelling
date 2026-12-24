/**
 * The run parameters as the user enters them (SRS Table 3.2). The rules are the backend's, with the
 * parts of the duration narrowed as PLAN.md I-12 says; the backend remains the authority.
 */
import { Injectable } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';

import { MACHINES, RunParameters } from '../live/live.model';

/** What a field accepts. A whole number, or one with at most one decimal. */
export interface FieldRule {
  min: number;
  max: number;
  whole: boolean;
  defaultValue: number;
}

export const FIELDS = {
  days: { min: 0, max: 365, whole: true, defaultValue: 0 },
  hours: { min: 0, max: 23, whole: true, defaultValue: 2 },
  minutes: { min: 0, max: 59, whole: true, defaultValue: 30 },
  speed: { min: 1, max: 500, whole: true, defaultValue: 2 },
  interval: { min: 1, max: 5, whole: false, defaultValue: 1 },
  multiplier: { min: 0.5, max: 2, whole: false, defaultValue: 1 },
} satisfies Record<string, FieldRule>;

export const LONGEST_DURATION_MINUTES = 365 * 24 * 60;

/** What a field allows, in words: shown when its value is not allowed. */
export function allowed(rule: FieldRule): string {
  return rule.whole
    ? `A whole number from ${rule.min} to ${rule.max}`
    : `From ${rule.min.toFixed(1)} to ${rule.max.toFixed(1)}, at most one decimal`;
}

function ruleValidator(rule: FieldRule): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value: unknown = control.value;
    if (typeof value !== 'number') {
      return { allowed: true };
    }
    // The number must be the same after rounding to the decimals it may have: 1.25 and 1.00000001 are not.
    const rounded = Number(value.toFixed(rule.whole ? 0 : 1));
    return value >= rule.min && value <= rule.max && rounded === value ? null : { allowed: true };
  };
}

function field(rule: FieldRule): FormControl<number | null> {
  return new FormControl<number | null>(rule.defaultValue, [Validators.required, ruleValidator(rule)]);
}

/** T in minutes, or null while a part of it is not allowed. */
function durationOf(group: AbstractControl): number | null {
  const parts = ['days', 'hours', 'minutes'].map((name) => group.get(name)!);
  if (parts.some((part) => part.invalid)) {
    return null;
  }
  const [days, hours, minutes] = parts.map((part) => part.value as number);
  return days * 24 * 60 + hours * 60 + minutes;
}

const totalDuration: ValidatorFn = (group) => {
  const total = durationOf(group);
  return total === null || (total >= 1 && total <= LONGEST_DURATION_MINUTES) ? null : { totalDuration: true };
};

/**
 * The form's state. It lives as long as the application, so what was entered is still there when the
 * user returns to the simulation view.
 */
@Injectable({ providedIn: 'root' })
export class SimulationFormService {
  readonly form = new FormGroup(
    {
      days: field(FIELDS.days),
      hours: field(FIELDS.hours),
      minutes: field(FIELDS.minutes),
      speed: field(FIELDS.speed),
      interval: field(FIELDS.interval),
      multipliers: new FormGroup(
        Object.fromEntries(MACHINES.map((machine) => [machine, field(FIELDS.multiplier)])),
      ),
    },
    { validators: totalDuration },
  );

  /** T in minutes, or null while it is not allowed. */
  durationMinutes(): number | null {
    return this.form.hasError('totalDuration') ? null : durationOf(this.form);
  }

  /** The speed, or null while it is not allowed. */
  speed(): number | null {
    return this.form.controls.speed.valid ? this.form.controls.speed.value : null;
  }

  /** Every field back to its default of SRS Table 3.2, as if nothing had been entered (SIM-2). */
  restoreDefaults(): void {
    this.form.reset({
      days: FIELDS.days.defaultValue,
      hours: FIELDS.hours.defaultValue,
      minutes: FIELDS.minutes.defaultValue,
      speed: FIELDS.speed.defaultValue,
      interval: FIELDS.interval.defaultValue,
      multipliers: Object.fromEntries(MACHINES.map((machine) => [machine, FIELDS.multiplier.defaultValue])),
    });
  }

  /**
   * Takes over a parameter set, for example a suggested one (SRS OPT-5). The parts of the duration stay
   * as they are, unless the form does not allow one: the backend takes any parts that add up to T, the
   * form narrows them (PLAN.md I-12). Then the same T is written with the parts the form allows.
   */
  use(parameters: RunParameters): void {
    let { simulationDays: days, simulationHours: hours, simulationMinutes: minutes } = parameters;
    if (days > FIELDS.days.max || hours > FIELDS.hours.max || minutes > FIELDS.minutes.max) {
      const total = days * 24 * 60 + hours * 60 + minutes;
      days = Math.floor(total / (24 * 60));
      hours = Math.floor((total % (24 * 60)) / 60);
      minutes = total % 60;
    }
    this.form.setValue({
      days,
      hours,
      minutes,
      speed: parameters.speedMultiplier,
      interval: parameters.packageGenerationInterval,
      multipliers: Object.fromEntries(
        MACHINES.map((machine) => [machine, parameters.machinePowerMultipliers[machine]]),
      ),
    });
  }

  /** What to send to the backend. Only for a valid form. */
  parameters(): RunParameters {
    const value = this.form.getRawValue();
    return {
      simulationDays: value.days!,
      simulationHours: value.hours!,
      simulationMinutes: value.minutes!,
      speedMultiplier: value.speed!,
      packageGenerationInterval: value.interval!,
      machinePowerMultipliers: Object.fromEntries(
        MACHINES.map((machine) => [machine, value.multipliers[machine]!]),
      ),
    };
  }
}
