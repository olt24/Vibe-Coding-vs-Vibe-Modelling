import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { FixedValues, RecentRun, RunPage, StoredRun, Suggestions } from './run-history.model';

export const PAGE_SIZE = 50;

/** Reading the stored runs and what is suggested from them. Nothing stored changes. */
@Injectable({ providedIn: 'root' })
export class RunsApiService {
  private readonly http = inject(HttpClient);

  /** @param page from 0 */
  list(page: number): Observable<RunPage> {
    return this.http.get<RunPage>('/api/runs', { params: { page, size: PAGE_SIZE } });
  }

  recent(): Observable<readonly RecentRun[]> {
    return this.http.get<readonly RecentRun[]>('/api/runs/recent');
  }

  /** @param id as it stands in an address, which need not be a number */
  get(id: string): Observable<StoredRun> {
    return this.http.get<StoredRun>(`/api/runs/${encodeURIComponent(id)}`);
  }

  /** Asks for parameter suggestions for a stored run. */
  optimize(id: number, fixed: FixedValues): Observable<Suggestions> {
    return this.http.post<Suggestions>(`/api/runs/${id}/optimize`, fixed);
  }
}
