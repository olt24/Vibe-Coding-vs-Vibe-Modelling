/** How the views of stored runs load what they show, and load it again when the runs change. */

import {
  Observable, catchError, distinctUntilChanged, filter, map, merge, of, pairwise, scan, startWith, switchMap
} from 'rxjs';

import { ConnectionState, LiveConnectionService } from '../live/live-connection.service';
import { RunStatus } from '../simulation/run.model';
import { LoadFailure } from './runs-api.service';

/** What has been loaded. With neither data nor a failure, it is still loading. */
export interface Loaded<T> {
  data: T | null;
  failure: LoadFailure | null;
}

/**
 * Emits whenever what a view of stored runs shows may be outdated: when the runs change, and when a lost
 * connection returns. The latter needs saying: during a run the backend then names the same run again,
 * which by itself is no change, although a request may have failed meanwhile.
 */
export function storedRunChanges(live: Pick<LiveConnectionService, 'connection$' | 'run$'>): Observable<unknown> {
  return merge(runChanges(live.run$), reconnections(live.connection$));
}

function reconnections(connection$: Observable<ConnectionState>): Observable<unknown> {
  return connection$.pipe(
    distinctUntilChanged(),
    pairwise(),
    filter(([before, now]) => before === 'lost' && now === 'connected'));
}

/**
 * Emits whenever the stored runs may have changed: at once, for every `run` message without an active run,
 * which the backend sends only on connecting and when a run has ended (also one too short to be seen
 * active), and for the first one that names another active run. The progress of a run changes nothing in
 * the stored runs.
 */
export function runChanges(run$: Observable<RunStatus | null>): Observable<unknown> {
  return run$.pipe(distinctUntilChanged((before, now) =>
    before?.running === true && now?.running === true && before.runId === now.runId));
}

/**
 * Loads what belongs to the key, and again on every change and retry. A newer request replaces one under
 * way. Nothing loaded for another key is ever shown for this one; if loading fails again, what was loaded
 * for the same key stays, unless there is nothing there any more.
 */
export function reloading<K, T>(key$: Observable<K>, changes$: Observable<unknown>, retry$: Observable<unknown>,
  load: (key: K) => Observable<T>): Observable<Loaded<T>> {
  const nothing: Loaded<T> = { data: null, failure: null };
  return key$.pipe(
    distinctUntilChanged(),
    switchMap((key) => merge(changes$, retry$).pipe(
      switchMap(() => load(key).pipe(
        map((data): Loaded<T> => ({ data, failure: null })),
        catchError((failure: LoadFailure) => of<Loaded<T>>({ data: null, failure })))),
      scan((before, now) => now.failure && !now.failure.notFound
        ? { data: before.data, failure: now.failure } : now, nothing),
      startWith(nothing)
    ))
  );
}
