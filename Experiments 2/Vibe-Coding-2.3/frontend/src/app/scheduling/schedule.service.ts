import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, Subject, tap } from 'rxjs';
import { CalendarData, Schedule, ScheduleRequest, ScheduleUpdate, Suggestions, TimelineData } from '../core/models';

/** Where the CSV export is downloaded from (SCH-7). */
export const SCHEDULE_EXPORT_URL = '/api/schedules/export';

/** The schedules REST API. */
@Injectable({ providedIn: 'root' })
export class ScheduleService {
  private readonly http = inject(HttpClient);

  /** A change made here succeeded; views load again even without a push connection. */
  readonly changed$ = new Subject<void>();

  list(): Observable<Schedule[]> {
    return this.http.get<Schedule[]>('/api/schedules');
  }

  create(request: ScheduleRequest): Observable<unknown> {
    return this.http.post('/api/schedules', request).pipe(tap(() => this.changed$.next()));
  }

  update(id: number, update: ScheduleUpdate): Observable<unknown> {
    return this.http.put(`/api/schedules/${id}`, update).pipe(tap(() => this.changed$.next()));
  }

  delete(id: number): Observable<unknown> {
    return this.http.delete(`/api/schedules/${id}`).pipe(tap(() => this.changed$.next()));
  }

  /** Suggested slots; an invalid duration counts as an hour (SCH-6). */
  suggestions(duration: number | null, unit: string, windowStart: string, windowEnd: string): Observable<Suggestions> {
    const params = { duration: duration === null ? '' : String(duration), unit, windowStart, windowEnd };
    return this.http.get<Suggestions>('/api/schedules/suggestions', { params });
  }

  /** The generated timeline of a machine's current month. */
  timeline(machine: string): Observable<TimelineData> {
    return this.http.get<TimelineData>('/api/schedules/timeline', { params: { machine } });
  }

  /** The occurrences from `from` to `to` (yyyy-MM-dd, both included). */
  occurrences(from: string, to: string): Observable<CalendarData> {
    return this.http.get<CalendarData>('/api/schedules/occurrences', { params: { from, to } });
  }
}
