import { SimulationDetails, SimulationLogMessage, SimulationSlot, SimulationSummary } from '../core/models';

export const STOPPED_REASON = 'Stopped by user';

/** The status summary of a run (SIM-5); d is the run duration in whole seconds. */
export function summaryText(run: SimulationSummary): string {
  const d = `${run.duration} s`;
  if (run.state === 'RUNNING') {
    return `Running for ${d}`;
  }
  if (run.state === 'FINISHED') {
    return `Completed in ${d}`;
  }
  return run.failureReason === STOPPED_REASON ? `Stopped by user after ${d}` : `Failed after ${d}: ${run.failureReason}`;
}

export function processedOf(slot: SimulationSlot): number {
  return slot.result?.processedPackagesCount ?? 0;
}

export function totalOf(slot: SimulationSlot): number {
  return slot.result?.totalPackagesCount ?? slot.simConfig.redPackagesCount + slot.simConfig.bluePackagesCount;
}

/** How many lines a slot has written so far, including the summarised ones. */
export function lineTotal(window: string[]): number {
  const skipped = /^(\d+) lines skipped$/.exec(window[0] ?? '');
  return skipped ? Number(skipped[1]) + window.length - 1 : window.length;
}

/** The newer of two windows: a window never loses lines to an older one. */
function newerWindow(current: string[], incoming: string[] | undefined): string[] {
  return incoming && lineTotal(incoming) >= lineTotal(current) ? incoming : current;
}

/**
 * Combines what is shown with a newer answer or push. Data can arrive out of order, so an ended
 * run never returns to RUNNING and a log never loses lines; pushed runs carry no logs.
 */
export function mergeRun(current: SimulationDetails | null, incoming: SimulationDetails): SimulationDetails {
  if (!current || current.simulationId !== incoming.simulationId) {
    return incoming;
  }
  const stale = current.state !== 'RUNNING' && incoming.state === 'RUNNING';
  const base = stale ? current : incoming;
  const other = stale ? incoming : current;
  return {
    ...base,
    simMachines: base.simMachines.map((slot) => {
      const known = other.simMachines.find((s) => s.simMachineId === slot.simMachineId);
      const [older, newer] = stale ? [slot.actionLog, known?.actionLog] : [known?.actionLog, slot.actionLog];
      return { ...slot, actionLog: newerWindow(older ?? [], newer) };
    }),
  };
}

/** Replaces the log window of one slot with a pushed one. */
export function applyLog(current: SimulationDetails, message: SimulationLogMessage): SimulationDetails {
  if (current.simulationId !== message.simulationId) {
    return current;
  }
  return {
    ...current,
    simMachines: current.simMachines.map((slot) =>
      slot.simMachineId === message.simMachineId
        ? { ...slot, actionLog: newerWindow(slot.actionLog ?? [], message.lines) }
        : slot,
    ),
  };
}
