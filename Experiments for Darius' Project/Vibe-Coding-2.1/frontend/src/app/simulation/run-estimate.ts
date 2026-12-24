import { SlotKey } from '../core/models';
import { RunForm, SLOTS, SPEED_PRESETS, isValidNumber, selectedKeys } from './run-form';

/** The cycle of a full run: the sum of the six cycles of SRS Table 4.1. */
export const FULL_CYCLE_MS = 44_000;
const FULL_TRANSITIONS = 36;
const TOOL_SWAP_MS = 500;
/** The estimated real time above which a run is flagged (SRS SIM-2). */
export const LONG_RUN_MS = 10 * 60 * 1000;

const CYCLES: Record<SlotKey, { cycleMs: number; transitions: number }> = {
  sortingLine: { cycleMs: 4_000, transitions: 4 },
  'vacuumGripper-1': { cycleMs: 7_000, transitions: 6 },
  conveyorBelt: { cycleMs: 4_000, transitions: 3 },
  'vacuumGripper-2': { cycleMs: 7_000, transitions: 6 },
  multiProcessing: { cycleMs: 12_000, transitions: 9 },
  highBay: { cycleMs: 10_000, transitions: 8 }
};

export interface RunEstimate {
  plantMs: number;
  realMs: number;
  /** Whether the real time is above ten minutes. */
  tooLong: boolean;
}

/**
 * The estimated plant time and real time of the run in the form (SRS SIM-2, MOD-9), or null while the form
 * holds no run to estimate: no workpiece, no machine in a partial run, or a number that is not valid.
 * Colour surcharges are not part of the estimate.
 */
export function estimateRun(form: RunForm): RunEstimate | null {
  const used = ['redPackagesCount', 'bluePackagesCount', 'errorChancePercent', 'errorRecoveryTimeSec'] as const;
  if (!used.every(field => isValidNumber(form, field)) || !SPEED_PRESETS.includes(form.simulationSpeed)) {
    return null;
  }
  const red = form.redPackagesCount!;
  const blue = form.bluePackagesCount!;
  const workpieces = red + blue;
  const keys = form.allMachines ? SLOTS.map(slot => slot.key) : selectedKeys(form);
  if (workpieces < 1 || keys.length === 0) {
    return null;
  }

  // A tie goes to the earlier slot, which is the sorting line before the conveyor belt.
  const chosen = keys.reduce((best, key) => (CYCLES[key].cycleMs > CYCLES[best].cycleMs ? key : best));
  const cycleMs = form.allMachines ? FULL_CYCLE_MS : CYCLES[chosen].cycleMs;
  const transitions = form.allMachines ? FULL_TRANSITIONS : CYCLES[chosen].transitions;

  let swaps = 0;
  if (keys.includes('sortingLine')) {
    swaps = form.packageOrder === 'RANDOM' ? Math.floor(workpieces / 2) + 1 : red > 0 && blue > 0 ? 2 : 1;
  }
  // Recovery seconds times a chance in percent: the 1,000 ms and the 1/100 leave a whole factor of 10.
  const errorMs = workpieces * transitions * form.errorChancePercent! * form.errorRecoveryTimeSec! * 10;
  const plantMs = workpieces * cycleMs + swaps * TOOL_SWAP_MS + errorMs;
  return { plantMs, realMs: plantMs / form.simulationSpeed, tooLong: plantMs > LONG_RUN_MS * form.simulationSpeed };
}

/** A time as seconds with at most one decimal, and from a minute on also as hours, minutes and seconds. */
export function formatTime(ms: number): string {
  const seconds = Math.round(ms / 100) / 10;
  if (seconds < 60) {
    return `${seconds} s`;
  }
  const whole = Math.round(seconds);
  const parts = [[Math.floor(whole / 3600), 'h'], [Math.floor((whole % 3600) / 60), 'min'], [whole % 60, 's']] as const;
  return `${seconds} s (${parts.filter(([amount]) => amount > 0).map(([amount, unit]) => `${amount} ${unit}`).join(' ')})`;
}
