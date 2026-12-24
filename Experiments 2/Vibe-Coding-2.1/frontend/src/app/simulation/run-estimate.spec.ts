import { estimateRun, formatTime } from './run-estimate';
import { RunForm, defaultForm } from './run-form';

describe('run estimate', () => {
  const form = (changes: Partial<RunForm> = {}): RunForm => ({ ...defaultForm('A'), ...changes });
  const only = (...keys: (keyof RunForm['machines'])[]): Partial<RunForm> => ({
    machines: { ...defaultForm('A').machines, ...Object.fromEntries(keys.map(key => [key, true])) }
  });

  /** AC-11, first setup. */
  it('takes 89 s of plant and real time for a full run of one red and one blue workpiece', () => {
    expect(estimateRun(form({ allMachines: true }))).toEqual({ plantMs: 89_000, realMs: 89_000, tooLong: false });
  });

  /** AC-11, second setup. */
  it('adds the time of recoveries and divides by the speed', () => {
    const estimate = estimateRun(form({
      ...only('multiProcessing'), redPackagesCount: 10, bluePackagesCount: 10, packageOrder: 'RANDOM',
      errorChancePercent: 10, errorRecoveryTimeSec: 10, simulationSpeed: 100
    }));

    expect(estimate).toEqual({ plantMs: 420_000, realMs: 4_200, tooLong: false });
  });

  it('takes the largest cycle of the selected slots and the transitions of that slot', () => {
    const base = { errorChancePercent: 100, errorRecoveryTimeSec: 1 };

    expect(estimateRun(form({ ...only('sortingLine', 'highBay'), ...base }))!.plantMs)
      .toBe(2 * 10_000 + 2 * 500 + 2 * 8 * 1_000);
    expect(estimateRun(form({ ...only('conveyorBelt', 'vacuumGripper-1'), ...base }))!.plantMs)
      .toBe(2 * 7_000 + 2 * 6 * 1_000);
  });

  it('gives a tie to the sorting line', () => {
    const estimate = estimateRun(form({ ...only('conveyorBelt', 'sortingLine'), errorChancePercent: 100,
      errorRecoveryTimeSec: 1 }));

    // Four transitions of the sorting line, not the conveyor belt's three.
    expect(estimate!.plantMs).toBe(2 * 4_000 + 2 * 500 + 2 * 4 * 1_000);
  });

  it('counts the swaps of the sorting line by the order and the colours', () => {
    const line = only('sortingLine');
    const plant = (changes: Partial<RunForm>) => estimateRun(form({ ...line, ...changes }))!.plantMs;

    expect(plant({ redPackagesCount: 5, bluePackagesCount: 0 }) - 5 * 4_000).toBe(500);
    expect(plant({ redPackagesCount: 0, bluePackagesCount: 3 }) - 3 * 4_000).toBe(500);
    expect(plant({ redPackagesCount: 5, bluePackagesCount: 4 }) - 9 * 4_000).toBe(1_000);
    expect(plant({ packageOrder: 'RANDOM', redPackagesCount: 5, bluePackagesCount: 4 }) - 9 * 4_000).toBe(5 * 500);
    expect(plant({ packageOrder: 'RANDOM', redPackagesCount: 1, bluePackagesCount: 0 }) - 4_000).toBe(500);
  });

  it('adds no swap time without the sorting line', () => {
    expect(estimateRun(form(only('highBay')))!.plantMs).toBe(2 * 10_000);
  });

  it('adds no colour surcharge and counts only the error chance', () => {
    expect(estimateRun(form({ ...only('highBay'), nonRecoverableErrorChancePercent: 100, maxRetriesPerPackage: 9 }))!
      .plantMs).toBe(20_000);
  });

  it('flags a real time only above 600 s', () => {
    // The high bay takes 10 s a workpiece.
    const at = (red: number) => estimateRun(form({ ...only('highBay'), redPackagesCount: red, bluePackagesCount: 0 }));

    expect(at(60)).toEqual({ plantMs: 600_000, realMs: 600_000, tooLong: false });
    expect(at(61)!.tooLong).toBeTrue();
    expect(estimateRun(form({ ...only('highBay'), redPackagesCount: 61, bluePackagesCount: 0, simulationSpeed: 2 }))!
      .tooLong).toBeFalse();
  });

  it('gives no estimate without a valid run', () => {
    const full = { allMachines: true };

    expect(estimateRun(form({ ...full, redPackagesCount: 0, bluePackagesCount: 0 }))).toBeNull();
    expect(estimateRun(form())).toBeNull();
    expect(estimateRun(form({ ...full, redPackagesCount: null }))).toBeNull();
    expect(estimateRun(form({ ...full, errorChancePercent: null }))).toBeNull();
    expect(estimateRun(form({ ...full, errorChancePercent: 101 }))).toBeNull();
    expect(estimateRun(form({ ...full, errorRecoveryTimeSec: -1 }))).toBeNull();
    expect(estimateRun(form({ ...full, bluePackagesCount: 1.5 }))).toBeNull();
    expect(estimateRun(form({ ...full, simulationSpeed: 3 }))).toBeNull();
    expect(estimateRun(form({ ...full, redPackagesCount: 0 }))).not.toBeNull();
  });

  it('writes times as seconds, and long ones also in minutes', () => {
    expect(formatTime(89_000)).toBe('89 s (1 min 29 s)');
    expect(formatTime(4_200)).toBe('4.2 s');
    expect(formatTime(420_000)).toBe('420 s (7 min)');
    expect(formatTime(0)).toBe('0 s');
    expect(formatTime(3_725_000)).toBe('3725 s (1 h 2 min 5 s)');
  });
});
