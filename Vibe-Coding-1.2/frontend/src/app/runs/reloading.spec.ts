import { BehaviorSubject, Subject } from 'rxjs';

import { RunStatus } from '../simulation/run.model';
import { activeRun, idleRun } from '../simulation/run.testing';
import { Loaded, reloading, runChanges } from './reloading';
import { LoadFailure } from './runs-api.service';

describe('Reloading of stored runs', () => {
  it('counts as a change the start, every end and every other run, but not a run going on', () => {
    const run$ = new BehaviorSubject<RunStatus | null>(null);
    let changes = 0;
    runChanges(run$).subscribe(() => changes++);
    const after = (status: RunStatus) => {
      const before = changes;
      run$.next(status);
      return changes - before;
    };

    expect(changes).withContext('at once').toBe(1);
    expect(after(idleRun())).withContext('on connecting').toBe(1);
    expect(after(activeRun({ runId: 3 }))).withContext('a start').toBe(1);
    expect(after(activeRun({ runId: 3, elapsedSimulatedSeconds: 301 }))).withContext('progress').toBe(0);
    expect(after(activeRun({ runId: 3, percentage: 99 }))).withContext('progress').toBe(0);
    expect(after(idleRun())).withContext('the end').toBe(1);
    // The backend sends this only on connecting and when a run has ended: here one too short to be seen.
    expect(after(idleRun())).withContext('a run never seen active').toBe(1);
    expect(after(activeRun({ runId: 4 }))).toBe(1);
    expect(after(activeRun({ runId: 5 }))).withContext('another run at once').toBe(1);
  });

  /** A loader whose requests the test answers by hand. */
  function loading() {
    const key$ = new BehaviorSubject('a');
    const changes$ = new BehaviorSubject<unknown>(0);
    const retry$ = new Subject<void>();
    const requests: { key: string; answer: Subject<string>; cancelled: () => boolean }[] = [];
    const seen: Loaded<string>[] = [];
    reloading(key$, changes$, retry$, (key) => {
      const answer = new Subject<string>();
      requests.push({ key, answer, cancelled: () => !answer.observed });
      return answer;
    }).subscribe((loaded) => seen.push(loaded));
    const latest = () => seen[seen.length - 1];
    const request = () => requests[requests.length - 1];
    const answer = (data: string) => {
      request().answer.next(data);
      request().answer.complete();
    };
    const fail = (failure: Partial<LoadFailure> = {}) =>
      request().answer.error({ message: 'broken', notFound: false, ...failure });
    return { key$, changes$, retry$, requests, latest, request, answer, fail };
  }

  it('loads at once, on every change and on every retry', () => {
    const { changes$, retry$, requests, latest, answer } = loading();
    expect(latest()).toEqual({ data: null, failure: null });
    answer('first');
    expect(latest()).toEqual({ data: 'first', failure: null });

    changes$.next(1);
    expect(latest().data).withContext('what was there stays while loading').toBe('first');
    answer('second');
    retry$.next();
    answer('third');

    expect(requests.map((request) => request.key)).toEqual(['a', 'a', 'a']);
    expect(latest()).toEqual({ data: 'third', failure: null });
  });

  it('lets a newer request replace one under way, so that an old answer cannot come last', () => {
    const { changes$, requests, latest, answer } = loading();

    changes$.next(1);

    expect(requests[0].cancelled()).toBeTrue();
    requests[0].answer.next('old');
    answer('new');
    expect(latest().data).toBe('new');
  });

  it('shows nothing of another key as this one\'s', () => {
    const { key$, requests, latest, answer, fail } = loading();
    answer('of a');

    key$.next('b');

    expect(latest()).toEqual({ data: null, failure: null });
    fail();
    expect(latest()).toEqual({ data: null, failure: { message: 'broken', notFound: false } });
    expect(requests[requests.length - 1].key).toBe('b');
  });

  it('keeps what was loaded when loading fails, and goes on after a retry', () => {
    const { changes$, retry$, latest, answer, fail } = loading();
    answer('kept');
    changes$.next(1);

    fail();

    expect(latest()).toEqual({ data: 'kept', failure: { message: 'broken', notFound: false } });
    retry$.next();
    answer('again');
    expect(latest()).toEqual({ data: 'again', failure: null });
  });

  it('keeps nothing when there is nothing there any more', () => {
    const { changes$, latest, answer, fail } = loading();
    answer('gone soon');
    changes$.next(1);

    fail({ notFound: true });

    expect(latest().data).toBeNull();
  });
});
