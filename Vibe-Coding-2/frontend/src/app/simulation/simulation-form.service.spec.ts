import { TestBed } from '@angular/core/testing';

import { activeRunStatus } from '../live/fake-socket.testing';
import { MACHINE_NAMES, MachineName } from '../live/twin.model';
import { DURATION_MESSAGE, formatClock, SimulationFormService } from './simulation-form.service';

describe('SimulationFormService', () => {
  let service: SimulationFormService;

  beforeEach(() => (service = TestBed.inject(SimulationFormService)));

  const control = (path: string) => service.form.get(path)!;

  function enter(path: string, value: number | null): void {
    control(path).setValue(value as never);
  }

  function duration(days: number, hours: number, minutes: number): void {
    service.form.controls.duration.setValue({ days, hours, minutes });
  }

  const realDuration = () => formatClock(service.realDurationSeconds()!);

  it('starts with the defaults of SRS Table 3.2', () => {
    expect(service.form.valid).toBeTrue();
    expect(service.parameters()).toEqual(activeRunStatus().parameters);
    expect(Object.keys(service.parameters()!.machinePowerMultipliers)).toEqual([...MACHINE_NAMES]);
    expect(service.durationMinutes()).toBe(150);
    expect(realDuration()).toBe('1:15:00');
  });

  const limits: [path: string, accepted: number[], refused: (number | null)[]][] = [
    ['duration.days', [0, 1, 364], [-1, 366, 1.5, null]],
    ['duration.hours', [0, 23], [-1, 24, 0.5, null]],
    ['duration.minutes', [0, 59], [-1, 60, 30.5, null]],
    ['speedMultiplier', [1, 500], [0, 501, 2.5, -2, null]],
    ['packageGenerationInterval', [1, 1.1, 4.9, 5], [0.9, 5.1, 1.25, 4.99, 1.0000001, -1, 1e21, NaN, null]],
    ...MACHINE_NAMES.map((name): [string, number[], (number | null)[]] =>
      [`machinePowerMultipliers.${name}`, [0.5, 0.7, 1.9, 2], [0.4, 2.1, 1.05, 0, null]]),
  ];

  for (const [path, accepted, refused] of limits) {
    it(`accepts for ${path} only what PLAN.md I-12 allows`, () => {
      // A duration that stays valid whichever part is changed.
      duration(1, 1, 1);

      for (const value of accepted) {
        enter(path, value);
        expect(control(path).errors).withContext(String(value)).toBeNull();
        expect(service.form.valid).withContext(String(value)).toBeTrue();
      }
      for (const value of refused) {
        enter(path, value);
        expect(control(path).errors?.['limits']).withContext(String(value)).toBeTruthy();
        expect(service.form.valid).withContext(String(value)).toBeFalse();
        expect(service.parameters()).withContext(String(value)).toBeNull();
      }
    });
  }

  it('says what each field accepts', () => {
    enter('speedMultiplier', 501);
    enter('packageGenerationInterval', 1.25);
    enter('machinePowerMultipliers.HighBay01', null);

    expect(control('speedMultiplier').errors).toEqual({ limits: 'A whole number from 1 to 500' });
    expect(control('packageGenerationInterval').errors).toEqual({
      limits: 'From 1.0 to 5.0, with at most one decimal',
    });
    expect(control('machinePowerMultipliers.HighBay01').errors).toEqual({
      limits: 'From 0.5 to 2.0, with at most one decimal',
    });
  });

  it('takes a total duration from 1 minute to 365 days', () => {
    const group = service.form.controls.duration;

    for (const [days, hours, minutes, valid] of [
      [0, 0, 0, false],
      [0, 0, 1, true],
      [365, 0, 0, true],
      [365, 0, 1, false],
      [365, 23, 59, false],
      [364, 23, 59, true],
    ] as const) {
      duration(days, hours, minutes);
      expect(group.errors).withContext(`${days} ${hours} ${minutes}`)
        .toEqual(valid ? null : { total: DURATION_MESSAGE });
      expect(service.form.valid).toBe(valid);
    }
  });

  it('does not judge the total while a part is invalid', () => {
    duration(0, 24, 0);

    expect(service.form.controls.duration.errors).toBeNull();
    expect(service.form.valid).toBeFalse();
    expect(service.durationMinutes()).toBeNull();
    expect(service.realDurationSeconds()).toBeNull();
  });

  it('follows the entered values with T and the real duration T ÷ s', () => {
    duration(1, 0, 0);
    enter('speedMultiplier', 500);
    expect(service.durationMinutes()).toBe(1440);
    expect(realDuration()).toBe('0:02:53');

    duration(365, 0, 0);
    enter('speedMultiplier', 1);
    expect(service.durationMinutes()).toBe(525_600);
    expect(realDuration()).toBe('8760:00:00');

    // 0.12 s, which is 0 to the nearest second.
    duration(0, 0, 1);
    enter('speedMultiplier', 500);
    expect(realDuration()).toBe('0:00:00');

    // 21.4 s and 8.6 s.
    enter('speedMultiplier', 7);
    duration(0, 0, 1);
    expect(realDuration()).toBe('0:00:09');
  });

  it('has T but no real duration while s is invalid, and neither for an invalid duration', () => {
    enter('speedMultiplier', null);
    expect(service.durationMinutes()).toBe(150);
    expect(service.realDurationSeconds()).toBeNull();

    enter('speedMultiplier', 2);
    duration(0, 0, 0);
    expect(service.durationMinutes()).toBeNull();
    expect(service.realDurationSeconds()).toBeNull();
  });

  it('is not changed by an invalid multiplier for T and the real duration', () => {
    enter('machinePowerMultipliers.HighBay01', 3);

    expect(service.durationMinutes()).toBe(150);
    expect(realDuration()).toBe('1:15:00');
  });

  it('keeps the values for whoever asks next', () => {
    enter('speedMultiplier', 7);
    enter('packageGenerationInterval', 9);

    const again = TestBed.inject(SimulationFormService);

    expect(again.form.controls.speedMultiplier.value).toBe(7);
    expect(again.form.controls.packageGenerationInterval.value).toBe(9);
  });

  it('replaces every value, also invalid ones, with a whole parameter set', () => {
    duration(0, 24, 0);
    enter('speedMultiplier', null);
    enter('packageGenerationInterval', 9);
    enter('machinePowerMultipliers.HighBay01', 3);
    const parameters = {
      simulationDays: 1,
      simulationHours: 3,
      simulationMinutes: 5,
      speedMultiplier: 7,
      packageGenerationInterval: 2.5,
      // A different one for each machine, so that a mix-up would show.
      machinePowerMultipliers: Object.fromEntries(
        MACHINE_NAMES.map((name, i) => [name, (6 + i) / 10]),
      ) as Record<MachineName, number>,
    };

    service.use(parameters);

    expect(service.form.valid).toBeTrue();
    expect(service.parameters()).toEqual(parameters);
    expect(service.durationMinutes()).toBe(1625);
  });

  it('writes seconds as h:mm:ss', () => {
    expect([0, 5, 65, 3600, 4500, 36_061].map(formatClock))
      .toEqual(['0:00:00', '0:00:05', '0:01:05', '1:00:00', '1:15:00', '10:01:01']);
  });
});
