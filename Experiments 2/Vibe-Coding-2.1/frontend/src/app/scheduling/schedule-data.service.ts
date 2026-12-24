import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { EMPTY, Observable, catchError, merge, shareReplay, switchMap, timer } from 'rxjs';

import { LiveDataService } from '../core/live-data.service';
import { ListedSchedule } from '../core/models';

/** How often the schedules are loaded again just because time passes. */
export const REFRESH_MILLIS = 60_000;

/**
 * The schedules in creation order, kept current while someone listens: loaded at once, every minute, when the
 * backend announces a change and after every reconnect (SRS SCH-3, GEN-2).
 */
@Injectable({ providedIn: 'root' })
export class ScheduleData {
  private readonly http = inject(HttpClient);
  private readonly live = inject(LiveDataService);

  readonly schedules$: Observable<ListedSchedule[]> = merge(
    timer(0, REFRESH_MILLIS),
    this.live.loaded$,
    this.live.schedulesChanged$
  ).pipe(
    // A failed load is made good by the next one.
    switchMap(() => this.http.get<ListedSchedule[]>('/api/schedules').pipe(catchError(() => EMPTY))),
    shareReplay({ bufferSize: 1, refCount: true })
  );
}
