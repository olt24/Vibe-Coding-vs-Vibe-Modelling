import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { SimulationDataService } from '../core/simulation-data.service';
import { slotRows, summaryText } from '../core/simulation-details';
import { SimulationDetails } from '../core/simulation.models';
import { FILE_SAVER } from '../shared/file-saver';
import { exportConfig, exportFileName } from './run-config';

export interface RunDetailsData {
  simulationId: number;
}

/**
 * The details of one run (SIM-5, SIM-6, SIM-7, PER-5): summary, mode, slots with their logs, Stop and Restart. It
 * follows the live data. A log is rendered only while it is open and holds at most 400 lines, so a fast verbose run
 * cannot freeze the page.
 */
@Component({
  selector: 'app-run-details-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title data-testid="run-details-title">{{ run()?.name ?? 'Run ' + data.simulationId }}</h2>
    <mat-dialog-content data-testid="run-details">
      @if (run(); as r) {
        <p class="summary" data-testid="run-summary">{{ summary() }}</p>
        <p class="meta">
          Run <span data-testid="run-details-id">{{ r.simulationId }}</span> ·
          <span data-testid="run-details-mode">{{ r.fullSimulation ? 'full' : 'partial' }}</span>
        </p>
        @for (s of slots(); track s.slotKey) {
          <section class="slot" data-testid="slot" [attr.data-slot]="s.slotKey">
            <div class="head">
              <strong data-testid="slot-title">{{ s.title }}</strong>
              <span data-testid="slot-progress">{{ s.processed }} / {{ s.total }}</span>
              <span class="state" data-testid="slot-state">{{ s.state }}</span>
              <button type="button" class="toggle" data-testid="slot-log-toggle" (click)="toggle(s.slotKey)">
                {{ isOpen(s.slotKey) ? 'Hide log' : 'Show log' }} ({{ s.log.length }})
              </button>
            </div>
            @if (isOpen(s.slotKey)) {
              <div class="log" data-testid="slot-log">
                @for (line of s.log; track $index) {
                  <div class="line" data-testid="log-line">{{ line }}</div>
                } @empty {
                  <div class="line none">No log lines yet</div>
                }
              </div>
            }
          </section>
        }
      } @else {
        <p>Loading the run...</p>
      }
      @if (error()) {
        <p class="error" role="alert" data-testid="run-action-error">{{ error() }}</p>
      }
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      @if (run()) {
        <button mat-button data-testid="run-export" (click)="exportConfiguration()">Export configuration</button>
      }
      @if (run()?.state === 'RUNNING') {
        <button mat-flat-button color="warn" data-testid="run-stop" (click)="stop()">Stop</button>
      } @else if (run()) {
        <button mat-flat-button color="primary" data-testid="run-restart" (click)="restart()">Restart</button>
      }
      <button mat-button mat-dialog-close data-testid="run-details-close">Close</button>
    </mat-dialog-actions>
  `,
  styles: [
    `
      .summary { font-size: 18px; font-weight: 500; margin: 0 0 4px; }
      .meta { color: #555; margin: 0 0 12px; }
      .slot { border: 1px solid #ddd; border-radius: 6px; padding: 8px 12px; margin-bottom: 8px; }
      .head { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
      .head .state { color: #444; }
      .toggle { margin-left: auto; font: inherit; font-size: 13px; cursor: pointer; }
      .log { margin-top: 8px; max-height: 240px; overflow: auto; background: #fafafa; border: 1px solid #eee; padding: 6px 8px; }
      .line { font-family: Consolas, monospace; font-size: 12px; white-space: pre; }
      .line.none { color: #777; font-family: inherit; }
      .error { color: #b71c1c; }
    `,
  ],
})
export class RunDetailsDialogComponent {
  readonly data = inject<RunDetailsData>(MAT_DIALOG_DATA);
  private readonly service = inject(SimulationDataService);
  private readonly dialog = inject(MatDialog);
  private readonly ref = inject(MatDialogRef<RunDetailsDialogComponent>);
  private readonly save = inject(FILE_SAVER);

  readonly run = toSignal(this.service.watch(this.data.simulationId), { initialValue: null as SimulationDetails | null });
  readonly slots = computed(() => {
    const r = this.run();
    return r ? slotRows(r) : [];
  });
  readonly summary = computed(() => {
    const r = this.run();
    return r ? summaryText(r) : '';
  });
  private readonly opened = signal<ReadonlySet<string>>(new Set());
  readonly error = signal<string | null>(null);

  isOpen(slotKey: string): boolean {
    return this.opened().has(slotKey);
  }

  toggle(slotKey: string): void {
    this.opened.update((set) => {
      const next = new Set(set);
      if (!next.delete(slotKey)) {
        next.add(slotKey);
      }
      return next;
    });
  }

  /** Downloads the run's configuration as `<name>.json` (SIM-8). */
  exportConfiguration(): void {
    const r = this.run();
    if (r) {
      this.save(exportFileName(r.name), JSON.stringify(exportConfig(r), null, 2));
    }
  }

  stop(): void {
    this.error.set(null);
    this.service.stop(this.data.simulationId).subscribe({
      error: (e) => this.error.set(e?.error?.message ?? 'The run could not be stopped.'),
    });
  }

  restart(): void {
    this.error.set(null);
    this.service.restart(this.data.simulationId).subscribe({
      next: (run) => {
        this.ref.close();
        RunDetailsDialogComponent.open(this.dialog, run.simulationId);
      },
      error: (e) => this.error.set(e?.error?.message ?? 'The run could not be restarted.'),
    });
  }

  static open(dialog: MatDialog, simulationId: number) {
    return dialog.open(RunDetailsDialogComponent, {
      data: { simulationId } satisfies RunDetailsData,
      width: '780px',
      maxWidth: '95vw',
      autoFocus: false,
    });
  }
}
