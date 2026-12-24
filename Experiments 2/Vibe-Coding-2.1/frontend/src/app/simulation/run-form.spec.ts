import { RunForm, SPEED_PRESETS, defaultForm, problemOf, requestOf, suggestedName } from './run-form';

describe('run form', () => {
  /** The defaults with a full run, which are fit to start. */
  const valid = (changes: Partial<RunForm> = {}): RunForm => ({ ...defaultForm('A'), allMachines: true, ...changes });

  it('has the defaults of Table 3.3', () => {
    expect(requestOf({ ...defaultForm(suggestedName(2)), allMachines: true })).toEqual({
      simulationName: 'Simulation 3',
      simulationSpeed: 1,
      allMachines: true,
      machineKeys: '',
      errorChancePercent: 0,
      nonRecoverableErrorChancePercent: 0,
      maxRetriesPerPackage: 2,
      errorRecoveryTimeSec: 10,
      redPackagesCount: 1,
      bluePackagesCount: 1,
      packageOrder: 'COLOR_SORTED',
      randomSeed: 0,
      verboseLog: false
    });
    const fresh = defaultForm('A');
    expect(fresh.allMachines).toBeFalse();
    expect(Object.values(fresh.machines)).toEqual([false, false, false, false, false, false]);
    expect(SPEED_PRESETS).toEqual([1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000]);
  });

  it('accepts the defaults of a full run', () => {
    expect(problemOf(valid())).toBeNull();
  });

  it('refuses a blank name', () => {
    expect(problemOf(valid({ simulationName: '  ' }))).toContain('name');
  });

  it('refuses a batch without a workpiece', () => {
    expect(problemOf(valid({ redPackagesCount: 0, bluePackagesCount: 0 }))).toContain('no workpiece');
    expect(problemOf(valid({ redPackagesCount: 0 }))).toBeNull();
  });

  it('refuses an error chance above 100 %', () => {
    expect(problemOf(valid({ errorChancePercent: 101 }))).toContain('Error chance');
    expect(problemOf(valid({ errorChancePercent: 100 }))).toBeNull();
  });

  it('refuses a partial run without machines', () => {
    expect(problemOf(defaultForm('A'))).toContain('at least one machine');
  });

  it('refuses every other value outside Table 3.3', () => {
    const cases: [Partial<RunForm>, string][] = [
      [{ simulationSpeed: 3 }, 'speed'],
      [{ nonRecoverableErrorChancePercent: 101 }, 'Non-recoverable'],
      [{ maxRetriesPerPackage: -1 }, 'Retries'],
      [{ maxRetriesPerPackage: null }, 'Retries'],
      [{ errorRecoveryTimeSec: 1.5 }, 'Recovery'],
      [{ redPackagesCount: -1 }, 'Red'],
      [{ bluePackagesCount: 2147483648 }, 'Blue'],
      [{ redPackagesCount: 2147483647 }, 'together'],
      [{ randomSeed: null }, 'Seed']
    ];
    for (const [changes, word] of cases) {
      expect(problemOf(valid(changes))).withContext(JSON.stringify(changes)).toContain(word);
    }
  });

  it('sends the selected machines in line order, and none for a full run', () => {
    const form = defaultForm('A');
    form.machines.highBay = true;
    form.machines.sortingLine = true;

    expect(requestOf(form).machineKeys).toBe('sortingLine,highBay');
    expect(requestOf({ ...form, allMachines: true }).machineKeys).toBe('');
  });
});
