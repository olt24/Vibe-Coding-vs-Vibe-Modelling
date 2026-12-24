import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, OnDestroy, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { EMPTY, Observable, Subscription, catchError, filter, startWith, switchMap } from 'rxjs';

import { LiveDataService } from '../core/live-data.service';
import { SimMachine, Simulation, SlotKey } from '../core/models';
import { runSummary } from './run-summary';
import { SlotLogComponent } from './slot-log.component';

export interface RunDetailsData {
  simulationId: number;
}

/**
 * The details of one run with its slots and their action logs, where it can be stopped, restarted and its
 * configuration exported (SRS SIM-5 to SIM-8). Summary and slots come from the live data. The logs are loaded when the details
 * are opened and after every reconnect, and replaced by each pushed window.
 */
@Component({
  selector: 'app-run-details-dialog',
  standalone: true,
  imports: [MatButtonModule, MatDialogModule, SlotLogComponent],
  template: `
    <h2 mat-dialog-title>{{ run?.name ?? 'Run' }}</h2>
    <!-- Outside the scrolling content, so it stays in sight while logs are read. -->
    @if (run && !gone) {
      <p class="summary" data-field="summary">{{ summary(run) }}</p>
    }
    <mat-dialog-content>
      @if (gone) {
        <p data-field="gone">The backend no longer holds this run.</p>
      } @else if (run) {
        <dl>
          <dt>Run ID</dt>
          <dd data-field="id">{{ run.simulationId }}</dd>
          <dt>Mode</dt>
          <dd data-field="mode">{{ run.fullSimulation ? 'full' : 'partial' }}</dd>
        </dl>
        <ul>
          @for (slot of run.machines; track slot.slotKey) {
            <li [attr.data-slot]="slot.slotKey">
              <div class="slot">
                <span><strong data-field="name">{{ slot.name }}</strong> ({{ slot.slotKey }})</span>
                <span data-field="processed">{{ processed(slot) }} of {{ total(run) }} workpieces</span>
                <span class="state" data-field="state">{{ slot.currentState }}</span>
              </div>
              <app-slot-log [lines]="logs[slot.slotKey] ?? none" />
            </li>
          }
        </ul>
      }
      @if (problem) {
        <p class="problem" role="alert">{{ problem }}</p>
      }
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      @if (run && !gone) {
        <!-- A plain download: the backend names the file and writes it (SRS SIM-8). -->
        <a mat-button data-action="export" download [href]="'/api/simulations/' + run.simulationId + '/export'">
          Export configuration
        </a>
        @if (run.state === 'RUNNING') {
          <button mat-flat-button color="warn" type="button" data-action="stop" [disabled]="busy"
                  (click)="stop()">Stop</button>
        } @else {
          <button mat-flat-button color="primary" type="button" data-action="restart" [disabled]="busy"
                  (click)="restart()">Restart</button>
        }
      }
      <button mat-button mat-dialog-close>Close</button>
    </mat-dialog-actions>
  `,
  styles: [`
    .summary { font-size: 18px; margin: 0; padding: 0 24px 8px; }
    dl { display: grid; grid-template-columns: auto 1fr; gap: 4px 24px; margin: 0 0 12px; }
    dt { opacity: 0.7; }
    dd { margin: 0; }
    ul { list-style: none; margin: 0; padding: 0; }
    li { padding: 8px 0; border-top: 1px solid #ddd; }
    .slot { display: flex; flex-wrap: wrap; gap: 4px 24px; justify-content: space-between; align-items: center; }
    .state { font-size: 13px; padding: 2px 8px; border-radius: 10px; background: #eee; }
    .problem { color: #c62828; }
  `]
})
export class RunDetailsDialogComponent implements OnDestroy {
  private readonly http = inject(HttpClient);
  private readonly live = inject(LiveDataService);

  readonly summary = runSummary;
  readonly none: readonly string[] = [];

  run: Simulation | null = null;
  gone = false;
  busy = false;
  problem: string | null = null;
  logs: Partial<Record<SlotKey, string[]>> = {};

  private simulationId = 0;
  /** With the identifier it names the run: a restarted backend counts from 1 again. */
  private startTime: string | null = null;
  /** The slots that were pushed since the run was last asked for; the answer is older for them. */
  private pushed = new Set<SlotKey>();
  private following = new Subscription();
  private readonly actions = new Subscription();

  constructor() {
    this.show(inject<RunDetailsData>(MAT_DIALOG_DATA).simulationId);
  }

  ngOnDestroy(): void {
    this.following.unsubscribe();
    this.actions.unsubscribe();
  }

  processed(slot: SimMachine): number {
    return slot.result?.processedPackagesCount ?? 0;
  }

  total(run: Simulation): number {
    return run.config.redPackagesCount + run.config.bluePackagesCount;
  }

  stop(): void {
    this.act('stop', stopped => {
      // Also shows the end if the connection for pushes is down.
      this.live.replaceRun(stopped);
      this.takeLogs(stopped, new Set());
    });
  }

  restart(): void {
    this.act('restart', started => {
      this.live.addRun(started);
      this.show(started.simulationId);
    });
  }

  private act(action: 'stop' | 'restart', done: (run: Simulation) => void): void {
    this.busy = true;
    this.problem = null;
    this.actions.add(
      this.http.post<Simulation>(`/api/simulations/${this.simulationId}/${action}`, null).subscribe({
        next: run => {
          this.busy = false;
          done(run);
        },
        error: (error: HttpErrorResponse) => {
          this.busy = false;
          this.problem = error.error?.message ?? `The ${action} failed: the backend did not answer.`;
        }
      })
    );
  }

  private show(simulationId: number): void {
    this.following.unsubscribe();
    this.following = new Subscription();
    this.simulationId = simulationId;
    this.startTime = null;
    this.run = null;
    this.gone = false;
    this.problem = null;
    this.logs = {};

    this.following.add(
      this.live.runs$.pipe(filter((runs): runs is Simulation[] => runs !== null)).subscribe(runs => {
        const found = runs.find(run => run.simulationId === simulationId);
        this.startTime ??= found?.startTime ?? null;
        this.gone = !found || found.startTime !== this.startTime;
        if (!this.gone) {
          this.run = found!;
        }
      })
    );
    this.following.add(
      this.live.logs$.pipe(filter(window => window.simulationId === simulationId)).subscribe(window => {
        this.pushed.add(window.slotKey);
        this.logs = { ...this.logs, [window.slotKey]: window.actionLog };
      })
    );
    this.following.add(
      this.live.loaded$.pipe(startWith(undefined), switchMap(() => this.load(simulationId)))
        .subscribe(answer => this.takeLogs(answer, this.pushed))
    );
  }

  private load(simulationId: number): Observable<Simulation> {
    this.pushed = new Set();
    // A failed load is made good by the one after the next reconnect.
    return this.http.get<Simulation>(`/api/simulations/${simulationId}`).pipe(catchError(() => EMPTY));
  }

  /** Takes over the logs of an answered run, except for the slots to keep. */
  private takeLogs(answer: Simulation, keep: ReadonlySet<SlotKey>): void {
    if (answer.simulationId !== this.simulationId || (this.startTime && answer.startTime !== this.startTime)) {
      return;
    }
    const logs = { ...this.logs };
    for (const slot of answer.machines) {
      if (slot.actionLog && !keep.has(slot.slotKey)) {
        logs[slot.slotKey] = slot.actionLog;
      }
    }
    this.logs = logs;
  }
}
