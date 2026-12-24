import { SimulationSummary } from '../core/models';
import { filterRuns, modeLabel, sortRuns, statusLabel } from './simulation-list';

function run(id: number, name: string, state: string, startTime: string, full = true): SimulationSummary {
  return { simulationId: id, name, state, failureReason: null, fullSimulation: full, machineKeys: '', startTime, duration: 0, totalConsumption: 0, countMachines: 6 };
}

const RUNS = [
  run(1, 'beta', 'FINISHED', '2026-12-06T10:00:01.000'),
  run(2, 'Alpha', 'FAILED', '2026-12-06T10:00:03.000', false),
  run(3, 'gamma', 'RUNNING', '2026-12-06T10:00:02.000'),
  run(4, 'Delta', 'FINISHED', '2026-12-06T10:00:04.000'),
];

const ids = (runs: SimulationSummary[]) => runs.map((r) => r.simulationId);

describe('simulation-list', () => {
  it('labels status and mode', () => {
    expect(statusLabel(RUNS[0])).toBe('finished');
    expect(statusLabel(RUNS[2])).toBe('running');
    expect(modeLabel(RUNS[0])).toBe('full');
    expect(modeLabel(RUNS[1])).toBe('partial');
  });

  it('filters by status', () => {
    expect(ids(filterRuns(RUNS, 'all'))).toEqual([1, 2, 3, 4]);
    expect(ids(filterRuns(RUNS, 'failed'))).toEqual([2]);
    expect(ids(filterRuns(RUNS, 'finished'))).toEqual([1, 4]);
    expect(ids(filterRuns(RUNS, 'running'))).toEqual([3]);
  });

  it('sorts by start time, newest first when descending', () => {
    expect(ids(sortRuns(RUNS, 'startTime', 'desc'))).toEqual([4, 2, 3, 1]);
    expect(ids(sortRuns(RUNS, 'startTime', 'asc'))).toEqual([1, 3, 2, 4]);
  });

  it('sorts by name ignoring case', () => {
    expect(sortRuns(RUNS, 'name', 'asc').map((r) => r.name)).toEqual(['Alpha', 'beta', 'Delta', 'gamma']);
    expect(sortRuns(RUNS, 'name', 'desc').map((r) => r.name)).toEqual(['gamma', 'Delta', 'beta', 'Alpha']);
  });

  it('sorts by status: running, finished, failed', () => {
    expect(ids(sortRuns(RUNS, 'status', 'asc'))).toEqual([3, 1, 4, 2]);
    expect(ids(sortRuns(RUNS, 'status', 'desc'))).toEqual([2, 4, 1, 3]);
  });

  it('does not change its input', () => {
    const copy = [...RUNS];
    sortRuns(RUNS, 'name', 'asc');
    expect(RUNS).toEqual(copy);
  });
});
