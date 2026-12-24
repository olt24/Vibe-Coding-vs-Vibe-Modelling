import { Injectable } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, ValidatorFn } from '@angular/forms';

import { RunParameters } from '../live/run.model';
import { MACHINE_NAMES, MachineName } from '../live/twin.model';

/** The longest duration of SRS Table 3.2: 365 days. */
export const LONGEST_MINUTES = 525_600;

export const DURATION_MESSAGE = 'The duration must be from 1 minute to 365 days';

/** The defaults of SRS Table 3.2. */
export const DEFAULT_PARAMETERS: RunParameters = {
  simulationDays: 0,
  simulationHours: 2,
  simulationMinutes: 30,
  speedMultiplier: 2,
  packageGenerationInterval: 1,
  machinePowerMultipliers: Object.fromEntries(MACHINE_NAMES.map((name) => [name, 1])) as Record<MachineName, number>,
};

/** A number input gives null when it is empty or holds no number. */
type NumberControl = FormControl<number | null>;

/**
 * A control that needs a whole number in the range. Its error `limits` says what
 * it accepts.
 */
function whole(initial: number, lowest: number, highest: number): NumberControl {
  return control(initial, `A whole number from ${lowest} to ${highest}`, (value) =>
    Number.isInteger(value) && value >= lowest && value <= highest);
}

/** The same for a number with at most one decimal. */
function tenths(initial: number, lowest: number, highest: number): NumberControl {
  const range = `${lowest.toFixed(1)} to ${highest.toFixed(1)}`;
  // Checked on the written number: arithmetic on tenths is not exact.
  return control(initial, `From ${range}, with at most one decimal`, (value) =>
    /^\d+(\.\d)?$/.test(String(value)) && value >= lowest && value <= highest);
}

function control(initial: number, limits: string, accepts: (value: number) => boolean): NumberControl {
  const validator: ValidatorFn = ({ value }) => (typeof value === 'number' && accepts(value) ? null : { limits });
  return new FormControl<number | null>(initial, validator);
}

/** Judges the total only when the three parts can be added up. */
function totalDuration(group: AbstractControl): ValidationErrors | null {
  const parts = Object.values((group as FormGroup<Record<string, NumberControl>>).controls);
  if (parts.some((part) => part.invalid)) {
    return null;
  }
  const { days, hours, minutes } = group.value as { days: number; hours: number; minutes: number };
  const total = days * 24 * 60 + hours * 60 + minutes;
  return total >= 1 && total <= LONGEST_MINUTES ? null : { total: DURATION_MESSAGE };
}

/** The form with the defaults of SRS Table 3.2 and the limits of PLAN.md I-12. */
function createForm() {
  const defaults = DEFAULT_PARAMETERS;
  const multipliers = Object.fromEntries(
    MACHINE_NAMES.map((name) => [name, tenths(defaults.machinePowerMultipliers[name], 0.5, 2)]),
  );
  return new FormGroup({
    duration: new FormGroup(
      {
        days: whole(defaults.simulationDays, 0, 365),
        hours: whole(defaults.simulationHours, 0, 23),
        minutes: whole(defaults.simulationMinutes, 0, 59),
      },
      { validators: totalDuration },
    ),
    speedMultiplier: whole(defaults.speedMultiplier, 1, 500),
    packageGenerationInterval: tenths(defaults.packageGenerationInterval, 1, 5),
    machinePowerMultipliers: new FormGroup(multipliers as Record<MachineName, NumberControl>),
  });
}

/** @return seconds as h:mm:ss, with as many hours as there are */
export function formatClock(seconds: number): string {
  const two = (value: number) => String(value).padStart(2, '0');
  return `${Math.floor(seconds / 3600)}:${two(Math.floor(seconds / 60) % 60)}:${two(seconds % 60)}`;
}

/**
 * Holds the form of the next run, so that what the user entered, valid or not,
 * stays while other views are shown.
 */
@Injectable({ providedIn: 'root' })
export class SimulationFormService {
  readonly form = createForm();

  /** Sets every value back to its default (SRS SIM-2). */
  restoreDefaults(): void {
    this.use(DEFAULT_PARAMETERS);
  }

  /** Replaces every value, as if it had been typed. */
  use(parameters: RunParameters): void {
    this.form.setValue({
      duration: {
        days: parameters.simulationDays,
        hours: parameters.simulationHours,
        minutes: parameters.simulationMinutes,
      },
      speedMultiplier: parameters.speedMultiplier,
      packageGenerationInterval: parameters.packageGenerationInterval,
      machinePowerMultipliers: { ...parameters.machinePowerMultipliers },
    });
  }

  /** @return T in minutes, or null if the duration is invalid */
  durationMinutes(): number | null {
    const duration = this.form.controls.duration;
    if (duration.invalid) {
      return null;
    }
    const { days, hours, minutes } = duration.getRawValue();
    return days! * 24 * 60 + hours! * 60 + minutes!;
  }

  /** @return how long the run takes, T ÷ s, to the nearest second; null if T or s is invalid */
  realDurationSeconds(): number | null {
    const minutes = this.durationMinutes();
    const speed = this.form.controls.speedMultiplier;
    return minutes === null || speed.invalid ? null : Math.round((minutes * 60) / speed.value!);
  }

  /** @return the entered values as the API takes them, or null while any is invalid */
  parameters(): RunParameters | null {
    if (this.form.invalid) {
      return null;
    }
    const value = this.form.getRawValue();
    return {
      simulationDays: value.duration.days!,
      simulationHours: value.duration.hours!,
      simulationMinutes: value.duration.minutes!,
      speedMultiplier: value.speedMultiplier!,
      packageGenerationInterval: value.packageGenerationInterval!,
      machinePowerMultipliers: value.machinePowerMultipliers as Record<MachineName, number>,
    };
  }
}
