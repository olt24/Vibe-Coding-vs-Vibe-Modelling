import { RunRequestBody, SimulationDetails } from '../core/simulation.models';
import { MACHINE_OPTIONS, RunForm, validateForm } from './run-form';

/** The keys of a configuration file, in this order (Table 3.3). */
export const CONFIG_KEYS = [
  'simulationName', 'simulationSpeed', 'allMachines', 'machineKeys', 'errorChancePercent',
  'nonRecoverableErrorChancePercent', 'maxRetriesPerPackage', 'errorRecoveryTimeSec', 'redPackagesCount',
  'bluePackagesCount', 'packageOrder', 'randomSeed', 'verboseLog',
] as const;

/** The configuration file of a run (SIM-8): exactly the 13 keys, chances in whole percent, recovery in seconds. */
export function exportConfig(run: SimulationDetails): RunRequestBody {
  const c = run.config;
  return {
    simulationName: run.name,
    simulationSpeed: c.speedModifier,
    allMachines: run.fullSimulation,
    machineKeys: run.machineKeys,
    errorChancePercent: Math.round(c.errorChance * 100),
    nonRecoverableErrorChancePercent: Math.round(c.nonRecoverableErrorChance * 100),
    maxRetriesPerPackage: c.maxRetriesPerPackage,
    errorRecoveryTimeSec: Math.round(c.errorRecoveryTimeMs / 1000),
    redPackagesCount: c.redPackagesCount,
    bluePackagesCount: c.bluePackagesCount,
    packageOrder: c.packageOrder as 'COLOR_SORTED' | 'RANDOM',
    randomSeed: c.randomSeed,
    verboseLog: c.verboseLog,
  };
}

/** `<run name>.json`; characters a file name cannot hold become an underscore. */
export function exportFileName(name: string): string {
  const safe = name.replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_').trim();
  return `${safe === '' ? 'simulation' : safe}.json`;
}

export type ImportResult = { request: RunRequestBody; error?: undefined } | { request?: undefined; error: string };

const fail = (error: string): ImportResult => ({ error });

/**
 * Reads a configuration file (SIM-9, I-9). Missing keys take the SIM-9 defaults, unknown keys are ignored, any whole
 * speed of 1 or more is accepted; everything else outside Table 3.3 is refused with a reason.
 */
export function parseImport(text: string): ImportResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return fail('The file is not valid JSON.');
  }
  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return fail('The file must contain a JSON object.');
  }
  const o = parsed as Record<string, unknown>;

  const whole = (key: string, dflt: number): number | string => {
    const v = o[key];
    if (v === undefined) {
      return dflt;
    }
    return typeof v === 'number' && Number.isInteger(v) ? v : `${key} must be a whole number.`;
  };
  const bool = (key: string): boolean | string => {
    const v = o[key];
    return v === undefined ? false : typeof v === 'boolean' ? v : `${key} must be true or false.`;
  };
  const text_ = (key: string): string | null => {
    const v = o[key];
    return v === undefined ? '' : typeof v === 'string' ? v : null;
  };

  const name = text_('simulationName');
  if (name === null) {
    return fail('simulationName must be text.');
  }
  const machineKeys = text_('machineKeys');
  if (machineKeys === null) {
    return fail('machineKeys must be text.');
  }
  const order = o['packageOrder'] === undefined ? 'COLOR_SORTED' : o['packageOrder'];
  if (order !== 'COLOR_SORTED' && order !== 'RANDOM') {
    return fail('packageOrder must be COLOR_SORTED or RANDOM.');
  }
  const numbers = {
    speed: whole('simulationSpeed', 0),
    errorChancePercent: whole('errorChancePercent', 0),
    nonRecoverableErrorChancePercent: whole('nonRecoverableErrorChancePercent', 0),
    maxRetries: whole('maxRetriesPerPackage', 2),
    recoverySec: whole('errorRecoveryTimeSec', 0),
    red: whole('redPackagesCount', 1),
    blue: whole('bluePackagesCount', 1),
    seed: whole('randomSeed', 0),
  };
  const full = bool('allMachines');
  const verbose = bool('verboseLog');
  for (const v of [...Object.values(numbers), full, verbose]) {
    if (typeof v === 'string') {
      return fail(v);
    }
  }

  const keys = machineKeys.trim() === '' ? [] : machineKeys.split(',').map((k) => k.trim());
  if (!full) {
    const known = MACHINE_OPTIONS.map((m) => m.key);
    const unknown = keys.find((k) => !known.includes(k));
    if (unknown !== undefined) {
      return fail(`machineKeys holds an unknown machine key: "${unknown}".`);
    }
    if (new Set(keys).size !== keys.length) {
      return fail('machineKeys repeats a machine key.');
    }
  }

  const n = numbers as Record<string, number>;
  const form: RunForm = {
    name, speed: n['speed'], full: full as boolean, machines: keys, errorChancePercent: n['errorChancePercent'],
    nonRecoverableErrorChancePercent: n['nonRecoverableErrorChancePercent'], maxRetries: n['maxRetries'],
    recoverySec: n['recoverySec'], red: n['red'], blue: n['blue'], order, seed: n['seed'], verbose: verbose as boolean,
  };
  const problem = validateForm(form, true);
  if (problem) {
    return fail(problem);
  }
  return {
    request: {
      simulationName: name,
      simulationSpeed: n['speed'],
      allMachines: full as boolean,
      machineKeys,
      errorChancePercent: n['errorChancePercent'],
      nonRecoverableErrorChancePercent: n['nonRecoverableErrorChancePercent'],
      maxRetriesPerPackage: n['maxRetries'],
      errorRecoveryTimeSec: n['recoverySec'],
      redPackagesCount: n['red'],
      bluePackagesCount: n['blue'],
      packageOrder: order,
      randomSeed: n['seed'],
      verboseLog: verbose as boolean,
    },
  };
}
