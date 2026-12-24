import { AsyncPipe, DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subject, distinctUntilChanged, map, merge, switchMap } from 'rxjs';

import { LiveConnection } from '../live/live-connection.service';
import { LoadFailureComponent } from './load-failure.component';
import { loading, reasonsToLoad } from './loading';
import { DATE_TIME, formatDuration, stateMark } from './run-format';
import { RunsApi } from './runs-api.service';
import { RunPage, RunSummary } from './runs.model';

/** The number in the address, counted from 1; anything else means the first page. */
function pageNumber(text: string | null): number {
  return text && /^[1-9]\d{0,8}$/.test(text) ? Number(text) : 1;
}

/** All stored runs, newest first, in pages (SRS ANA-1). */
@Component({
  selector: 'app-run-list',
  standalone: true,
  imports: [AsyncPipe, DatePipe, LoadFailureComponent, MatButtonModule, MatCardModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header>
      <h1>Runs</h1>
      <a mat-stroked-button class="compare" routerLink="/runs/compare">
        <i class="fa fa-columns" aria-hidden="true"></i> Compare the latest runs
      </a>
    </header>

    @if (view$ | async; as view) {
      @if (view.failure) {
        <app-load-failure [message]="view.failure" (retry)="retry$.next()" />
      }
      @if (view.data; as data) {
        @if (data.total === 0) {
          <p class="notice">There are no runs yet. Start one in the <a routerLink="/simulation">simulation view</a>.</p>
        } @else if (data.runs.length === 0) {
          <p class="notice">There is no page {{ view.page }}. <a routerLink="/runs">Go to the newest runs.</a></p>
        } @else {
          <mat-card>
            <mat-card-content>
              <div class="scroll">
                <table class="runs-table">
                  <thead>
                    <tr>
                      <th scope="col">Name</th>
                      <th scope="col">Started</th>
                      <th scope="col">Real duration</th>
                      <th scope="col">Speed s</th>
                      <th scope="col">Interval g (min)</th>
                      <th scope="col">Machines with m ≠ 1.0</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (run of data.runs; track run.id) {
                      <!-- A click anywhere on the row opens the run; the link is the way in from the keyboard. -->
                      <tr class="selectable" [attr.data-run]="run.id" (click)="open($event, run)">
                        <th scope="row">
                          <a [routerLink]="['/runs', run.id]">{{ run.name }}</a>
                          @if (mark(run.status); as word) {
                            &ngsp;<span class="run-mark" [attr.data-status]="run.status">{{ word }}</span>
                          }
                        </th>
                        <td class="started">{{ run.timeStarted | date: dateTime }}</td>
                        <td class="duration">{{ duration(run.durationMillis) }}</td>
                        <td class="speed">{{ run.speedMultiplier }}</td>
                        <td class="interval">{{ run.packageGenerationInterval.toFixed(1) }}</td>
                        <td class="changed">{{ run.changedMachines }}</td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </mat-card-content>
          </mat-card>
        }
        @if (data.total > 0 && data.runs.length > 0) {
          <nav class="pager" aria-label="Pages of runs">
            @if (view.page > 1) {
              <a mat-stroked-button class="newer" routerLink="/runs"
                 [queryParams]="view.page > 2 ? { page: view.page - 1 } : {}">Newer</a>
            } @else {
              <button mat-stroked-button type="button" class="newer" disabled>Newer</button>
            }
            <span class="position">Page {{ view.page }} of {{ pages(data) }} · {{ data.total }} runs</span>
            @if (view.page < pages(data)) {
              <a mat-stroked-button class="older" routerLink="/runs" [queryParams]="{ page: view.page + 1 }">Older</a>
            } @else {
              <button mat-stroked-button type="button" class="older" disabled>Older</button>
            }
          </nav>
        }
      } @else if (!view.failure) {
        <p class="notice">Loading the runs…</p>
      }
    }
  `,
  styles: `
    header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px;
      max-width: 1000px; margin-bottom: 12px; }
    h1 { margin: 0; }
    mat-card { max-width: 1000px; }
    .pager { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; margin-top: 16px; }
  `,
})
export class RunListComponent {
  private readonly api = inject(RunsApi);
  private readonly connection = inject(LiveConnection);
  private readonly router = inject(Router);

  readonly dateTime = DATE_TIME;
  readonly duration = formatDuration;
  readonly mark = stateMark;
  readonly retry$ = new Subject<void>();

  /** The page is part of the address, so that going back from a run returns to it. */
  readonly view$ = inject(ActivatedRoute).queryParamMap.pipe(
    map((parameters) => pageNumber(parameters.get('page'))),
    distinctUntilChanged(),
    switchMap((page) =>
      loading(merge(reasonsToLoad(this.connection), this.retry$), () => this.api.page(page - 1)).pipe(
        map((loaded) => ({ page, ...loaded })),
      ),
    ),
  );

  pages(data: RunPage): number {
    return Math.max(1, Math.ceil(data.total / data.size));
  }

  open(event: Event, run: RunSummary): void {
    // The link opens the run by itself.
    if (!(event.target as Element).closest('a')) {
      this.router.navigate(['/runs', run.id]);
    }
  }
}
