import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';

import { describeFailure } from '../simulation/simulation-api.service';
import { KeptValues, Suggestions } from './optimization.model';

/** Asks for parameter suggestions. */
@Injectable({ providedIn: 'root' })
export class OptimizationApiService {
  private readonly http = inject(HttpClient);

  /** One request gives the suggestions of all three goals. Fails with a `RequestFailure`. */
  suggest(runId: number, kept: KeptValues): Observable<Suggestions> {
    return this.http.post<Suggestions>(`/api/runs/${runId}/optimize`, kept)
      .pipe(catchError((error) => throwError(() => describeFailure(error))));
  }
}
