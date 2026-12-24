import { defaultForm, MACHINE_OPTIONS, RunForm, SPEED_PRESETS, toRequest, validateForm } from './run-form';

describe('run form', () => {
  const valid = (patch: Partial<RunForm> = {}): RunForm => ({ ...defaultForm(0), machines: ['highBay'], ...patch });

  it('has the defaults of Table 3.3 and counts the runs for the name', () => {
    const f = defaultForm(3);
    expect(f).toEqual({
      name: 'Simulation 4',
      speed: 1,
      full: false,
      machines: [],
      errorChancePercent: 0,
      nonRecoverableErrorChancePercent: 0,
      maxRetries: 2,
      recoverySec: 10,
      red: 1,
      blue: 1,
      order: 'COLOR_SORTED',
      seed: 0,
      verbose: false,
    });
    expect(defaultForm(0).name).toBe('Simulation 1');
  });

  it('offers exactly the thirteen speeds and the six machines in line order', () => {
    expect(SPEED_PRESETS).toEqual([1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000]);
    expect(MACHINE_OPTIONS.map((o) => o.key)).toEqual([
      'sortingLine', 'vacuumGripper-1', 'conveyorBelt', 'vacuumGripper-2', 'multiProcessing', 'highBay',
    ]);
  });

  it('accepts a valid partial run and a full run without machines', () => {
    expect(validateForm(valid())).toBeNull();
    expect(validateForm(valid({ machines: [], full: true }))).toBeNull();
  });

  it('refuses a blank name', () => {
    expect(validateForm(valid({ name: '' }))).toContain('name');
    expect(validateForm(valid({ name: '   ' }))).toContain('name');
  });

  it('refuses zero workpieces', () => {
    expect(validateForm(valid({ red: 0, blue: 0 }))).toContain('At least one workpiece');
    expect(validateForm(valid({ red: 0, blue: 1 }))).toBeNull();
  });

  it('refuses an error chance above 100 % and one below 0', () => {
    expect(validateForm(valid({ errorChancePercent: 101 }))).toContain('error chance');
    expect(validateForm(valid({ errorChancePercent: 100 }))).toBeNull();
    expect(validateForm(valid({ errorChancePercent: -1 }))).toContain('error chance');
  });

  it('refuses a partial run without machines', () => {
    expect(validateForm(valid({ machines: [] }))).toContain('Select at least one machine');
  });

  it('refuses other values outside Table 3.3', () => {
    expect(validateForm(valid({ nonRecoverableErrorChancePercent: 101 }))).toContain('non-recoverable');
    expect(validateForm(valid({ errorChancePercent: 10.5 }))).toContain('error chance');
    expect(validateForm(valid({ errorChancePercent: null }))).toContain('error chance');
    expect(validateForm(valid({ maxRetries: -1 }))).toContain('retries');
    expect(validateForm(valid({ recoverySec: -1 }))).toContain('recovery');
    expect(validateForm(valid({ red: -1 }))).toContain('red');
    expect(validateForm(valid({ blue: 2.5 }))).toContain('blue');
    expect(validateForm(valid({ seed: -1 }))).toContain('seed');
    expect(validateForm(valid({ seed: 2147483648 }))).toContain('seed');
    expect(validateForm(valid({ seed: 2147483647 }))).toBeNull();
    expect(validateForm(valid({ speed: 3 }))).toContain('speed');
    expect(validateForm(valid({ speed: null }))).toContain('speed');
  });

  it('builds the request with the Table 3.3 names and machine keys in line order', () => {
    const body = toRequest(valid({ machines: ['highBay', 'sortingLine'], name: 'x', speed: 100, order: 'RANDOM', seed: 7, verbose: true }));
    expect(body).toEqual({
      simulationName: 'x',
      simulationSpeed: 100,
      allMachines: false,
      machineKeys: 'sortingLine,highBay',
      errorChancePercent: 0,
      nonRecoverableErrorChancePercent: 0,
      maxRetriesPerPackage: 2,
      errorRecoveryTimeSec: 10,
      redPackagesCount: 1,
      bluePackagesCount: 1,
      packageOrder: 'RANDOM',
      randomSeed: 7,
      verboseLog: true,
    });
  });

  it('sends an empty machine key list for a full run', () => {
    const body = toRequest(valid({ full: true, machines: ['highBay'] }));
    expect(body.allMachines).toBeTrue();
    expect(body.machineKeys).toBe('');
  });
});
