import { run } from '../core/testing';
import { DEFAULT_VIEW, ListView, shownRuns } from './run-list';

describe('run list', () => {
  const runs = [
    run({ simulationId: 1, name: 'beta', state: 'FAILED', startTime: '2026-01-01T10:00:00.000' }),
    run({ simulationId: 2, name: 'Alpha', state: 'FINISHED', startTime: '2026-01-01T10:00:02.000' }),
    run({ simulationId: 3, name: 'gamma', state: 'RUNNING', startTime: '2026-01-01T10:00:01.000' }),
    run({ simulationId: 4, name: 'alpha', state: 'FINISHED', startTime: '2026-01-01T10:00:03.000' })
  ];
  const ids = (changes: Partial<ListView> = {}) =>
    shownRuns(runs, { ...DEFAULT_VIEW, ...changes }).map(each => each.simulationId);

  it('shows the newest first by default', () => {
    expect(ids()).toEqual([4, 2, 3, 1]);
    expect(ids({ direction: 'ascending' })).toEqual([1, 3, 2, 4]);
  });

  it('sorts by status as running, finished, failed', () => {
    expect(ids({ sort: 'status', direction: 'ascending' })).toEqual([3, 2, 4, 1]);
    expect(ids({ sort: 'status', direction: 'descending' })).toEqual([1, 4, 2, 3]);
  });

  it('sorts by name regardless of case', () => {
    expect(ids({ sort: 'name', direction: 'ascending' })).toEqual([2, 4, 1, 3]);
    expect(ids({ sort: 'name', direction: 'descending' })).toEqual([3, 1, 4, 2]);
  });

  it('filters by status', () => {
    expect(ids({ filter: 'FINISHED' })).toEqual([4, 2]);
    expect(ids({ filter: 'FAILED' })).toEqual([1]);
    expect(ids({ filter: 'RUNNING' })).toEqual([3]);
  });

  it('leaves the given runs as they are', () => {
    ids({ sort: 'name' });

    expect(runs.map(each => each.simulationId)).toEqual([1, 2, 3, 4]);
  });
});
