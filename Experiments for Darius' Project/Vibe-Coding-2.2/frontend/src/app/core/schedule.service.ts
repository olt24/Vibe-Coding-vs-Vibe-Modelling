import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, Subject, filter, map, merge, skip, tap } from 'rxjs';
import { LiveDataService } from './live-data.service';
import { Occurrence, ScheduleBody, ScheduleUpdateBody, ScheduleView, SuggestionsView, TimelineView } from './schedule.models';

/** Schedules over REST, and a signal for views to refetch: the `schedules` push and every (re)connect (GEN-2). */
@Injectable({ providedIn: 'root' })
export class ScheduleService {
  private readonly http = inject(HttpClient);
  private readonly live = inject(LiveDataService);

  private readonly local = new Subject<void>();

  /** Emits whenever the schedules may have changed: by this client, by a `schedules` push or after a (re)connect. */
  readonly changes$: Observable<void> = merge(
    this.local,
    this.live.push$.pipe(filter((m) => m.type === 'schedules')),
    this.live.connected$.pipe(skip(1), filter((connected) => connected)),
  ).pipe(map(() => undefined));

  connect(): void {
    this.live.connect();
  }

  create(body: ScheduleBody): Observable<ScheduleView> {
    return this.http.post<ScheduleView>('/api/schedules', body).pipe(tap(() => this.local.next()));
  }

  /** All schedules in creation order, each with its next occurrence. */
  list(): Observable<ScheduleView[]> {
    return this.http.get<ScheduleView[]>('/api/schedules');
  }

  update(id: number, body: ScheduleUpdateBody): Observable<ScheduleView> {
    return this.http.put<ScheduleView>(`/api/schedules/${id}`, body).pipe(tap(() => this.local.next()));
  }

  remove(id: number): Observable<void> {
    return this.http.delete<void>(`/api/schedules/${id}`).pipe(tap(() => this.local.next()));
  }

  /** The simulated hourly timeline of the current month for a machine (schedule key), read-only (SCH-9). */
  timeline(machine: string): Observable<TimelineView> {
    return this.http.get<TimelineView>('/api/schedules/timeline', { params: { machine } });
  }

  /** The suggested slots for a duration around a peak window; an invalid duration counts as 60 minutes (SCH-6). */
  suggestions(duration: string, unit: string, windowStart: string, windowEnd: string): Observable<SuggestionsView> {
    return this.http.get<SuggestionsView>('/api/schedules/suggestions', { params: { duration, unit, windowStart, windowEnd } });
  }

  /** The occurrences from the start of `from` to the end of `to` (both `yyyy-MM-dd`). */
  occurrences(from: string, to: string): Observable<Occurrence[]> {
    return this.http.get<Occurrence[]>('/api/schedules/occurrences', { params: { from, to } });
  }
}
