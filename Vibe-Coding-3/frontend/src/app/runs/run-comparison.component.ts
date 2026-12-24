import { AsyncPipe, formatDate } from '@angular/common';
import { ChangeDetectionStrategy, Component, LOCALE_ID, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { Subject, merge } from 'rxjs';

import { LiveConnection } from '../live/live-connection.service';
import { LoadFailureComponent } from './load-failure.component';
import { loading, reasonsToLoad } from './loading';
import { DATE_TIME, formatDuration, signedPercent, stateMark, twoDecimals, wholeNumber } from './run-format';
import { RunsApi } from './runs-api.service';
import { RecentRun } from './runs.model';

interface Measure {
  field: string;
  label: string;
  value: (run: RecentRun) => string;
}

/** The three most recent runs side by side, newest first (SRS ANA-2). */
@Component({
  selector: 'app-run-comparison',
  standalone: true,
  imports: [AsyncPipe, LoadFailureComponent, MatCardModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p class="back"><a routerLink="/runs"><i class="fa fa-arrow-left" aria-hidden="true"></i> All runs</a></p>
    <h1>The latest runs compared</h1>

    @if (view$ | async; as view) {
      @if (view.failure) {
        <app-load-failure [message]="view.failure" (retry)="retry$.next()" />
      }
      @if (view.data; as runs) {
        @if (runs.length === 0) {
          <p class="notice">There are no runs yet. Start one in the <a routerLink="/simulation">simulation view</a>.</p>
        } @else {
          <mat-card>
            <mat-card-content>
              <div class="scroll">
                <table class="runs-table comparison">
                  <thead>
                    <tr>
                      <td></td>
                      @for (run of runs; track run.id) {
                        <th scope="col" [attr.data-run]="run.id">
                          <a [routerLink]="['/runs', run.id]">{{ run.name }}</a>
                          @if (mark(run.status); as word) {
                            &ngsp;<span class="run-mark" [attr.data-status]="run.status">{{ word }}</span>
                          }
                        </th>
                      }
                    </tr>
                  </thead>
                  <tbody>
                    @for (measure of measures; track measure.field) {
                      <tr [attr.data-field]="measure.field">
                        <th scope="row">{{ measure.label }}</th>
                        @for (run of runs; track run.id) {
                          <td>{{ measure.value(run) }}</td>
                        }
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
              <p class="explanation">
                Packages per hour are the packages generated, divided by the simulated duration in hours. The
                difference is (generated − expected) ÷ expected.
              </p>
            </mat-card-content>
          </mat-card>
        }
      } @else if (!view.failure) {
        <p class="notice">Loading the runs…</p>
      }
    }
  `,
  styles: `
    h1 { margin: 0 0 12px; }
    .back { margin: 0 0 8px; }
    mat-card { max-width: 1000px; }
    .comparison td, .comparison thead th { text-align: right; }
    .explanation { margin: 12px 0 0; font-size: 12px; color: rgba(0, 0, 0, 0.6); }
  `,
})
export class RunComparisonComponent {
  private readonly api = inject(RunsApi);
  private readonly locale = inject(LOCALE_ID);

  readonly mark = stateMark;
  readonly retry$ = new Subject<void>();

  readonly measures: Measure[] = [
    { field: 'started', label: 'Started', value: (run) => formatDate(run.timeStarted, DATE_TIME, this.locale) },
    { field: 'duration', label: 'Real duration', value: (run) => formatDuration(run.durationMillis) },
    { field: 'per-hour', label: 'Packages per hour', value: (run) => twoDecimals(run.packagesPerHour) },
    { field: 'energy', label: 'Total energy (Wh)', value: (run) => twoDecimals(run.totalEnergyWh) },
    { field: 'expected', label: 'Expected packages', value: (run) => wholeNumber(run.expectedPackages) },
    { field: 'generated', label: 'Generated packages', value: (run) => wholeNumber(run.generatedPackages) },
    { field: 'difference', label: 'Difference', value: (run) => signedPercent(run.differencePercent) },
  ];

  readonly view$ = loading(merge(reasonsToLoad(inject(LiveConnection)), this.retry$), () => this.api.recent());
}
