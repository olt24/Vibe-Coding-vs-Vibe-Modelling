import { defaultForm, RunForm } from './run-form';
import { estimateRun, formatEstimate, FULL_CYCLE_MS, SLOT_CYCLES, swaps } from './run-estimate';

describe('run estimate', () => {
  /** The AC-5 setup: a full run with 1 red and 1 blue workpiece, COLOR_SORTED, no errors. */
  const ac5 = (patch: Partial<RunForm> = {}): RunForm => ({ ...defaultForm(0), full: true, ...patch });
  const partial = (machines: string[], patch: Partial<RunForm> = {}): RunForm => ({ ...defaultForm(0), machines, ...patch });

  it('has the six cycles that add up to the 44,000 ms of a full run', () => {
    expect(Object.values(SLOT_CYCLES).map((s) => s.cycleMs)).toEqual([4000, 7000, 4000, 7000, 12000, 10000]);
    expect(Object.values(SLOT_CYCLES).reduce((sum, s) => sum + s.cycleMs, 0)).toBe(FULL_CYCLE_MS);
    expect(Object.values(SLOT_CYCLES).map((s) => s.transitions)).toEqual([4, 6, 3, 6, 9, 8]);
    expect(Object.values(SLOT_CYCLES).reduce((sum, s) => sum + s.transitions, 0)).toBe(36);
  });

  it('AC-11, first setup: 89 s plant and 89 s real at speed 1', () => {
    const e = estimateRun(ac5())!;
    expect(e.plantMs).toBe(89_000); // 2 x 44,000 + 2 swaps x 500
    expect(e.realMs).toBe(89_000);
    expect(formatEstimate(e.plantMs)).toBe('89 s');
    expect(e.long).toBeFalse();
  });

  it('AC-11, second setup: 420 s plant and 4.2 s real', () => {
    const e = estimateRun(partial(['multiProcessing'], { red: 10, blue: 10, order: 'RANDOM', errorChancePercent: 10, recoverySec: 10, speed: 100 }))!;
    expect(e.plantMs).toBe(420_000); // 20 x 12,000 + 20 x 9 x 10 % x 10 s = 240,000 + 180,000
    expect(e.realMs).toBe(4_200);
    expect(formatEstimate(e.realMs)).toBe('4.2 s');
    expect(formatEstimate(e.plantMs)).toBe('420 s (7.0 min)');
  });

  it('uses the largest selected cycle and the transitions of that slot', () => {
    // sortingLine 4,000 and highBay 10,000: cycle 10,000, 8 transitions; one swap (one colour) is added for the sorting line
    const e = estimateRun(partial(['sortingLine', 'highBay'], { red: 3, blue: 0, errorChancePercent: 50, recoverySec: 2 }))!;
    expect(e.plantMs).toBe(3 * 10_000 + 500 + 3 * 8 * 50 * 2 * 10);
  });

  it('prefers the sorting line on a cycle tie with the conveyor belt', () => {
    const e = estimateRun(partial(['conveyorBelt', 'sortingLine'], { red: 1, blue: 0, errorChancePercent: 100, recoverySec: 1 }))!;
    expect(e.plantMs).toBe(4_000 + 500 + 1 * 4 * 100 * 1 * 10); // 4 transitions, not the belt's 3
    const belt = estimateRun(partial(['conveyorBelt'], { red: 1, blue: 0, errorChancePercent: 100, recoverySec: 1 }))!;
    expect(belt.plantMs).toBe(4_000 + 1 * 3 * 100 * 1 * 10); // no swap without the sorting line
  });

  it('treats the two grippers (equal cycles) alike and adds no swap without the sorting line', () => {
    const e = estimateRun(partial(['vacuumGripper-1', 'vacuumGripper-2'], { red: 2, blue: 2 }))!;
    expect(e.plantMs).toBe(4 * 7_000);
  });

  it('counts swaps: N / 2 + 1 for RANDOM, 2 for both colours, otherwise 1', () => {
    expect(swaps(5, 'RANDOM', 3, 2)).toBe(3);
    expect(swaps(4, 'RANDOM', 4, 0)).toBe(3);
    expect(swaps(1, 'RANDOM', 1, 0)).toBe(1);
    expect(swaps(5, 'COLOR_SORTED', 3, 2)).toBe(2);
    expect(swaps(3, 'COLOR_SORTED', 3, 0)).toBe(1);
    expect(swaps(3, 'COLOR_SORTED', 0, 3)).toBe(1);
    expect(estimateRun(ac5({ order: 'RANDOM', red: 3, blue: 2 }))!.plantMs).toBe(5 * 44_000 + 3 * 500);
    expect(estimateRun(ac5({ red: 3, blue: 0 }))!.plantMs).toBe(3 * 44_000 + 500);
  });

  it('adds the expected error recovery time with 36 transitions for a full run', () => {
    const e = estimateRun(ac5({ errorChancePercent: 10, recoverySec: 10 }))!;
    expect(e.plantMs).toBe(89_000 + 2 * 36 * 10 * 10 * 10); // 72,000 ms
  });

  it('divides the plant time by the speed', () => {
    expect(estimateRun(ac5({ speed: 100 }))!.realMs).toBe(890);
    expect(estimateRun(ac5({ speed: 10000 }))!.realMs).toBeCloseTo(8.9, 6);
  });

  it('flags a real time above 600 s, not at 600 s', () => {
    // exact values with the conveyor belt alone: N x 4,000 ms
    const at600 = estimateRun(partial(['conveyorBelt'], { red: 150, blue: 0 }))!; // 150 x 4,000 = 600,000 ms
    expect(at600.realMs).toBe(600_000);
    expect(at600.long).toBeFalse();
    const above = estimateRun(partial(['conveyorBelt'], { red: 151, blue: 0 }))!; // 604,000 ms
    expect(above.long).toBeTrue();
    expect(estimateRun(partial(['conveyorBelt'], { red: 151, blue: 0, speed: 2 }))!.long).toBeFalse();
  });

  it('shows no estimate without a workpiece, without a machine in a partial run or with an invalid number', () => {
    expect(estimateRun(ac5({ red: 0, blue: 0 }))).toBeNull();
    expect(estimateRun(partial([]))).toBeNull();
    for (const bad of [{ red: null }, { blue: null }, { red: 1.5 }, { blue: -1 }, { errorChancePercent: null }, { errorChancePercent: 101 },
      { errorChancePercent: -1 }, { errorChancePercent: 2.5 }, { recoverySec: null }, { recoverySec: -1 }, { speed: null }, { speed: 0 }, { speed: 1.5 }]) {
      expect(estimateRun(ac5(bad as Partial<RunForm>))).withContext(JSON.stringify(bad)).toBeNull();
    }
  });

  it('ignores the machines of a full run, the name and the seed', () => {
    expect(estimateRun(ac5({ machines: ['highBay'], name: '', seed: null }))!.plantMs).toBe(89_000);
  });

  it('accepts one colour only and a zero chance, or a zero recovery time', () => {
    expect(estimateRun(ac5({ red: 0, blue: 2 }))).not.toBeNull();
    expect(estimateRun(ac5({ errorChancePercent: 50, recoverySec: 0 }))!.plantMs).toBe(89_000);
  });

  it('writes seconds whole or with one decimal and adds minutes from 120 s on', () => {
    expect(formatEstimate(89_000)).toBe('89 s');
    expect(formatEstimate(890)).toBe('0.9 s');
    expect(formatEstimate(4_200)).toBe('4.2 s');
    expect(formatEstimate(119_000)).toBe('119 s');
    expect(formatEstimate(120_000)).toBe('120 s (2.0 min)');
    expect(formatEstimate(3_600_000)).toBe('3600 s (60.0 min)');
  });
});
