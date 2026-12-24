import { TestBed } from '@angular/core/testing';

import { MACHINES } from '../live/live.model';
import { formatClock, formatPercentage, realDurationSeconds } from './durations';
import { FIELDS, SimulationFormService, allowed } from './simulation-form.service';

describe('SimulationFormService', () => {
  let service: SimulationFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SimulationFormService);
  });

  const control = (name: string) => service.form.get(name)!;

  function set(name: string, value: number | null): void {
    control(name).setValue(value);
  }

  function duration(days: number, hours: number, minutes: number): void {
    set('days', days);
    set('hours', hours);
    set('minutes', minutes);
  }

  it('starts with the defaults of Table 3.2, and they are valid', () => {
    expect(service.parameters()).toEqual({
      simulationDays: 0,
      simulationHours: 2,
      simulationMinutes: 30,
      speedMultiplier: 2,
      packageGenerationInterval: 1,
      machinePowerMultipliers: Object.fromEntries(MACHINES.map((machine) => [machine, 1])),
    });
    expect(Object.keys(service.parameters().machinePowerMultipliers)).toEqual([...MACHINES]);
    expect(service.form.valid).toBeTrue();
    expect(service.durationMinutes()).toBe(150);
    expect(service.speed()).toBe(2);
  });

  const limits: [string, number[], number[]][] = [
    ['days', [0, 365], [-1, 366, 1.5]],
    ['hours', [0, 23], [-1, 24, 0.5]],
    ['minutes', [0, 59], [-1, 60, 29.9]],
    ['speed', [1, 500], [0, 501, 2.5]],
    ['interval', [1, 1.1, 2.3, 4.9, 5], [0.9, 5.1, 1.25, 1.00000001, 0]],
    ['multipliers.HighBay01', [0.5, 0.7, 1.3, 2], [0.4, 2.1, 0.55, 1.0000001]],
  ];

  for (const [name, accepted, refused] of limits) {
    it(`accepts for ${name} exactly what Table 3.2 and I-12 allow`, () => {
      // A duration that stays within its total whatever the part under test is.
      duration(1, 1, 1);
      if (name === 'days') {
        duration(1, 0, 0);
      }
      for (const value of accepted) {
        set(name, value);
        expect(control(name).valid).withContext(`${name} = ${value}`).toBeTrue();
      }
      for (const value of refused) {
        set(name, value);
        expect(control(name).valid).withContext(`${name} = ${value}`).toBeFalse();
        expect(service.form.valid).withContext(`form with ${name} = ${value}`).toBeFalse();
      }
    });
  }

  it('does not accept an empty field', () => {
    for (const name of ['days', 'hours', 'minutes', 'speed', 'interval', 'multipliers.SortingLine01']) {
      const before = control(name).value;
      set(name, null);
      expect(control(name).valid).withContext(name).toBeFalse();
      set(name, before);
    }
    expect(service.form.valid).toBeTrue();
  });

  it('needs a total of 1 minute to 365 days', () => {
    for (const [days, hours, minutes] of [[0, 0, 1], [365, 0, 0], [364, 23, 59]]) {
      duration(days, hours, minutes);
      expect(service.form.valid).withContext(`${days} ${hours} ${minutes}`).toBeTrue();
    }
    for (const [days, hours, minutes] of [[0, 0, 0], [365, 0, 1], [365, 1, 0]]) {
      duration(days, hours, minutes);
      expect(service.form.hasError('totalDuration')).withContext(`${days} ${hours} ${minutes}`).toBeTrue();
      expect(service.durationMinutes()).toBeNull();
    }
  });

  it('gives no duration while a part of it is not allowed, and no speed while that is not', () => {
    set('hours', 24);
    expect(service.durationMinutes()).toBeNull();
    // The total is not judged on parts that are not allowed.
    expect(service.form.hasError('totalDuration')).toBeFalse();
    set('speed', 501);
    expect(service.speed()).toBeNull();
  });

  /** A set as a suggestion has it, with a value of its own for every field. */
  const suggested = (days: number, hours: number, minutes: number) => ({
    simulationDays: days,
    simulationHours: hours,
    simulationMinutes: minutes,
    speedMultiplier: 437,
    packageGenerationInterval: 4.7,
    machinePowerMultipliers: Object.fromEntries(MACHINES.map((machine, i) => [machine, [0.5, 0.7, 1.1, 1.3, 1.9, 2][i]])),
  });

  it('takes over a parameter set into every field, valid and sent as it came', () => {
    set('hours', 24);
    set('interval', null);

    service.use(suggested(365, 0, 0));

    expect(service.form.valid).toBeTrue();
    expect(service.parameters()).toEqual(suggested(365, 0, 0));
    expect(control('multipliers.MultiProcessing01').value).toBe(1.9);
  });

  it('keeps duration parts the form allows as they are, also where T could be written shorter', () => {
    for (const [days, hours, minutes] of [[0, 23, 59], [364, 23, 59], [0, 0, 1]]) {
      service.use(suggested(days, hours, minutes));

      expect([control('days').value, control('hours').value, control('minutes').value]).toEqual([days, hours, minutes]);
      expect(service.form.valid).toBeTrue();
    }
  });

  // The API takes such parts; the form would show them as invalid and could not start the run.
  const outOfRange: [number[], number[]][] = [
    [[0, 0, 1590], [1, 2, 30]],
    [[0, 24, 0], [1, 0, 0]],
    [[0, 0, 60], [0, 1, 0]],
    [[2, 30, 5], [3, 6, 5]],
    [[364, 0, 1440], [365, 0, 0]],
    [[0, 8760, 0], [365, 0, 0]],
    [[0, 0, 525600], [365, 0, 0]],
  ];

  for (const [given, taken] of outOfRange) {
    it(`writes the duration ${given.join(' ')} as ${taken.join(' ')}`, () => {
      service.use(suggested(given[0], given[1], given[2]));

      expect([control('days').value, control('hours').value, control('minutes').value]).toEqual(taken);
      expect(service.form.valid).toBeTrue();
      expect(service.durationMinutes()).toBe(given[0] * 1440 + given[1] * 60 + given[2]);
    });
  }

  it('keeps what was entered for the whole application', () => {
    set('speed', 60);
    set('multipliers.VacuumGripper02', 1.7);

    const again = TestBed.inject(SimulationFormService);

    expect(again.parameters().speedMultiplier).toBe(60);
    expect(again.parameters().machinePowerMultipliers['VacuumGripper02']).toBe(1.7);
  });

  it('says in words what a field allows', () => {
    expect(allowed(FIELDS.hours)).toBe('A whole number from 0 to 23');
    expect(allowed(FIELDS.interval)).toBe('From 1.0 to 5.0, at most one decimal');
    expect(allowed(FIELDS.multiplier)).toBe('From 0.5 to 2.0, at most one decimal');
  });
});

describe('durations', () => {
  it('shows the real duration of the defaults as 1:15:00', () => {
    expect(formatClock(realDurationSeconds(150, 2))).toBe('1:15:00');
  });

  it('formats seconds as h:mm:ss, rounded to the nearest second', () => {
    expect(formatClock(0)).toBe('0:00:00');
    expect(formatClock(59.4)).toBe('0:00:59');
    expect(formatClock(59.5)).toBe('0:01:00');
    expect(formatClock(3599.6)).toBe('1:00:00');
    expect(formatClock(36_000 + 61)).toBe('10:01:01');
    // One minute at speed 500 takes 0.12 s.
    expect(formatClock(realDurationSeconds(1, 500))).toBe('0:00:00');
    // A year at real speed: the hours are not capped.
    expect(formatClock(realDurationSeconds(525_600, 1))).toBe('8760:00:00');
    expect(formatClock(realDurationSeconds(10, 7))).toBe('0:01:26');
  });

  it('shows a percentage rounded down, so that 100.0 comes only at the end', () => {
    expect(formatPercentage(0)).toBe('0.0');
    expect(formatPercentage(33.333333)).toBe('33.3');
    expect(formatPercentage(99.99999)).toBe('99.9');
    expect(formatPercentage(100)).toBe('100.0');
  });
});
