import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Observable, Subscription, filter, skip } from 'rxjs';
import { LiveDataService } from '../core/live-data.service';
import { SimulationDetails, SimulationLogMessage, SimulationSlot } from '../core/models';
import { applyLog, mergeRun, processedOf, summaryText, totalOf } from './run-details';
import { modeLabel } from './simulation-list';

export interface RunDetailsData {
  simulationId: number;
}

/**
 * One run, live (SIM-5 to SIM-7): summary, slots with progress, state and collapsed action log,
 * Stop while it runs and Restart once it has ended. Open it with {@link openRunDetails}.
 */
@Component({
  selector: 'app-run-details-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  template: `
    @if (run) {
      <h2 mat-dialog-title data-testid="run-details-title">{{ run.name }}</h2>
      <mat-dialog-content>
        <p class="head">
          <span>Simulation <span data-testid="run-details-id">{{ run.simulationId }}</span></span>
          <strong data-testid="run-details-summary">{{ summary() }}</strong>
          <span data-testid="run-details-mode">{{ mode() }}</span>
        </p>
        @for (slot of run.simMachines; track slot.simMachineId) {
          <section class="slot" data-testid="run-slot" [attr.data-slot]="slot.slotKey">
            <div class="line">
              <span class="name" data-testid="slot-name">{{ slot.name }} ({{ slot.slotKey }})</span>
              <span data-testid="slot-progress">{{ processed(slot) }} / {{ total(slot) }}</span>
              <span class="state" data-testid="slot-state">{{ slot.currentState }}</span>
              <button mat-button type="button" data-testid="slot-log-toggle" (click)="toggle(slot)"
                      [attr.aria-expanded]="expanded.has(slot.simMachineId)">
                {{ expanded.has(slot.simMachineId) ? 'Hide log' : 'Show log' }} ({{ slot.actionLog?.length ?? 0 }})
              </button>
            </div>
            @if (expanded.has(slot.simMachineId)) {
              <pre class="log" data-testid="slot-log">{{ text(slot) }}</pre>
            }
          </section>
        }
      </mat-dialog-content>
    } @else {
      <h2 mat-dialog-title>Simulation {{ id }}</h2>
    }
    @if (error) {
      <p class="error" role="alert" data-testid="run-details-error">{{ error }}</p>
    }
    <mat-dialog-actions align="end">
      @if (run) {
        <a mat-button data-testid="run-details-export" [href]="exportUrl()" download>Export</a>
        @if (run.state === 'RUNNING') {
          <button mat-flat-button color="warn" data-testid="run-details-stop" [disabled]="busy" (click)="stop()">Stop</button>
        } @else {
          <button mat-flat-button color="primary" data-testid="run-details-restart" [disabled]="busy" (click)="restart()">Restart</button>
        }
      }
      <button mat-button mat-dialog-close data-testid="run-details-close">Close</button>
    </mat-dialog-actions>
  `,
  styles: [
    `
      .head { display: flex; flex-wrap: wrap; gap: 24px; }
      .slot { border-top: 1px solid #ddd; padding: 4px 0; }
      .line { display: flex; align-items: center; gap: 16px; }
      .name { flex: 1; font-weight: 500; }
      .state { min-width: 110px; }
      .log { max-height: 240px; overflow: auto; background: #f6f6f6; padding: 8px; font-size: 0.75rem; margin: 4px 0; }
      .error { color: #b3261e; padding: 0 24px; }
    `,
  ],
})
export class RunDetailsDialogComponent implements OnInit, OnDestroy {
  private readonly live = inject(LiveDataService);
  private readonly subscriptions = new Subscription();
  /** Joined log texts, so a window is joined once and not on every change detection. */
  private readonly texts = new WeakMap<string[], string>();
  /** Log windows pushed before the run itself was known. */
  private earlyLogs: SimulationLogMessage[] = [];

  id = inject<RunDetailsData>(MAT_DIALOG_DATA).simulationId;
  run: SimulationDetails | null = null;
  readonly expanded = new Set<number>();
  error: string | null = null;
  busy = false;

  ngOnInit(): void {
    this.subscriptions.add(
      this.live.runMessages$.pipe(filter((r) => r.simulationId === this.id)).subscribe((r) => this.show(r)),
    );
    this.subscriptions.add(
      this.live.logMessages$.pipe(filter((m) => m.simulationId === this.id)).subscribe((m) => {
        if (this.run) {
          this.run = applyLog(this.run, m);
        } else {
          this.earlyLogs.push(m);
        }
      }),
    );
    // after a lost connection the run is loaded again (the first value is the current one)
    this.subscriptions.add(this.live.connected$.pipe(skip(1), filter(Boolean)).subscribe(() => this.load()));
    this.load();
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  /** The browser names the file after the server's Content-Disposition (SIM-8). */
  exportUrl(): string {
    return `/api/simulations/${this.id}/export`;
  }

  summary(): string {
    return this.run ? summaryText(this.run) : '';
  }

  mode(): string {
    return this.run ? modeLabel(this.run) : '';
  }

  processed(slot: SimulationSlot): number {
    return processedOf(slot);
  }

  total(slot: SimulationSlot): number {
    return totalOf(slot);
  }

  text(slot: SimulationSlot): string {
    const lines = slot.actionLog ?? [];
    let text = this.texts.get(lines);
    if (text === undefined) {
      text = lines.join('\n');
      this.texts.set(lines, text);
    }
    return text;
  }

  toggle(slot: SimulationSlot): void {
    if (!this.expanded.delete(slot.simMachineId)) {
      this.expanded.add(slot.simMachineId);
    }
  }

  stop(): void {
    this.act(this.live.stopSimulation(this.id), (run) => this.show(run));
  }

  restart(): void {
    this.act(this.live.restartSimulation(this.id), (run) => {
      this.id = run.simulationId;
      this.run = null;
      this.earlyLogs = [];
      this.expanded.clear();
      this.show(run);
      this.load(); // messages sent before the answer arrived were not for the shown run
    });
  }

  private act(request: Observable<SimulationDetails>, done: (run: SimulationDetails) => void): void {
    this.busy = true;
    this.error = null;
    request.subscribe({
      next: (run) => {
        this.busy = false;
        done(run);
      },
      error: (e) => {
        this.busy = false;
        this.error = e?.error?.message ?? 'The request failed.';
        this.load(); // the run may have ended in the meantime
      },
    });
  }

  private load(): void {
    const id = this.id;
    this.live.getSimulation(id).subscribe({
      next: (run) => {
        if (id === this.id) {
          this.show(run);
        }
      },
      error: (e) => (this.error = e?.error?.message ?? 'The run could not be loaded.'),
    });
  }

  private show(incoming: SimulationDetails): void {
    let run = mergeRun(this.run, incoming);
    for (const message of this.earlyLogs) {
      run = applyLog(run, message);
    }
    this.earlyLogs = [];
    this.run = run;
  }
}

export function openRunDetails(dialog: MatDialog, simulationId: number) {
  return dialog.open(RunDetailsDialogComponent, {
    data: { simulationId } satisfies RunDetailsData,
    width: '760px',
    maxWidth: '95vw',
    autoFocus: 'dialog',
  });
}
