import { AsyncPipe, DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Observable, Subject, catchError, distinctUntilChanged, map, merge, of, switchMap, throwError } from 'rxjs';

import { LiveConnection } from '../live/live-connection.service';
import { MACHINES } from '../live/live.model';
import { LoadFailureComponent } from './load-failure.component';
import { loading, reasonsToLoad } from './loading';
import { RunOptimizationComponent } from './run-optimization.component';
import { RunResultsComponent } from './run-results.component';
import { DATE_TIME, formatDuration, stateMark } from './run-format';
import { RunsApi } from './runs-api.service';
import { RunDetails } from './runs.model';

/** The backend knows no such run. */
const NOT_FOUND = 'not-found';

/**
 * One stored run: its name, its parameters, suggestions for other parameters and, once it has ended,
 * its results (SRS ANA-3).
 */
@Component({
  selector: 'app-run-view',
  standalone: true,
  imports: [
    AsyncPipe,
    DatePipe,
    LoadFailureComponent,
    MatCardModule,
    RouterLink,
    RunOptimizationComponent,
    RunResultsComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p class="back"><a routerLink="/runs"><i class="fa fa-arrow-left" aria-hidden="true"></i> All runs</a></p>

    @if (view$ | async; as view) {
      @if (view.failure) {
        <app-load-failure [message]="view.failure" (retry)="retry$.next()" />
      }
      @if (view.data === notFound) {
        <h1>Run not found</h1>
        <p class="notice">There is no run with this address.</p>
      } @else if (view.data) {
        @if (asRun(view.data); as run) {
          <h1>
            {{ run.name }}
            @if (mark(run.status); as word) {
              <span class="run-mark" [attr.data-status]="run.status">{{ word }}</span>
            }
          </h1>
          <p class="times">
            Started {{ run.timeStarted | date: dateTime }}
            @if (run.timeEnded) {
              · ended {{ run.timeEnded | date: dateTime }} · real duration {{ duration(run.durationMillis) }}
            }
          </p>
          @if (run.status === 'INTERRUPTED') {
            <p class="interrupted">The backend ended without ending this run, so it has no end and no results.</p>
          } @else if (run.status === 'RUNNING') {
            <p class="pending" role="status">
              <i class="fa fa-hourglass-half" aria-hidden="true"></i>
              This run is active. Its results appear here when it ends.
            </p>
          }

          <mat-card class="parameters">
            <mat-card-content>
              <h2>Parameters</h2>
              <dl>
                <div>
                  <dt>Simulated duration T</dt>
                  <dd data-field="duration">
                    {{ run.parameters.simulationDays }} d {{ run.parameters.simulationHours }} h
                    {{ run.parameters.simulationMinutes }} min ({{ totalMinutes(run) }} min)
                  </dd>
                </div>
                <div>
                  <dt>Speed multiplier s</dt>
                  <dd data-field="speed">{{ run.parameters.speedMultiplier }}</dd>
                </div>
                <div>
                  <dt>Package interval g</dt>
                  <dd data-field="interval">{{ run.parameters.packageGenerationInterval.toFixed(1) }} min</dd>
                </div>
              </dl>
              <h3>Machine speed multipliers m</h3>
              <dl class="multipliers">
                @for (machine of machines; track machine) {
                  <div [attr.data-machine]="machine">
                    <dt>{{ machine }}</dt>
                    <dd>{{ run.parameters.machinePowerMultipliers[machine].toFixed(1) }}</dd>
                  </div>
                }
              </dl>
            </mat-card-content>
          </mat-card>
          <!-- Before the results, so that it is not below six charts. Every stored run has parameters. -->
          <app-run-optimization [run]="run" />
          @if (run.results) {
            <app-run-results [results]="run.results" [durationMinutes]="totalMinutes(run)" />
          }
        }
      } @else if (!view.failure) {
        <p class="notice">Loading the run…</p>
      }
    }
  `,
  styles: `
    .back { margin: 0 0 8px; }
    h1 { margin: 0 0 4px; }
    .times { margin: 0 0 12px; color: rgba(0, 0, 0, 0.6); }
    mat-card.parameters { max-width: 560px; }
    h2 { margin: 0 0 8px; font-size: 16px; font-weight: 500; }
    h3 { margin: 16px 0 4px; font-size: 14px; font-weight: 500; }
    dl { margin: 0; font-variant-numeric: tabular-nums; }
    dl div { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 16px; line-height: 1.8;
      border-bottom: 1px solid #e0e0e0; }
    dt { color: rgba(0, 0, 0, 0.6); }
    dd { margin: 0; text-align: right; }
  `,
})
export class RunViewComponent {
  private readonly api = inject(RunsApi);
  private readonly connection = inject(LiveConnection);

  readonly machines = MACHINES;
  readonly notFound = NOT_FOUND;
  readonly dateTime = DATE_TIME;
  readonly duration = formatDuration;
  readonly mark = stateMark;
  readonly retry$ = new Subject<void>();

  readonly view$ = inject(ActivatedRoute).paramMap.pipe(
    map((parameters) => parameters.get('id') ?? ''),
    distinctUntilChanged(),
    switchMap((id) => loading(merge(reasonsToLoad(this.connection), this.retry$), () => this.load(id))),
  );

  asRun(data: RunDetails | typeof NOT_FOUND): RunDetails | null {
    return data === NOT_FOUND ? null : data;
  }

  totalMinutes({ parameters }: RunDetails): number {
    return parameters.simulationDays * 24 * 60 + parameters.simulationHours * 60 + parameters.simulationMinutes;
  }

  /** An unknown run is an answer, not a failure to load. */
  private load(id: string): Observable<RunDetails | typeof NOT_FOUND> {
    return this.api.run(id).pipe(
      catchError((error: unknown) =>
        error instanceof HttpErrorResponse && error.status === 404 ? of(NOT_FOUND as typeof NOT_FOUND) : throwError(() => error),
      ),
    );
  }
}
