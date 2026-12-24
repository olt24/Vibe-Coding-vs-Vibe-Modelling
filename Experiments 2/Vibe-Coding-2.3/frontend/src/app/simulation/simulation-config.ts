import { SimulationRequest } from '../core/models';

/** The speeds the form offers (SPEED_PRESETS, Table 3.3). */
export const SPEED_PRESETS = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000];

/** The six slots in line order: the key of a run configuration and the name shown. */
export const SLOTS: { key: string; label: string }[] = [
  { key: 'sortingLine', label: 'SortingLine' },
  { key: 'vacuumGripper-1', label: 'VacuumGripper #1' },
  { key: 'conveyorBelt', label: 'ConveyorBelt' },
  { key: 'vacuumGripper-2', label: 'VacuumGripper #2' },
  { key: 'multiProcessing', label: 'MultiProcessingwithOven' },
  { key: 'highBay', label: 'HighBay' },
];

/** The largest integer the backend accepts (32 bits). */
export const MAX_INT = 2147483647;

/** What the form holds; a number field the user emptied is null. */
export interface FormValues {
  name: string;
  speed: number;
  full: boolean;
  /** Selected slot keys, in any order. */
  machines: string[];
  errorChancePercent: number | null;
  nonRecoverableErrorChancePercent: number | null;
  maxRetriesPerPackage: number | null;
  errorRecoveryTimeSec: number | null;
  redPackagesCount: number | null;
  bluePackagesCount: number | null;
  packageOrder: string;
  randomSeed: number | null;
  verboseLog: boolean;
}

/** The defaults of Table 3.3; the name counts the runs that exist (I-11). */
export function defaultForm(runCount: number): FormValues {
  return {
    name: 'Simulation ' + (runCount + 1),
    speed: 1,
    full: false,
    machines: [],
    errorChancePercent: 0,
    nonRecoverableErrorChancePercent: 0,
    maxRetriesPerPackage: 2,
    errorRecoveryTimeSec: 10,
    redPackagesCount: 1,
    bluePackagesCount: 1,
    packageOrder: 'COLOR_SORTED',
    randomSeed: 0,
    verboseLog: false,
  };
}

function isWhole(value: number | null, max: number): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= max;
}

/**
 * Checks the form (SIM-1, I-9). Returns the first problem as a message naming it, or null when
 * the configuration may be started. Order: name, workpieces, error chance, machines, the rest.
 */
export function validate(form: FormValues): string | null {
  if (typeof form.name !== 'string' || form.name.trim() === '') {
    return 'The name must not be blank.';
  }
  if (!SPEED_PRESETS.includes(form.speed)) {
    return 'The speed must be one of ' + SPEED_PRESETS.join(', ') + '.';
  }
  const counts: [string, number | null][] = [
    ['Red workpieces', form.redPackagesCount],
    ['Blue workpieces', form.bluePackagesCount],
  ];
  for (const [label, value] of counts) {
    if (!isWhole(value, MAX_INT)) {
      return label + ' must be a whole number from 0 to ' + MAX_INT + '.';
    }
  }
  if (form.redPackagesCount === 0 && form.bluePackagesCount === 0) {
    return 'At least one workpiece is needed: red and blue workpieces are both 0.';
  }
  if (typeof form.errorChancePercent === 'number' && form.errorChancePercent > 100) {
    return 'The error chance must not be above 100 %.';
  }
  if (!isWhole(form.errorChancePercent, 100)) {
    return 'The error chance must be a whole number from 0 to 100 %.';
  }
  if (!form.full && form.machines.length === 0) {
    return 'A partial run needs at least one machine: select a machine or choose the full run.';
  }
  if (!isWhole(form.nonRecoverableErrorChancePercent, 100)) {
    return 'The non-recoverable share must be a whole number from 0 to 100 %.';
  }
  if (!isWhole(form.maxRetriesPerPackage, MAX_INT)) {
    return 'The retries per workpiece must be a whole number from 0 to ' + MAX_INT + '.';
  }
  if (!isWhole(form.errorRecoveryTimeSec, MAX_INT)) {
    return 'The recovery time must be a whole number of seconds from 0 to ' + MAX_INT + '.';
  }
  if (!isWhole(form.randomSeed, MAX_INT)) {
    return 'The seed must be a whole number from 0 to ' + MAX_INT + '.';
  }
  if (form.packageOrder !== 'COLOR_SORTED' && form.packageOrder !== 'RANDOM') {
    return 'The order must be COLOR_SORTED or RANDOM.';
  }
  return null;
}

/** The start request of a valid form: selected keys in line order, empty for a full run (I-10). */
export function toRequest(form: FormValues): SimulationRequest {
  const keys = form.full ? '' : SLOTS.filter((s) => form.machines.includes(s.key)).map((s) => s.key).join(',');
  return {
    simulationName: form.name,
    simulationSpeed: form.speed,
    allMachines: form.full,
    machineKeys: keys,
    errorChancePercent: form.errorChancePercent as number,
    nonRecoverableErrorChancePercent: form.nonRecoverableErrorChancePercent as number,
    maxRetriesPerPackage: form.maxRetriesPerPackage as number,
    errorRecoveryTimeSec: form.errorRecoveryTimeSec as number,
    redPackagesCount: form.redPackagesCount as number,
    bluePackagesCount: form.bluePackagesCount as number,
    packageOrder: form.packageOrder,
    randomSeed: form.randomSeed as number,
    verboseLog: form.verboseLog,
  };
}
