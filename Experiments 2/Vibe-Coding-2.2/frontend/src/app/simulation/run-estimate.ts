import { RunForm } from './run-form';

/** Cycle time (ms) and number of transitions of each slot (Table 4.1), in line order. */
export const SLOT_CYCLES: Record<string, { cycleMs: number; transitions: number }> = {
  sortingLine: { cycleMs: 4_000, transitions: 4 },
  'vacuumGripper-1': { cycleMs: 7_000, transitions: 6 },
  conveyorBelt: { cycleMs: 4_000, transitions: 3 },
  'vacuumGripper-2': { cycleMs: 7_000, transitions: 6 },
  multiProcessing: { cycleMs: 12_000, transitions: 9 },
  highBay: { cycleMs: 10_000, transitions: 8 },
};

export const FULL_CYCLE_MS = 44_000;
export const FULL_TRANSITIONS = 36;
export const TOOL_SWAP_MS = 500;
/** An estimated real time above this is flagged (10 minutes). */
export const LONG_RUN_SECONDS = 600;

export interface RunEstimate {
  plantMs: number;
  realMs: number;
  /** The real time is above 10 minutes. */
  long: boolean;
}

function whole(value: number | null, min: number, max = Number.MAX_SAFE_INTEGER): value is number {
  return value !== null && Number.isInteger(value) && value >= min && value <= max;
}

/** Tool swaps of the sorting line: N / 2 + 1 for RANDOM, 2 for both colours in COLOR_SORTED, otherwise 1. */
export function swaps(workpieces: number, order: RunForm['order'], red: number, blue: number): number {
  if (order === 'RANDOM') {
    return Math.floor(workpieces / 2) + 1;
  }
  return red > 0 && blue > 0 ? 2 : 1;
}

/**
 * The estimate of SIM-2 (MOD-9) from the form, or null while there is nothing to estimate: no workpiece, no machine
 * in a partial run, or an invalid number. The error term is computed in integers so that it is exact. Colour
 * surcharges are not part of it. Real time is plant time divided by the speed.
 */
export function estimateRun(f: RunForm): RunEstimate | null {
  if (!whole(f.red, 0) || !whole(f.blue, 0) || !whole(f.errorChancePercent, 0, 100) || !whole(f.recoverySec, 0) || !whole(f.speed, 1)) {
    return null;
  }
  const workpieces = f.red + f.blue;
  if (workpieces < 1) {
    return null;
  }
  const keys = f.full ? Object.keys(SLOT_CYCLES) : Object.keys(SLOT_CYCLES).filter((k) => f.machines.includes(k));
  if (keys.length === 0) {
    return null;
  }

  let cycleMs: number;
  let transitions: number;
  if (f.full) {
    cycleMs = FULL_CYCLE_MS;
    transitions = FULL_TRANSITIONS;
  } else {
    cycleMs = Math.max(...keys.map((k) => SLOT_CYCLES[k].cycleMs));
    const longest = keys.filter((k) => SLOT_CYCLES[k].cycleMs === cycleMs);
    transitions = SLOT_CYCLES[longest.includes('sortingLine') ? 'sortingLine' : longest[0]].transitions;
  }

  let plantMs = workpieces * cycleMs;
  if (keys.includes('sortingLine')) {
    plantMs += TOOL_SWAP_MS * swaps(workpieces, f.order, f.red, f.blue);
  }
  plantMs += workpieces * transitions * f.errorChancePercent * f.recoverySec * 10; // percent / 100 x seconds x 1000 ms
  const realMs = plantMs / f.speed;
  return { plantMs, realMs, long: realMs > LONG_RUN_SECONDS * 1000 };
}

/** Seconds: whole when whole, otherwise one decimal; from 120 s on the minutes follow in brackets. */
export function formatEstimate(ms: number): string {
  const seconds = ms / 1000;
  const text = Number.isInteger(seconds) ? String(seconds) : seconds.toFixed(1);
  return seconds >= 120 ? `${text} s (${(seconds / 60).toFixed(1)} min)` : `${text} s`;
}
