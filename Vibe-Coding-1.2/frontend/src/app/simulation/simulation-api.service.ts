import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';

import { RunParameters } from './run.model';

/** A request that did not do what was asked, in words for the user. */
export interface RequestFailure {
  message: string;
  /** The backend refused because of whether a run is active (409). */
  conflict: boolean;
}

export function describeFailure(error: unknown): RequestFailure {
  const status = error instanceof HttpErrorResponse ? error.status : 0;
  if (status === 0) {
    return { message: 'The backend cannot be reached.', conflict: false };
  }
  const message = (error as HttpErrorResponse).error?.message;
  return {
    message: typeof message === 'string' && message !== '' ? message : `The request failed (status ${status}).`,
    conflict: status === 409
  };
}

/** Starts and stops runs. What becomes of them arrives over the live connection, not from here. */
@Injectable({ providedIn: 'root' })
export class SimulationApiService {
  private readonly http = inject(HttpClient);

  /** Fails with a {@link RequestFailure}. */
  start(parameters: RunParameters): Observable<unknown> {
    return this.http.post('/api/simulation/start', parameters).pipe(this.described());
  }

  /** Fails with a {@link RequestFailure}. */
  stop(): Observable<unknown> {
    return this.http.post('/api/simulation/stop', null).pipe(this.described());
  }

  private described<T>() {
    return catchError<T, Observable<never>>((error) => throwError(() => describeFailure(error)));
  }
}
