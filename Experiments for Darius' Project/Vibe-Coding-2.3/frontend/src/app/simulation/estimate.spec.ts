import { SLOT_FIGURES, estimate, secondsText } from './estimate';
import { FormValues, SLOTS, defaultForm } from './simulation-config';

const full = (extra: Partial<FormValues> = {}): FormValues => ({ ...defaultForm(0), full: true, ...extra });
const partial = (machines: string[], extra: Partial<FormValues> = {}): FormValues => ({ ...defaultForm(0), machines, ...extra });

describe('run time estimate', () => {
  it('uses the cycles and transitions of Table 4.1 for every slot', () => {
    expect(Object.keys(SLOT_FIGURES)).toEqual(SLOTS.map((s) => s.key));
    expect(Object.values(SLOT_FIGURES).map((s) => s.cycleMs)).toEqual([4000, 7000, 4000, 7000, 12000, 10000]);
    expect(Object.values(SLOT_FIGURES).map((s) => s.transitions)).toEqual([4, 6, 3, 6, 9, 8]);
  });

  it('gives 89 s plant and real for the first AC-11 setup', () => {
    expect(estimate(full())).toEqual({ plantMs: 89000, realMs: 89000, long: false });
  });

  it('gives 420 s plant and 4.2 s real for the second AC-11 setup', () => {
    const form = partial(['multiProcessing'], {
      redPackagesCount: 10, bluePackagesCount: 10, packageOrder: 'RANDOM', errorChancePercent: 10, errorRecoveryTimeSec: 10, speed: 100,
    });
    const result = estimate(form)!;
    expect([secondsText(result.plantMs), secondsText(result.realMs)]).toEqual(['420 s', '4.2 s']);
  });

  it('counts tool swaps only when the sorting line takes part', () => {
    const counts = { redPackagesCount: 3, bluePackagesCount: 2 };
    expect(estimate(partial(['sortingLine'], counts))!.plantMs).toBe(5 * 4000 + 2 * 500);
    expect(estimate(partial(['sortingLine'], { ...counts, packageOrder: 'RANDOM' }))!.plantMs).toBe(5 * 4000 + 3 * 500);
    expect(estimate(partial(['sortingLine'], { redPackagesCount: 4, bluePackagesCount: 0 }))!.plantMs).toBe(4 * 4000 + 500);
    expect(estimate(partial(['conveyorBelt'], counts))!.plantMs).toBe(5 * 4000);
  });

  it('takes the longest selected cycle, and the sorting line on a tie', () => {
    expect(estimate(partial(['conveyorBelt', 'highBay', 'vacuumGripper-1']))!.plantMs).toBe(2 * 10000);
    // 2 workpieces x 4 transitions x 50 % x 10 s, plus the sorting line's 2 swaps
    const tied = partial(['conveyorBelt', 'sortingLine'], { errorChancePercent: 50 });
    expect(estimate(tied)!.plantMs).toBe(2 * 4000 + 2 * 500 + 2 * 4 * 0.5 * 10000);
    const conveyorOnly = partial(['conveyorBelt'], { errorChancePercent: 50 });
    expect(estimate(conveyorOnly)!.plantMs).toBe(2 * 4000 + 2 * 3 * 0.5 * 10000);
  });

  it('flags only more than 600 s real', () => {
    // conveyor: 150 workpieces x 4 s = 600 s at speed 1
    expect(estimate(partial(['conveyorBelt'], { redPackagesCount: 150, bluePackagesCount: 0 }))!.long).toBeFalse();
    expect(estimate(partial(['conveyorBelt'], { redPackagesCount: 151, bluePackagesCount: 0 }))!.long).toBeTrue();
    expect(estimate(partial(['conveyorBelt'], { redPackagesCount: 151, bluePackagesCount: 0, speed: 2 }))!.long).toBeFalse();
  });

  it('gives none for no workpiece, no machine or an invalid number, but ignores the name', () => {
    expect(estimate(full({ redPackagesCount: 0, bluePackagesCount: 0 }))).toBeNull();
    expect(estimate(partial([]))).toBeNull();
    expect(estimate(full({ errorChancePercent: 101 }))).toBeNull();
    expect(estimate(full({ redPackagesCount: null }))).toBeNull();
    expect(estimate(full({ errorRecoveryTimeSec: 1.5 }))).toBeNull();
    expect(estimate(full({ randomSeed: -1 }))).toBeNull();
    expect(estimate(full({ name: '' }))).not.toBeNull();
  });

  it('writes seconds with at most one decimal', () => {
    expect(secondsText(89000)).toBe('89 s');
    expect(secondsText(4200)).toBe('4.2 s');
    expect(secondsText(8.9)).toBe('under 0.1 s');
  });
});
