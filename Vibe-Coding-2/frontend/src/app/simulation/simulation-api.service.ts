import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { RunParameters } from '../live/run.model';

export const UNREACHABLE_MESSAGE = 'The backend could not be reached.';

/**
 * Starting and stopping the run. What happens then arrives over the live
 * connection, as it does for every open page.
 */
@Injectable({ providedIn: 'root' })
export class SimulationApiService {
  private readonly http = inject(HttpClient);

  start(parameters: RunParameters): Observable<{ runId: number }> {
    return this.http.post<{ runId: number }>('/api/simulation/start', parameters);
  }

  stop(): Observable<{ runId: number }> {
    return this.http.post<{ runId: number }>('/api/simulation/stop', null);
  }

  /** @return what to tell the user about a failed request */
  failureMessage(failure: unknown): string {
    if (failure instanceof HttpErrorResponse && failure.status !== 0) {
      const message = (failure.error as { message?: unknown } | null)?.message;
      return typeof message === 'string' && message ? message : `The request failed (HTTP ${failure.status}).`;
    }
    return UNREACHABLE_MESSAGE;
  }
}
