import { SimulationSummary } from '../core/models';

export type StatusFilter = 'all' | 'running' | 'finished' | 'failed';
export type SortKey = 'startTime' | 'status' | 'name';
export type SortDirection = 'asc' | 'desc';

/** Running first, then finished, then failed. */
const STATUS_ORDER: Record<string, number> = { running: 0, finished: 1, failed: 2 };

/** running, finished or failed. */
export function statusLabel(run: SimulationSummary): string {
  return run.state.toLowerCase();
}

export function modeLabel(run: SimulationSummary): string {
  return run.fullSimulation ? 'full' : 'partial';
}

export function filterRuns(runs: SimulationSummary[], filter: StatusFilter): SimulationSummary[] {
  return filter === 'all' ? [...runs] : runs.filter((r) => statusLabel(r) === filter);
}

/** Sorts a copy; ties are broken by id in the same direction. */
export function sortRuns(runs: SimulationSummary[], key: SortKey, direction: SortDirection): SimulationSummary[] {
  const sign = direction === 'asc' ? 1 : -1;
  const compare = (a: SimulationSummary, b: SimulationSummary): number => {
    let c = 0;
    if (key === 'startTime') {
      c = a.startTime < b.startTime ? -1 : a.startTime > b.startTime ? 1 : 0;
    } else if (key === 'status') {
      c = (STATUS_ORDER[statusLabel(a)] ?? 9) - (STATUS_ORDER[statusLabel(b)] ?? 9);
    } else {
      const x = a.name.toLowerCase();
      const y = b.name.toLowerCase();
      c = x < y ? -1 : x > y ? 1 : 0;
    }
    return sign * (c !== 0 ? c : a.simulationId - b.simulationId);
  };
  return [...runs].sort(compare);
}
