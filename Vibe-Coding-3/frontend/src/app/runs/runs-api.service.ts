import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { Optimization, OptimizationRequest, RecentRun, RunDetails, RunPage } from './runs.model';

/** How many runs a page of the list holds (PLAN.md "Run list size"). */
export const PAGE_SIZE = 50;

/** The requests for stored runs and for suggestions based on them. */
@Injectable({ providedIn: 'root' })
export class RunsApi {
  private readonly http = inject(HttpClient);

  /** @param page counted from 0 */
  page(page: number): Observable<RunPage> {
    return this.http.get<RunPage>('/api/runs', { params: { page, size: PAGE_SIZE } });
  }

  /** The three runs created last, newest first, or all there are. */
  recent(): Observable<RecentRun[]> {
    return this.http.get<RecentRun[]>('/api/runs/recent');
  }

  run(id: string): Observable<RunDetails> {
    return this.http.get<RunDetails>(`/api/runs/${encodeURIComponent(id)}`);
  }

  /** Parameter suggestions for a run. It changes nothing; every request draws new candidates. */
  optimize(id: number, request: OptimizationRequest): Observable<Optimization> {
    return this.http.post<Optimization>(`/api/runs/${id}/optimize`, request);
  }
}
