import { RunRequestBody } from '../core/simulation.models';

/** The speeds the user may choose (Table 3.3). */
export const SPEED_PRESETS: readonly number[] = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000];

/** The six slots in line order, with the keys the backend knows. */
export const MACHINE_OPTIONS: readonly { key: string; label: string }[] = [
  { key: 'sortingLine', label: 'Sorting line' },
  { key: 'vacuumGripper-1', label: 'Vacuum gripper #1' },
  { key: 'conveyorBelt', label: 'Conveyor belt' },
  { key: 'vacuumGripper-2', label: 'Vacuum gripper #2' },
  { key: 'multiProcessing', label: 'Multi-processing with oven' },
  { key: 'highBay', label: 'High bay' },
];

export const MAX_INT = 2147483647;

export type PackageOrder = 'COLOR_SORTED' | 'RANDOM';

/** The new-run form; a number is null when the input is empty or not a number. */
export interface RunForm {
  name: string;
  speed: number | null;
  full: boolean;
  /** Selected slot keys, in any order. */
  machines: string[];
  errorChancePercent: number | null;
  nonRecoverableErrorChancePercent: number | null;
  maxRetries: number | null;
  recoverySec: number | null;
  red: number | null;
  blue: number | null;
  order: PackageOrder;
  seed: number | null;
  verbose: boolean;
}

/** The defaults of Table 3.3; the name counts the runs known so far (I-11). */
export function defaultForm(runCount: number): RunForm {
  return {
    name: `Simulation ${runCount + 1}`,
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
  };
}

function isInt(value: number | null, min: number, max: number): value is number {
  return value !== null && Number.isInteger(value) && value >= min && value <= max;
}

/**
 * The first problem with the form as a message naming it (SIM-1, Table 3.3), or null when it is valid. The form offers
 * only the speed presets; an imported file may use any whole speed of 1 or more (I-9), which {@code anySpeed} allows.
 */
export function validateForm(f: RunForm, anySpeed = false): string | null {
  if (f.name.trim() === '') {
    return 'The name must not be blank.';
  }
  if (anySpeed) {
    if (!isInt(f.speed, 1, MAX_INT)) {
      return 'The speed must be a whole number of 1 or more.';
    }
  } else if (f.speed === null || !SPEED_PRESETS.includes(f.speed)) {
    return `The speed must be one of ${SPEED_PRESETS.join(', ')}.`;
  }
  if (!isInt(f.errorChancePercent, 0, 100)) {
    return 'The error chance must be a whole number between 0 and 100 %.';
  }
  if (!isInt(f.nonRecoverableErrorChancePercent, 0, 100)) {
    return 'The non-recoverable error chance must be a whole number between 0 and 100 %.';
  }
  if (!isInt(f.maxRetries, 0, MAX_INT)) {
    return 'The maximum retries must be a whole number of 0 or more.';
  }
  if (!isInt(f.recoverySec, 0, MAX_INT)) {
    return 'The error recovery time must be a whole number of seconds, 0 or more.';
  }
  if (!isInt(f.red, 0, MAX_INT)) {
    return 'The number of red workpieces must be a whole number of 0 or more.';
  }
  if (!isInt(f.blue, 0, MAX_INT)) {
    return 'The number of blue workpieces must be a whole number of 0 or more.';
  }
  if (f.red + f.blue < 1) {
    return 'At least one workpiece is needed: red plus blue must be more than 0.';
  }
  if (!isInt(f.seed, 0, MAX_INT)) {
    return `The random seed must be a whole number from 0 to ${MAX_INT}.`;
  }
  if (!f.full && f.machines.length === 0) {
    return 'Select at least one machine or choose a full run.';
  }
  return null;
}

/** The request of a valid form; machine keys go in line order, empty for a full run (I-10). */
export function toRequest(f: RunForm): RunRequestBody {
  return {
    simulationName: f.name,
    simulationSpeed: f.speed as number,
    allMachines: f.full,
    machineKeys: f.full ? '' : MACHINE_OPTIONS.filter((o) => f.machines.includes(o.key)).map((o) => o.key).join(','),
    errorChancePercent: f.errorChancePercent as number,
    nonRecoverableErrorChancePercent: f.nonRecoverableErrorChancePercent as number,
    maxRetriesPerPackage: f.maxRetries as number,
    errorRecoveryTimeSec: f.recoverySec as number,
    redPackagesCount: f.red as number,
    bluePackagesCount: f.blue as number,
    packageOrder: f.order,
    randomSeed: f.seed as number,
    verboseLog: f.verbose,
  };
}
