import { HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {
  catchError,
  distinctUntilChanged,
  filter,
  map,
  merge,
  Observable,
  of,
  pairwise,
  scan,
  switchMap,
} from 'rxjs';

import { LiveConnectionService } from '../live/live-connection.service';
import { activeRun } from '../live/run.model';

/** What a view has loaded: the latest it got, and whether the latest load failed. */
export interface Loaded<T> {
  /** Absent until a load has succeeded, and after the run has turned out not to exist. */
  readonly data?: T;
  readonly failed: boolean;
  /** The backend answered that there is no such thing. */
  readonly notFound: boolean;
}

/** Tells when the stored runs may have changed. */
@Injectable({ providedIn: 'root' })
export class RunChanges {
  private readonly connection = inject(LiveConnectionService);

  /**
   * Emits at once, when a run becomes active or stops being so, when the end of a
   * run has been stored, and each time the connection is established, as runs may
   * have come and gone without it. That includes the first time: a run can end
   * between a view's first load and the connection.
   */
  readonly changes$: Observable<unknown> = merge(
    this.connection.run$.pipe(
      map((run) => activeRun(run)?.runId ?? null),
      distinctUntilChanged(),
    ),
    // A run too short to be seen as active is still told of when it has ended.
    this.connection.runEnded$,
    this.connection.state$.pipe(
      pairwise(),
      filter(([before, now]) => now === 'connected' && before !== 'connected'),
    ),
  );

  /**
   * Loads at once, after every change and whenever `again$` emits. A newer load
   * replaces one still under way. A failed one keeps what was there.
   */
  load<T>(request: () => Observable<T>, again$: Observable<unknown>): Observable<Loaded<T>> {
    return merge(this.changes$, again$).pipe(
      switchMap(() =>
        request().pipe(
          map((data): Loaded<T> => ({ data, failed: false, notFound: false })),
          catchError((failure: unknown) => {
            const notFound = failure instanceof HttpErrorResponse && failure.status === 404;
            return of<Loaded<T>>({ failed: !notFound, notFound });
          }),
        ),
      ),
      scan((before: Loaded<T>, now) => (now.failed ? { ...now, data: before.data } : now)),
    );
  }
}
