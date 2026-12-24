import { MACHINES } from '../live/live.model';
import { createRunForm, fillRunForm, realSeconds, runParameters, totalMinutes } from './run-form';
import { formatDuration, formatPercentage } from './run-format';

describe('Run parameter form', () => {
  it('holds the defaults of SRS Table 3.2, which are valid, with the machines in process order', () => {
    const form = createRunForm();

    expect(form.valid).toBeTrue();
    expect(runParameters(form)).toEqual({
      simulationDays: 0,
      simulationHours: 2,
      simulationMinutes: 30,
      speedMultiplier: 2,
      packageGenerationInterval: 1,
      machinePowerMultipliers: {
        SortingLine01: 1, VacuumGripper02: 1, ConveyorBelt01: 1, VacuumGripper01: 1, MultiProcessing01: 1,
        HighBay01: 1
      }
    });
    expect(Object.keys(form.controls.machinePowerMultipliers.controls)).toEqual([...MACHINES]);
  });

  /** Whether the input at the path accepts the value; the rest of the form keeps its defaults. */
  function accepts(path: string, value: number | null): boolean {
    const control = createRunForm().get(path)!;
    control.setValue(value as never);
    return control.valid;
  }

  const wholeNumbers: [string, number, number, string][] = [
    ['duration.simulationDays', 0, 365, 'Enter a whole number from 0 to 365.'],
    ['duration.simulationHours', 0, 23, 'Enter a whole number from 0 to 23.'],
    ['duration.simulationMinutes', 0, 59, 'Enter a whole number from 0 to 59.'],
    ['speedMultiplier', 1, 500, 'Enter a whole number from 1 to 500.']
  ];

  for (const [path, min, max, message] of wholeNumbers) {
    it(`takes whole numbers from ${min} to ${max} for ${path}`, () => {
      expect(accepts(path, min)).toBeTrue();
      expect(accepts(path, max)).toBeTrue();
      for (const value of [min - 1, max + 1, min + 0.5, null, NaN, Infinity]) {
        expect(accepts(path, value)).withContext(String(value)).toBeFalse();
      }
      const control = createRunForm().get(path)!;
      control.setValue(null as never);
      expect(control.errors).toEqual({ invalid: message });
    });
  }

  const decimals: [string, number, number, number[], string][] = [
    ['packageGenerationInterval', 1, 5, [1.1, 2.3, 4.9],
      'Enter a number from 1.0 to 5.0 with at most one decimal.'],
    ...MACHINES.map((machine): [string, number, number, number[], string] =>
      [`machinePowerMultipliers.${machine}`, 0.5, 2, [0.6, 0.7, 1.9],
        'Enter a number from 0.5 to 2.0 with at most one decimal.'])
  ];

  for (const [path, min, max, inside, message] of decimals) {
    it(`takes numbers from ${min} to ${max} with at most one decimal for ${path}`, () => {
      for (const value of [min, max, ...inside]) {
        expect(accepts(path, value)).withContext(String(value)).toBeTrue();
      }
      for (const value of [min - 0.1, max + 0.1, 1.25, 1.05, 1.0000000001, null, NaN, Infinity]) {
        expect(accepts(path, value)).withContext(String(value)).toBeFalse();
      }
      const control = createRunForm().get(path)!;
      control.setValue(1.25 as never);
      expect(control.errors).toEqual({ invalid: message });
    });
  }

  /** The form with this duration. */
  function duration(simulationDays: number | null, simulationHours: number, simulationMinutes: number) {
    const form = createRunForm();
    form.controls.duration.setValue({ simulationDays, simulationHours, simulationMinutes });
    return form;
  }

  it('takes a total duration from 1 minute to 365 days', () => {
    expect(duration(0, 0, 1).valid).toBeTrue();
    expect(duration(365, 0, 0).valid).toBeTrue();
    expect(duration(364, 23, 59).valid).toBeTrue();
    for (const form of [duration(0, 0, 0), duration(365, 0, 1), duration(365, 23, 59)]) {
      expect(form.valid).toBeFalse();
      expect(form.controls.duration.errors).toEqual(
        { invalid: 'The duration must be 1 minute to 365 days (525,600 minutes).' });
    }
  });

  it('says nothing about the total while a part is invalid', () => {
    const form = duration(null, 0, 0);

    expect(form.valid).toBeFalse();
    expect(form.controls.duration.errors).toBeNull();
    expect(totalMinutes(form.controls.duration)).toBeNull();
    expect(realSeconds(form)).toBeNull();
  });

  it('gives T = 150 min and a real duration of 1:15:00 for the defaults', () => {
    const form = createRunForm();

    expect(totalMinutes(form.controls.duration)).toBe(150);
    expect(formatDuration(realSeconds(form)!)).toBe('1:15:00');
  });

  it('divides T by s, to the nearest second', () => {
    const form = duration(1, 2, 30);
    form.controls.speedMultiplier.setValue(500);
    expect(totalMinutes(form.controls.duration)).toBe(1590);
    expect(realSeconds(form)).toBe(191); // 190.8 s

    form.controls.speedMultiplier.setValue(7);
    expect(realSeconds(form)).toBe(13_629); // 13,628.57 s
  });

  it('can tell T but not the real duration while s is invalid', () => {
    const form = createRunForm();
    form.controls.speedMultiplier.setValue(0);

    expect(totalMinutes(form.controls.duration)).toBe(150);
    expect(realSeconds(form)).toBeNull();
  });

  it('writes durations as h:mm:ss', () => {
    expect(formatDuration(0)).toBe('0:00:00');
    expect(formatDuration(9)).toBe('0:00:09');
    expect(formatDuration(191)).toBe('0:03:11');
    expect(formatDuration(4500)).toBe('1:15:00');
    expect(formatDuration(36_000)).toBe('10:00:00');
    expect(formatDuration(525_600 * 60)).toBe('8760:00:00');
  });

  it('writes percentages with one decimal, never rounded up', () => {
    expect(formatPercentage(0)).toBe('0.0');
    expect(formatPercentage(3.3333)).toBe('3.3');
    expect(formatPercentage(99.9999)).toBe('99.9');
    expect(formatPercentage(100)).toBe('100.0');
  });

  // ---- Filling the form with a suggestion ---------------------------------------

  /** A different value in every input. */
  const suggested = (simulationDays: number, simulationHours: number, simulationMinutes: number) => ({
    simulationDays, simulationHours, simulationMinutes, speedMultiplier: 37, packageGenerationInterval: 2.3,
    machinePowerMultipliers: {
      SortingLine01: 0.5, VacuumGripper02: 0.6, ConveyorBelt01: 0.7, VacuumGripper01: 0.8,
      MultiProcessing01: 0.9, HighBay01: 2
    }
  });

  /** A form that held something else, invalid even, before it was filled. */
  function filled(parameters: ReturnType<typeof suggested>) {
    const form = createRunForm();
    form.controls.speedMultiplier.setValue(9000);
    form.controls.machinePowerMultipliers.controls.HighBay01.setValue(null);
    fillRunForm(form, parameters);
    return form;
  }

  it('is filled with all parameters', () => {
    const form = filled(suggested(1, 2, 3));

    expect(form.valid).toBeTrue();
    expect(runParameters(form)).toEqual(suggested(1, 2, 3));
  });

  it('takes the parts of T as they are where it accepts them, also at their limits', () => {
    for (const [days, hours, minutes] of [[0, 0, 1], [0, 23, 59], [365, 0, 0], [364, 23, 59], [0, 2, 30]]) {
      const parameters = suggested(days, hours, minutes);

      expect(runParameters(filled(parameters))).withContext(`${days} d ${hours} h ${minutes} min`).toEqual(parameters);
    }
  });

  const beyond: [number[], number[]][] = [
    [[0, 0, 600], [0, 10, 0]],
    [[0, 0, 60], [0, 1, 0]],
    [[0, 24, 0], [1, 0, 0]],
    [[0, 25, 61], [1, 2, 1]],
    [[1, 0, 1500], [2, 1, 0]],
    [[0, 0, 525_600], [365, 0, 0]],
    [[0, 8760, 0], [365, 0, 0]]
  ];

  for (const [given, expected] of beyond) {
    it(`puts the same T within its limits for ${given.join(', ')} (d, h, min)`, () => {
      const form = filled(suggested(given[0], given[1], given[2]));

      expect(form.valid).toBeTrue();
      expect(runParameters(form)).toEqual(suggested(expected[0], expected[1], expected[2]));
    });
  }

  it('does not change the parameters it is filled from when the form is edited', () => {
    const parameters = suggested(0, 1, 0);
    const form = filled(parameters);

    form.controls.machinePowerMultipliers.controls.HighBay01.setValue(1);

    expect(parameters.machinePowerMultipliers.HighBay01).toBe(2);
  });
});
