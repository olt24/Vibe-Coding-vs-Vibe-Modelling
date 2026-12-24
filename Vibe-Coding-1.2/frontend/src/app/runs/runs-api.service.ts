import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';

import { describeFailure } from '../simulation/simulation-api.service';
import { RecentRun, RunDetails, RunPage } from './runs.model';

/** How many runs a page of the run list holds (PLAN.md "Run list size"). */
export const PAGE_SIZE = 50;

/** Why stored runs could not be loaded, in words for the user. */
export interface LoadFailure {
  message: string;
  /** There is nothing by that address (404). */
  notFound: boolean;
}

/** Reads the stored runs. Every request fails with a {@link LoadFailure}. */
@Injectable({ providedIn: 'root' })
export class RunsApiService {
  private readonly http = inject(HttpClient);

  /** @param page counted from 0 */
  page(page: number): Observable<RunPage> {
    return this.get<RunPage>(`/api/runs?page=${page}&size=${PAGE_SIZE}`);
  }

  /** The three most recent runs at most, newest first. */
  recent(): Observable<readonly RecentRun[]> {
    return this.get<readonly RecentRun[]>('/api/runs/recent');
  }

  /** @param id as it stands in the address of a view, which need not be a number */
  run(id: string): Observable<RunDetails> {
    return this.get<RunDetails>(`/api/runs/${encodeURIComponent(id)}`);
  }

  private get<T>(url: string): Observable<T> {
    return this.http.get<T>(url).pipe(catchError((error) => throwError((): LoadFailure => ({
      message: describeFailure(error).message,
      notFound: error instanceof HttpErrorResponse && error.status === 404
    }))));
  }
}
