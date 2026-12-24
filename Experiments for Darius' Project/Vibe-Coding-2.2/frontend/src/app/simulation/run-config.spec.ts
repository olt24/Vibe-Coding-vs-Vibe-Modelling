import { SimulationDetails } from '../core/simulation.models';
import { CONFIG_KEYS, exportConfig, exportFileName, parseImport } from './run-config';

function run(patch: Partial<SimulationDetails> = {}): SimulationDetails {
  return {
    simulationId: 1, name: 'AC-5 run', state: 'FINISHED', failureReason: '', fullSimulation: false, machineKeys: ' highBay,sortingLine', startTime: '', duration: 1,
    totalConsumption: 0, avgConsumption: 0, countMachines: 2,
    config: { speedModifier: 100, errorChance: 0.15, nonRecoverableErrorChance: 0.07, maxRetriesPerPackage: 3, errorRecoveryTimeMs: 5000, randomSeed: 4711, redPackagesCount: 4, bluePackagesCount: 6, packageOrder: 'RANDOM', verboseLog: true },
    machines: [], ...patch,
  };
}

const ok = (text: string) => {
  const r = parseImport(text);
  if (r.error !== undefined) {
    fail(`unexpected rejection: ${r.error}`);
  }
  return r.request!;
};
const rejected = (text: string, part: string) => {
  const r = parseImport(text);
  expect(r.request).toBeUndefined();
  expect(r.error).toContain(part);
};
const base = { simulationName: 'x', simulationSpeed: 10, allMachines: true };

describe('run configuration file', () => {
  describe('export', () => {
    it('has exactly the 13 keys and no others', () => {
      expect(Object.keys(exportConfig(run()))).toEqual([...CONFIG_KEYS]);
      expect(CONFIG_KEYS.length).toBe(13);
    });

    it('writes percentages, seconds, the actual seed and the machine keys as started', () => {
      expect(exportConfig(run())).toEqual({
        simulationName: 'AC-5 run', simulationSpeed: 100, allMachines: false, machineKeys: ' highBay,sortingLine',
        errorChancePercent: 15, nonRecoverableErrorChancePercent: 7, maxRetriesPerPackage: 3, errorRecoveryTimeSec: 5,
        redPackagesCount: 4, bluePackagesCount: 6, packageOrder: 'RANDOM', randomSeed: 4711, verboseLog: true,
      });
    });

    it('rounds chances like 0.29 to whole percent without a float error', () => {
      const r = run();
      r.config.errorChance = 0.29;
      expect(exportConfig(r).errorChancePercent).toBe(29);
    });

    it('names the file after the run', () => {
      expect(exportFileName('AC-5 run')).toBe('AC-5 run.json');
      expect(exportFileName('a/b:c*d')).toBe('a_b_c_d.json');
      expect(exportFileName('  ')).toBe('simulation.json');
    });
  });

  describe('import', () => {
    it('takes the SIM-9 defaults for missing keys', () => {
      expect(ok(JSON.stringify(base))).toEqual({
        simulationName: 'x', simulationSpeed: 10, allMachines: true, machineKeys: '', errorChancePercent: 0,
        nonRecoverableErrorChancePercent: 0, maxRetriesPerPackage: 2, errorRecoveryTimeSec: 0, redPackagesCount: 1,
        bluePackagesCount: 1, packageOrder: 'COLOR_SORTED', randomSeed: 0, verboseLog: false,
      });
    });

    it('accepts any speed of 1 or more and ignores unknown keys', () => {
      expect(ok(JSON.stringify({ ...base, simulationSpeed: 3, extra: { a: 1 } })).simulationSpeed).toBe(3);
      expect(ok(JSON.stringify({ ...base, simulationSpeed: 1 })).simulationSpeed).toBe(1);
      expect(ok(JSON.stringify({ ...base, simulationSpeed: 2147483647 })).simulationSpeed).toBe(2147483647);
    });

    it('imports an exported file unchanged', () => {
      const exported = exportConfig(run());
      expect(ok(JSON.stringify(exported))).toEqual(exported);
      const full = exportConfig(run({ fullSimulation: true, machineKeys: '' }));
      expect(ok(JSON.stringify(full))).toEqual(full);
    });

    it('keeps machineKeys as written, also for a full run', () => {
      expect(ok(JSON.stringify({ ...base, allMachines: true, machineKeys: 'whatever' })).machineKeys).toBe('whatever');
      expect(ok(JSON.stringify({ ...base, allMachines: false, machineKeys: ' highBay , sortingLine' })).machineKeys).toBe(' highBay , sortingLine');
    });

    it('rejects text that is not JSON, and JSON that is not an object', () => {
      rejected('not json', 'not valid JSON');
      rejected('', 'not valid JSON');
      rejected('[1,2]', 'object');
      rejected('null', 'object');
      rejected('"x"', 'object');
      rejected('5', 'object');
    });

    it('rejects an empty or missing name', () => {
      rejected(JSON.stringify({ ...base, simulationName: '' }), 'name');
      rejected(JSON.stringify({ ...base, simulationName: '   ' }), 'name');
      rejected(JSON.stringify({ simulationSpeed: 10, allMachines: true }), 'name');
      rejected(JSON.stringify({ ...base, simulationName: 5 }), 'simulationName');
    });

    it('rejects a speed below 1, a missing speed and a fractional one', () => {
      rejected(JSON.stringify({ ...base, simulationSpeed: 0 }), 'speed');
      rejected(JSON.stringify({ ...base, simulationSpeed: -5 }), 'speed');
      rejected(JSON.stringify({ simulationName: 'x', allMachines: true }), 'speed');
      rejected(JSON.stringify({ ...base, simulationSpeed: 2.5 }), 'simulationSpeed');
      rejected(JSON.stringify({ ...base, simulationSpeed: '10' }), 'simulationSpeed');
    });

    it('rejects the failures of the form checks', () => {
      rejected(JSON.stringify({ ...base, redPackagesCount: 0, bluePackagesCount: 0 }), 'At least one workpiece');
      rejected(JSON.stringify({ ...base, errorChancePercent: 101 }), 'error chance');
      rejected(JSON.stringify({ ...base, allMachines: false, machineKeys: '' }), 'Select at least one machine');
      rejected(JSON.stringify({ simulationName: 'x', simulationSpeed: 10 }), 'Select at least one machine');
    });

    it('rejects other values outside Table 3.3', () => {
      rejected(JSON.stringify({ ...base, errorChancePercent: -1 }), 'error chance');
      rejected(JSON.stringify({ ...base, nonRecoverableErrorChancePercent: 101 }), 'non-recoverable');
      rejected(JSON.stringify({ ...base, errorChancePercent: 10.5 }), 'errorChancePercent');
      rejected(JSON.stringify({ ...base, maxRetriesPerPackage: -1 }), 'retries');
      rejected(JSON.stringify({ ...base, errorRecoveryTimeSec: -1 }), 'recovery');
      rejected(JSON.stringify({ ...base, redPackagesCount: -1 }), 'red');
      rejected(JSON.stringify({ ...base, bluePackagesCount: 1.5 }), 'bluePackagesCount');
      rejected(JSON.stringify({ ...base, randomSeed: -1 }), 'seed');
      rejected(JSON.stringify({ ...base, randomSeed: 2147483648 }), 'seed');
      rejected(JSON.stringify({ ...base, packageOrder: 'random' }), 'packageOrder');
      rejected(JSON.stringify({ ...base, packageOrder: 3 }), 'packageOrder');
      rejected(JSON.stringify({ ...base, allMachines: 'yes' }), 'allMachines');
      rejected(JSON.stringify({ ...base, verboseLog: 1 }), 'verboseLog');
      rejected(JSON.stringify({ ...base, machineKeys: 5 }), 'machineKeys');
    });

    it('rejects an unknown or repeated machine key in a partial run', () => {
      rejected(JSON.stringify({ ...base, allMachines: false, machineKeys: 'highBay,toaster' }), 'toaster');
      rejected(JSON.stringify({ ...base, allMachines: false, machineKeys: 'highBay, highBay' }), 'repeats');
      rejected(JSON.stringify({ ...base, allMachines: false, machineKeys: 'highBay,' }), 'unknown');
    });
  });
});
