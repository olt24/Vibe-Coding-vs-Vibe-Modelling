import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { from, switchMap } from 'rxjs';

import { LiveDataService } from '../core/live-data.service';
import { Simulation } from '../core/models';

/**
 * Starts a run from a picked configuration file (SRS SIM-9). The file is sent as it is; the backend does all
 * checks.
 */
@Component({
  selector: 'app-run-import',
  standalone: true,
  imports: [MatButtonModule],
  template: `
    <input #picker type="file" accept=".json,application/json" hidden data-field="import-file" (change)="pick(picker)">
    <button mat-stroked-button type="button" [disabled]="busy" (click)="picker.click()">
      <i class="fa fa-upload" aria-hidden="true"></i> Import configuration
    </button>
    @if (started) {
      <span role="status">{{ started }}</span>
    }
    @if (problem) {
      <span class="problem" role="alert">{{ problem }}</span>
    }
  `,
  styles: [`
    :host { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; margin-top: 12px; }
    .problem { color: #c62828; }
  `]
})
export class RunImportComponent {
  private readonly http = inject(HttpClient);
  private readonly live = inject(LiveDataService);
  private readonly destroyed = inject(DestroyRef);

  busy = false;
  started: string | null = null;
  problem: string | null = null;

  pick(picker: HTMLInputElement): void {
    const file = picker.files?.[0];
    // Cleared, so that picking the same file again is a change too.
    picker.value = '';
    if (!file) {
      return;
    }
    this.busy = true;
    this.started = null;
    this.problem = null;
    from(file.text())
      .pipe(
        switchMap(content =>
          this.http.post<Simulation>('/api/simulations/import', content, {
            headers: { 'Content-Type': 'application/json' }
          })
        ),
        takeUntilDestroyed(this.destroyed)
      )
      .subscribe({
        next: run => {
          this.busy = false;
          this.live.addRun(run);
          this.started = `Started run ${run.simulationId}, "${run.name}", from ${file.name}.`;
        },
        error: (error: unknown) => {
          this.busy = false;
          this.problem = `${file.name} was not imported: ${reason(error)}`;
        }
      });
  }
}

function reason(error: unknown): string {
  if (error instanceof HttpErrorResponse) {
    return error.error?.message ?? 'the backend did not answer.';
  }
  return 'the file could not be read.';
}
