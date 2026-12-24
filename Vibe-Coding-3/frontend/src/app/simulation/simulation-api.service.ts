import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { RunParameters } from '../live/live.model';

/** The requests that start and stop runs. What they change arrives over the live connection. */
@Injectable({ providedIn: 'root' })
export class SimulationApi {
  private readonly http = inject(HttpClient);

  /** Starts a run and gives its ID. */
  start(parameters: RunParameters): Observable<number> {
    return this.http
      .post<{ runId: number }>('/api/simulation/start', parameters)
      .pipe(map((answer) => answer.runId));
  }

  /** Stops the active run and gives its ID, once its results are stored. */
  stop(): Observable<number> {
    return this.http.post<{ runId: number }>('/api/simulation/stop', null).pipe(map((answer) => answer.runId));
  }
}

/** Why a request failed, for the user: the backend's own message where it gave one. */
export function failureMessage(error: unknown): string {
  if (error instanceof HttpErrorResponse) {
    if (typeof error.error?.message === 'string') {
      return error.error.message;
    }
    if (error.status === 0) {
      return 'The backend could not be reached.';
    }
    return `The request failed (HTTP ${error.status}).`;
  }
  return 'The request failed.';
}
