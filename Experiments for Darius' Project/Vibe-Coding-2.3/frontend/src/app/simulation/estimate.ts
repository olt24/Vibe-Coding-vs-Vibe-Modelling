import { FormValues, validate } from './simulation-config';

/** Cycle time in ms and number of transitions of each slot (Table 4.1). */
export const SLOT_FIGURES: Record<string, { cycleMs: number; transitions: number }> = {
  sortingLine: { cycleMs: 4000, transitions: 4 },
  'vacuumGripper-1': { cycleMs: 7000, transitions: 6 },
  conveyorBelt: { cycleMs: 4000, transitions: 3 },
  'vacuumGripper-2': { cycleMs: 7000, transitions: 6 },
  multiProcessing: { cycleMs: 12000, transitions: 9 },
  highBay: { cycleMs: 10000, transitions: 8 },
};

const TOOL_SWAP_MS = 500;
/** A real time above this is flagged. */
const LONG_RUN_MS = 10 * 60 * 1000;

export interface Estimate {
  plantMs: number;
  realMs: number;
  /** The real time is above 10 minutes. */
  long: boolean;
}

/** The slot that sets the pace of a partial run: the longest cycle, the sorting line winning a tie. */
function pacingSlot(keys: string[]) {
  // the sorting line is looked at first, and only a strictly longer cycle replaces it
  const ordered = Object.keys(SLOT_FIGURES).filter((key) => keys.includes(key));
  return ordered.map((key) => SLOT_FIGURES[key]).reduce((best, slot) => (slot.cycleMs > best.cycleMs ? slot : best));
}

/**
 * The estimate of MOD-9, or null while the form could not be started (apart from its name): no
 * workpiece, no machine in a partial run, or an invalid number.
 */
export function estimate(form: FormValues): Estimate | null {
  if (validate({ ...form, name: 'estimate' }) !== null) {
    return null;
  }
  const workpieces = form.redPackagesCount! + form.bluePackagesCount!;
  const all = Object.values(SLOT_FIGURES);
  const { cycleMs, transitions } = form.full
    ? {
        cycleMs: all.reduce((sum, s) => sum + s.cycleMs, 0),
        transitions: all.reduce((sum, s) => sum + s.transitions, 0),
      }
    : pacingSlot(form.machines);

  let swaps = 0;
  if (form.full || form.machines.includes('sortingLine')) {
    if (form.packageOrder === 'RANDOM') {
      swaps = Math.floor(workpieces / 2) + 1;
    } else {
      swaps = form.redPackagesCount! > 0 && form.bluePackagesCount! > 0 ? 2 : 1;
    }
  }
  const recoveryMs =
    (workpieces * transitions * form.errorChancePercent! * form.errorRecoveryTimeSec! * 1000) / 100;
  const plantMs = workpieces * cycleMs + TOOL_SWAP_MS * swaps + recoveryMs;
  const realMs = plantMs / form.speed;
  return { plantMs, realMs, long: realMs > LONG_RUN_MS };
}

/** Seconds with at most one decimal. */
export function secondsText(ms: number): string {
  return ms > 0 && ms < 100 ? 'under 0.1 s' : `${Math.round(ms / 100) / 10} s`;
}
