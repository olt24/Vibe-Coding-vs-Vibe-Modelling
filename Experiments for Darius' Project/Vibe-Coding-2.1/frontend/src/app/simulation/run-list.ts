import { RunState, Simulation } from '../core/models';

export type StatusFilter = 'ALL' | RunState;

export type SortField = 'start' | 'status' | 'name';

export type SortDirection = 'ascending' | 'descending';

export interface ListView {
  filter: StatusFilter;
  sort: SortField;
  direction: SortDirection;
}

/** All runs, the newest first (SRS SIM-4). */
export const DEFAULT_VIEW: ListView = { filter: 'ALL', sort: 'start', direction: 'descending' };

/** The states in the order a sort by status gives. */
export const STATES: RunState[] = ['RUNNING', 'FINISHED', 'FAILED'];

export const STATUS_LABELS: Record<RunState, string> = { RUNNING: 'running', FINISHED: 'finished', FAILED: 'failed' };

const COMPARE: Record<SortField, (a: Simulation, b: Simulation) => number> = {
  // The backend writes all start times in one form, so their text sorts like the times.
  start: (a, b) => a.startTime.localeCompare(b.startTime),
  status: (a, b) => STATES.indexOf(a.state) - STATES.indexOf(b.state),
  name: (a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase())
};

/** The runs the view shows, in its order; equal ones are ordered by identifier in the same direction. */
export function shownRuns(runs: Simulation[], view: ListView): Simulation[] {
  const sign = view.direction === 'ascending' ? 1 : -1;
  return runs
    .filter(run => view.filter === 'ALL' || run.state === view.filter)
    .sort((a, b) => sign * (COMPARE[view.sort](a, b) || a.simulationId - b.simulationId));
}
