import { SimulationSummary } from '../core/simulation.models';

export type RunStatus = 'running' | 'finished' | 'failed';
export type StatusFilter = 'all' | RunStatus;
export type SortKey = 'startTime' | 'status' | 'name';
export type SortDirection = 'asc' | 'desc';

const STATUS_ORDER: Record<RunStatus, number> = { running: 0, finished: 1, failed: 2 };

/** running, finished or failed, from the backend state. */
export function statusOf(run: SimulationSummary): RunStatus {
  return run.state === 'RUNNING' ? 'running' : run.state === 'FINISHED' ? 'finished' : 'failed';
}

export function filterRuns(runs: readonly SimulationSummary[], filter: StatusFilter): SimulationSummary[] {
  return filter === 'all' ? [...runs] : runs.filter((r) => statusOf(r) === filter);
}

/**
 * Sorts a copy. Start time is the order of the ids, which the backend hands out when a run starts; equal statuses and
 * names fall back to it, so the order is stable.
 */
export function sortRuns(runs: readonly SimulationSummary[], key: SortKey, direction: SortDirection): SimulationSummary[] {
  const sign = direction === 'asc' ? 1 : -1;
  const byId = (a: SimulationSummary, b: SimulationSummary) => a.simulationId - b.simulationId;
  const primary = (a: SimulationSummary, b: SimulationSummary): number => {
    switch (key) {
      case 'status':
        return STATUS_ORDER[statusOf(a)] - STATUS_ORDER[statusOf(b)];
      case 'name':
        return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
      default:
        return 0;
    }
  };
  return [...runs].sort((a, b) => sign * (primary(a, b) || byId(a, b)));
}
