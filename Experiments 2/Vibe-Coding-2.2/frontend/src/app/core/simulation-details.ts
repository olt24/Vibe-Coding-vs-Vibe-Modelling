import { SimulationDetails, SimulationMachine, SimulationSummary } from './simulation.models';

export const STOPPED_BY_USER = 'Stopped by user';

/** "Running for d s", "Completed in d s", "Failed after d s: reason" or "Stopped by user after d s" (SIM-5). */
export function summaryText(run: Pick<SimulationSummary, 'state' | 'duration' | 'failureReason'>): string {
  const d = `${run.duration} s`;
  if (run.state === 'RUNNING') {
    return `Running for ${d}`;
  }
  if (run.state === 'FINISHED') {
    return `Completed in ${d}`;
  }
  return run.failureReason === STOPPED_BY_USER ? `${STOPPED_BY_USER} after ${d}` : `Failed after ${d}: ${run.failureReason}`;
}

export interface SlotRow {
  slotKey: string;
  title: string;
  processed: number;
  total: number;
  state: string;
  log: string[];
}

/** The slots in line order with their workpiece counts (total = red + blue). */
export function slotRows(run: SimulationDetails): SlotRow[] {
  const total = run.config.redPackagesCount + run.config.bluePackagesCount;
  return [...run.machines]
    .sort((a, b) => a.slotIndex - b.slotIndex)
    .map((m) => ({
      slotKey: m.slotKey,
      title: `${m.name} (${m.slotKey})`,
      processed: m.result?.processedPackagesCount ?? 0,
      total,
      state: m.currentState,
      log: m.actionLog ?? [],
    }));
}

/** A pushed `simulation` message replaces the run data but keeps the logs known for each slot. */
export function mergePush(current: SimulationDetails | null, pushed: SimulationDetails): SimulationDetails {
  const known = new Map<string, string[]>((current?.machines ?? []).map((m) => [m.slotKey, m.actionLog ?? []]));
  const machines: SimulationMachine[] = (pushed.machines ?? []).map((m) => ({
    ...m,
    actionLog: m.actionLog ?? known.get(m.slotKey) ?? [],
  }));
  return { ...pushed, machines };
}

/** A pushed `simulationLog` replaces the window of one slot. */
export function applyLog(current: SimulationDetails, slotKey: string, lines: string[]): SimulationDetails {
  return { ...current, machines: current.machines.map((m) => (m.slotKey === slotKey ? { ...m, actionLog: lines } : m)) };
}
