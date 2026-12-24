import { SimulationSummary } from '../core/simulation.models';
import { filterRuns, sortRuns, statusOf } from './run-list';

function run(id: number, name: string, state: string): SimulationSummary {
  return {
    simulationId: id, name, state, failureReason: '', fullSimulation: true, machineKeys: '', startTime: '2026-12-06T10:00',
    duration: 1, totalConsumption: 144, avgConsumption: 24, countMachines: 6,
  };
}

describe('run list', () => {
  const runs = [run(1, 'b', 'FINISHED'), run(2, 'A', 'FAILED'), run(3, 'c', 'RUNNING'), run(4, 'a2', 'FINISHED')];
  const ids = (list: SimulationSummary[]) => list.map((r) => r.simulationId);

  it('maps the backend state to running, finished and failed', () => {
    expect(runs.map(statusOf)).toEqual(['finished', 'failed', 'running', 'finished']);
  });

  it('filters by status', () => {
    expect(ids(filterRuns(runs, 'all'))).toEqual([1, 2, 3, 4]);
    expect(ids(filterRuns(runs, 'finished'))).toEqual([1, 4]);
    expect(ids(filterRuns(runs, 'failed'))).toEqual([2]);
    expect(ids(filterRuns(runs, 'running'))).toEqual([3]);
  });

  it('sorts by start time, newest first by default', () => {
    expect(ids(sortRuns(runs, 'startTime', 'desc'))).toEqual([4, 3, 2, 1]);
    expect(ids(sortRuns(runs, 'startTime', 'asc'))).toEqual([1, 2, 3, 4]);
  });

  it('sorts by status: running, finished, failed', () => {
    expect(ids(sortRuns(runs, 'status', 'asc'))).toEqual([3, 1, 4, 2]);
    expect(ids(sortRuns(runs, 'status', 'desc'))).toEqual([2, 4, 1, 3]);
  });

  it('sorts by name ignoring case', () => {
    expect(runs.map((r) => r.name)).toEqual(['b', 'A', 'c', 'a2']);
    expect(sortRuns(runs, 'name', 'asc').map((r) => r.name)).toEqual(['A', 'a2', 'b', 'c']);
    expect(sortRuns(runs, 'name', 'desc').map((r) => r.name)).toEqual(['c', 'b', 'a2', 'A']);
  });

  it('does not change the input', () => {
    const copy = [...runs];
    sortRuns(runs, 'name', 'asc');
    filterRuns(runs, 'failed');
    expect(runs).toEqual(copy);
  });
});
