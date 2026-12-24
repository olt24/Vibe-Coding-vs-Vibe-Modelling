import { defaultForm, FormValues, MAX_INT, SLOTS, SPEED_PRESETS, toRequest, validate } from './simulation-config';

function valid(extra: Partial<FormValues> = {}): FormValues {
  return { ...defaultForm(0), full: true, ...extra };
}

describe('simulation-config', () => {
  it('has the defaults of Table 3.3', () => {
    expect(defaultForm(0)).toEqual({
      name: 'Simulation 1', speed: 1, full: false, machines: [], errorChancePercent: 0, nonRecoverableErrorChancePercent: 0,
      maxRetriesPerPackage: 2, errorRecoveryTimeSec: 10, redPackagesCount: 1, bluePackagesCount: 1, packageOrder: 'COLOR_SORTED',
      randomSeed: 0, verboseLog: false,
    });
  });

  it('names the default after the number of runs plus one', () => {
    expect(defaultForm(3).name).toBe('Simulation 4');
  });

  it('offers the thirteen speed presets and the six slots in line order', () => {
    expect(SPEED_PRESETS).toEqual([1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000]);
    expect(SLOTS.map((s) => s.key)).toEqual(['sortingLine', 'vacuumGripper-1', 'conveyorBelt', 'vacuumGripper-2', 'multiProcessing', 'highBay']);
  });

  it('accepts the defaults of a full run', () => {
    expect(validate(valid())).toBeNull();
  });

  it('refuses a blank name', () => {
    expect(validate(valid({ name: '' }))).toContain('name');
    expect(validate(valid({ name: '   ' }))).toContain('name');
  });

  it('refuses no workpiece', () => {
    expect(validate(valid({ redPackagesCount: 0, bluePackagesCount: 0 }))).toContain('workpiece');
    expect(validate(valid({ redPackagesCount: 0, bluePackagesCount: 1 }))).toBeNull();
  });

  it('refuses an error chance above 100 %', () => {
    expect(validate(valid({ errorChancePercent: 101 }))).toContain('error chance');
    expect(validate(valid({ errorChancePercent: 100 }))).toBeNull();
  });

  it('refuses a partial run without machines', () => {
    expect(validate(valid({ full: false, machines: [] }))).toContain('machine');
    expect(validate(valid({ full: false, machines: ['highBay'] }))).toBeNull();
  });

  it('refuses other values outside Table 3.3 and names the parameter', () => {
    expect(validate(valid({ maxRetriesPerPackage: -1 }))).toContain('retries');
    expect(validate(valid({ randomSeed: 1.5 }))).toContain('seed');
    expect(validate(valid({ randomSeed: MAX_INT + 1 }))).toContain('seed');
    expect(validate(valid({ errorRecoveryTimeSec: null }))).toContain('recovery');
    expect(validate(valid({ nonRecoverableErrorChancePercent: 101 }))).toContain('non-recoverable');
    expect(validate(valid({ errorChancePercent: -1 }))).toContain('error chance');
    expect(validate(valid({ errorChancePercent: null }))).toContain('error chance');
    expect(validate(valid({ redPackagesCount: 2.5 }))).toContain('Red');
    expect(validate(valid({ bluePackagesCount: null }))).toContain('Blue');
    expect(validate(valid({ speed: 3 }))).toContain('speed');
    expect(validate(valid({ packageOrder: 'X' }))).toContain('order');
  });

  it('sends the selected machines in line order, whatever order they were chosen in', () => {
    const request = toRequest(valid({ full: false, machines: ['highBay', 'sortingLine'] }));
    expect(request.allMachines).toBeFalse();
    expect(request.machineKeys).toBe('sortingLine,highBay');
  });

  it('sends an empty machineKeys for a full run even if machines are ticked', () => {
    const request = toRequest(valid({ full: true, machines: ['highBay'] }));
    expect(request.allMachines).toBeTrue();
    expect(request.machineKeys).toBe('');
  });

  it('builds the Table 3.3 request', () => {
    expect(toRequest(valid({ speed: 100, name: 'Acceptance' }))).toEqual({
      simulationName: 'Acceptance', simulationSpeed: 100, allMachines: true, machineKeys: '', errorChancePercent: 0,
      nonRecoverableErrorChancePercent: 0, maxRetriesPerPackage: 2, errorRecoveryTimeSec: 10, redPackagesCount: 1,
      bluePackagesCount: 1, packageOrder: 'COLOR_SORTED', randomSeed: 0, verboseLog: false,
    });
  });
});
