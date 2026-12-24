import { PackageOrder, RunRequest, SlotKey } from '../core/models';

/** The speeds the form offers (SPEED_PRESETS). */
export const SPEED_PRESETS = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000];

/** The slots in line order. */
export const SLOTS: ReadonlyArray<{ key: SlotKey; label: string }> = [
  { key: 'sortingLine', label: 'Sorting line' },
  { key: 'vacuumGripper-1', label: 'Vacuum gripper 1' },
  { key: 'conveyorBelt', label: 'Conveyor belt' },
  { key: 'vacuumGripper-2', label: 'Vacuum gripper 2' },
  { key: 'multiProcessing', label: 'Multi-processing' },
  { key: 'highBay', label: 'High bay' }
];

const LARGEST_INTEGER = 2147483647;

/** What the user has entered. A number input may hold nothing, or any number. */
export interface RunForm {
  simulationName: string;
  simulationSpeed: number;
  allMachines: boolean;
  machines: Record<SlotKey, boolean>;
  errorChancePercent: number | null;
  nonRecoverableErrorChancePercent: number | null;
  maxRetriesPerPackage: number | null;
  errorRecoveryTimeSec: number | null;
  redPackagesCount: number | null;
  bluePackagesCount: number | null;
  packageOrder: PackageOrder;
  randomSeed: number | null;
  verboseLog: boolean;
}

/** The name suggested while the backend holds the given number of runs (I-11). */
export function suggestedName(runCount: number): string {
  return `Simulation ${runCount + 1}`;
}

/** The defaults of SRS Table 3.3. */
export function defaultForm(simulationName: string): RunForm {
  return {
    simulationName,
    simulationSpeed: 1,
    allMachines: false,
    machines: {
      sortingLine: false,
      'vacuumGripper-1': false,
      conveyorBelt: false,
      'vacuumGripper-2': false,
      multiProcessing: false,
      highBay: false
    },
    errorChancePercent: 0,
    nonRecoverableErrorChancePercent: 0,
    maxRetriesPerPackage: 2,
    errorRecoveryTimeSec: 10,
    redPackagesCount: 1,
    bluePackagesCount: 1,
    packageOrder: 'COLOR_SORTED',
    randomSeed: 0,
    verboseLog: false
  };
}

export type NumberField =
  | 'errorChancePercent'
  | 'nonRecoverableErrorChancePercent'
  | 'maxRetriesPerPackage'
  | 'errorRecoveryTimeSec'
  | 'redPackagesCount'
  | 'bluePackagesCount'
  | 'randomSeed';

const NUMBERS: ReadonlyArray<{ field: NumberField; label: string; maximum: number }> = [
  { field: 'errorChancePercent', label: 'Error chance', maximum: 100 },
  { field: 'nonRecoverableErrorChancePercent', label: 'Non-recoverable share', maximum: 100 },
  { field: 'maxRetriesPerPackage', label: 'Retries per workpiece', maximum: LARGEST_INTEGER },
  { field: 'errorRecoveryTimeSec', label: 'Recovery time', maximum: LARGEST_INTEGER },
  { field: 'redPackagesCount', label: 'Red workpieces', maximum: LARGEST_INTEGER },
  { field: 'bluePackagesCount', label: 'Blue workpieces', maximum: LARGEST_INTEGER },
  { field: 'randomSeed', label: 'Seed', maximum: LARGEST_INTEGER }
];

/** Whether a number field holds a whole number in the range the field allows. */
export function isValidNumber(form: RunForm, field: NumberField): boolean {
  const value = form[field];
  const { maximum } = NUMBERS.find(number => number.field === field)!;
  return value !== null && Number.isInteger(value) && value >= 0 && value <= maximum;
}

/** The selected slots in line order. */
export function selectedKeys(form: RunForm): SlotKey[] {
  return SLOTS.map(slot => slot.key).filter(key => form.machines[key]);
}

/** The first problem that forbids creating a run, as a message naming it, or null (SRS SIM-1, I-9). */
export function problemOf(form: RunForm): string | null {
  if (!form.simulationName.trim()) {
    return 'Enter a name; it must not be blank.';
  }
  if (!SPEED_PRESETS.includes(form.simulationSpeed)) {
    return 'Choose a speed from the list.';
  }
  for (const { field, label, maximum } of NUMBERS) {
    if (!isValidNumber(form, field)) {
      return `${label} must be a whole number from 0 to ${maximum}.`;
    }
  }
  const workpieces = form.redPackagesCount! + form.bluePackagesCount!;
  if (workpieces < 1) {
    return 'There is no workpiece: set the red or the blue workpieces above 0.';
  }
  if (workpieces > LARGEST_INTEGER) {
    return `Red and blue workpieces together must be at most ${LARGEST_INTEGER}.`;
  }
  if (!form.allMachines && selectedKeys(form).length === 0) {
    return 'Select at least one machine for a partial run, or choose a full run.';
  }
  return null;
}

/** The request for a form without a problem; the machine keys are in line order (I-10). */
export function requestOf(form: RunForm): RunRequest {
  return {
    simulationName: form.simulationName,
    simulationSpeed: form.simulationSpeed,
    allMachines: form.allMachines,
    machineKeys: form.allMachines ? '' : selectedKeys(form).join(','),
    errorChancePercent: form.errorChancePercent!,
    nonRecoverableErrorChancePercent: form.nonRecoverableErrorChancePercent!,
    maxRetriesPerPackage: form.maxRetriesPerPackage!,
    errorRecoveryTimeSec: form.errorRecoveryTimeSec!,
    redPackagesCount: form.redPackagesCount!,
    bluePackagesCount: form.bluePackagesCount!,
    packageOrder: form.packageOrder,
    randomSeed: form.randomSeed!,
    verboseLog: form.verboseLog
  };
}
