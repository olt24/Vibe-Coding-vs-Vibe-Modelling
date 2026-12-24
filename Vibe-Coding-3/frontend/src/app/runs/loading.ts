/** Loading what a view of stored runs shows, and loading it again when it may have changed. */
import { Observable, catchError, distinctUntilChanged, filter, map, merge, of, pairwise, scan, skip, startWith, switchMap } from 'rxjs';

import { LiveConnection } from '../live/live-connection.service';
import { failureMessage } from '../simulation/simulation-api.service';

export interface Loaded<T> {
  /** What was loaded last; null until something has been. */
  data: T | null;
  /** Why the latest load failed; null if it did not. */
  failure: string | null;
}

/**
 * The reasons to load, the first one at once: a run starts or ends, wherever that was done, and the
 * connection to the backend returns, as anything may have happened while it was lost.
 *
 * A page just opened does not yet know any run state. The first one the backend sends is then a reason
 * too: a run may have ended between the first load and the connection.
 */
export function reasonsToLoad(connection: LiveConnection): Observable<unknown> {
  const runStartsOrEnds$ = connection.run$.pipe(
    map((run) => (run ? `${run.runId} ${run.running}` : '')),
    distinctUntilChanged(),
    // What is known now, which may be nothing yet, is no news.
    skip(1),
  );
  const connectionReturns$ = connection.status$.pipe(
    distinctUntilChanged(),
    pairwise(),
    filter(([before, now]) => before === 'lost' && now === 'open'),
  );
  return merge(runStartsOrEnds$, connectionReturns$).pipe(startWith(null));
}

/**
 * Loads for every reason. A newer load replaces one still under way, so answers never overtake each
 * other. What was loaded before stays while loading, and when loading fails.
 */
export function loading<T>(reasons$: Observable<unknown>, load: () => Observable<T>): Observable<Loaded<T>> {
  const nothing: Loaded<T> = { data: null, failure: null };
  return reasons$.pipe(
    switchMap(() =>
      load().pipe(
        map((data): Loaded<T> => ({ data, failure: null })),
        catchError((error) => of<Loaded<T>>({ data: null, failure: failureMessage(error) })),
      ),
    ),
    scan((before, now) => ({ data: now.data ?? before.data, failure: now.failure }), nothing),
    startWith(nothing),
  );
}
