import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { combineLatest, map } from 'rxjs';

import { LiveConnection } from '../live/live-connection.service';
import { RunStatus, Tracking } from '../live/live.model';
import { TrackingTable, trackingTable } from './tracking-table';

/** What the view can say: nothing is known yet, no run is active, or the packages of the active one. */
type View =
  | { kind: 'unknown' }
  | { kind: 'no-run' }
  | { kind: 'waiting'; runId: number }
  | { kind: 'tracking'; runId: number; table: TrackingTable };

function view(run: RunStatus | null, tracking: Tracking | null): View {
  if (!run) {
    return { kind: 'unknown' };
  }
  if (!run.running) {
    return { kind: 'no-run' };
  }
  const runId = run.runId!;
  // Until the packages of this run arrive, those of an earlier one are not shown.
  return tracking?.runId === runId
    ? { kind: 'tracking', runId, table: trackingTable(tracking) }
    : { kind: 'waiting', runId };
}

/** The packages of the active run: the latest ones one by one, and statistics over all (SRS SIM-8). */
@Component({
  selector: 'app-tracking',
  standalone: true,
  imports: [AsyncPipe, MatCardModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>Package tracking</h1>

    @if ((connection.status$ | async) === 'lost') {
      <p class="lost" role="status">
        <i class="fa fa-exclamation-triangle" aria-hidden="true"></i>
        Connection to the backend lost. What is shown may be out of date. Reconnecting…
      </p>
    }

    @if (view$ | async; as view) {
      @switch (view.kind) {
        @case ('unknown') {
          <p class="notice">Connecting to the backend…</p>
        }
        @case ('no-run') {
          <p class="notice no-run">
            Tracking is available during a run. Start one in the <a routerLink="/simulation">simulation view</a>.
          </p>
        }
        @case ('waiting') {
          <p class="notice">Waiting for the packages of run {{ view.runId }}…</p>
        }
      }
      @if (view.kind === 'tracking') {
        <div [class.stale]="(connection.status$ | async) === 'lost'">
          <mat-card class="statistics">
            <mat-card-content>
              <h2>Run {{ view.runId }}: all {{ view.table.created }} packages created so far</h2>
              <dl>
                @for (colour of view.table.colours; track colour.name) {
                  <div>
                    <dt><span class="swatch" [attr.data-colour]="colour.name" aria-hidden="true"></span>
                      {{ colour.name }} packages</dt>
                    <dd [attr.data-field]="'colour-' + colour.name">{{ colour.count }}</dd>
                  </div>
                }
                <div>
                  <dt>Average lead time (simulated)</dt>
                  <dd data-field="lead-time">{{ view.table.leadTime }}</dd>
                </div>
                <div>
                  <dt>Real throughput</dt>
                  <dd data-field="throughput">{{ view.table.throughput }}</dd>
                </div>
              </dl>
            </mat-card-content>
          </mat-card>

          <mat-card class="packages">
            <mat-card-content>
              <div class="scroll">
                <table>
                  <caption>The latest {{ view.table.rows.length }} packages, newest first</caption>
                  <thead>
                    <tr>
                      <th scope="col">ID</th>
                      <th scope="col">Colour</th>
                      <th scope="col">Machine</th>
                      <th scope="col">Progress along the path</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (row of view.table.rows; track row.id) {
                      <tr [attr.data-package]="row.id">
                        <th scope="row">{{ row.id }}</th>
                        <td><span class="swatch" [attr.data-colour]="row.colour" aria-hidden="true"></span>
                          {{ row.colour }}</td>
                        <td class="machine">{{ row.machine }}</td>
                        <td>
                          <span class="progress">
                            <span class="bar" aria-hidden="true"><span [style.width.%]="row.percent"></span></span>
                            <span class="percent">{{ row.percent }} %</span>
                          </span>
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </mat-card-content>
          </mat-card>
        </div>
      }
    }
  `,
  styles: `
    h1 { margin: 0 0 12px; }
    h2 { margin: 0 0 8px; font-size: 16px; font-weight: 500; }
    .lost { padding: 8px 12px; border-radius: 4px; background: #fff3e0; color: #8d3c00; border: 1px solid #ef6c00; }
    .stale { opacity: 0.6; }
    mat-card { max-width: 760px; margin-bottom: 16px; }
    dl { margin: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px 24px; }
    dt { color: rgba(0, 0, 0, 0.6); font-size: 13px; }
    dd { margin: 2px 0 0; font-size: 20px; font-variant-numeric: tabular-nums; }
    /* In a narrow window the table scrolls, not the page. */
    .scroll { overflow-x: auto; }
    table { width: 100%; min-width: 480px; border-collapse: collapse; font-variant-numeric: tabular-nums; }
    caption { text-align: left; padding-bottom: 8px; font-weight: 500; }
    th, td { padding: 5px 12px 5px 0; text-align: left; border-bottom: 1px solid #e0e0e0; white-space: nowrap; }
    thead th { font-size: 12px; color: rgba(0, 0, 0, 0.6); }
    tbody th { font-weight: 400; }
    /* Inside the cell: a cell that is not a table cell would put its border out of line. */
    .progress { display: inline-flex; align-items: center; gap: 8px; vertical-align: middle; }
    .bar { display: inline-block; width: 120px; height: 8px; border-radius: 4px; background: #e0e0e0; }
    .bar span { display: block; height: 100%; border-radius: 4px; background: #3f51b5; }
    .percent { min-width: 44px; text-align: right; }
    .swatch { display: inline-block; width: 11px; height: 11px; margin-right: 4px; border-radius: 50%;
      border: 1px solid #212121; }
    .swatch[data-colour='RED'] { background: var(--package-red); }
    .swatch[data-colour='BLUE'] { background: var(--package-blue); }
    .swatch[data-colour='WHITE'] { background: var(--package-white); }
  `,
})
export class TrackingComponent {
  readonly connection = inject(LiveConnection);

  readonly view$ = combineLatest([this.connection.run$, this.connection.tracking$]).pipe(
    map(([run, tracking]) => view(run, tracking)),
  );
}
