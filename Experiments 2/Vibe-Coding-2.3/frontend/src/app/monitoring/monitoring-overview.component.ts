import { AsyncPipe, NgClass } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { LiveDataService } from '../core/live-data.service';
import { Machine } from '../core/models';
import { openMachineDetails } from '../shared/machine-details-dialog.component';
import { iconFor, stateLabel } from '../shared/machine-icons';

/** The six machines in line order, as a grid of cards or a list of rows (MON-2). */
@Component({
  selector: 'app-monitoring-overview',
  standalone: true,
  imports: [AsyncPipe, NgClass, MatButtonToggleModule, MatCardModule, MatDialogModule],
  template: `
    <h1 data-testid="view-title">Monitoring</h1>
    <mat-button-toggle-group [(value)]="mode" aria-label="Display mode" data-testid="mode-toggle">
      <mat-button-toggle value="grid" data-testid="toggle-grid">Grid</mat-button-toggle>
      <mat-button-toggle value="list" data-testid="toggle-list">List</mat-button-toggle>
    </mat-button-toggle-group>

    @if (live.machines$ | async; as machines) {
      @if (mode === 'grid') {
        <div class="grid" data-testid="machine-grid">
          @for (m of machines; track m.id) {
            <mat-card class="entry card" data-testid="machine-entry" tabindex="0" role="button"
                      (click)="open(m)" (keydown.enter)="open(m)">
              <mat-card-content>
                <i class="fa fa-3x" [ngClass]="icon(m)" aria-hidden="true"></i>
                <div class="name" data-testid="machine-name">{{ m.displayName }}</div>
                <div class="state" data-testid="machine-state" [attr.data-state]="m.state">{{ label(m) }}</div>
              </mat-card-content>
            </mat-card>
          }
        </div>
      } @else {
        <div class="list" data-testid="machine-list">
          @for (m of machines; track m.id) {
            <div class="entry row" data-testid="machine-entry" tabindex="0" role="button"
                 (click)="open(m)" (keydown.enter)="open(m)">
              <i class="fa fa-lg" [ngClass]="icon(m)" aria-hidden="true"></i>
              <span class="name" data-testid="machine-name">{{ m.displayName }}</span>
              <span class="state" data-testid="machine-state" [attr.data-state]="m.state">{{ label(m) }}</span>
            </div>
          }
        </div>
      }
    }
  `,
  styles: [
    `
      mat-button-toggle-group { margin: 8px 0 16px; }
      .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; }
      .entry { cursor: pointer; }
      .card { text-align: center; }
      .card .name { font-weight: 500; margin-top: 8px; }
      .list .row { display: flex; align-items: center; gap: 16px; padding: 10px 12px; border-bottom: 1px solid #ddd; }
      .list .row .fa { width: 28px; text-align: center; }
      .list .row .name { flex: 1; font-weight: 500; }
    `,
  ],
})
export class MonitoringOverviewComponent {
  readonly live = inject(LiveDataService);
  private readonly dialog = inject(MatDialog);

  mode: 'grid' | 'list' = 'grid';

  icon(m: Machine): string {
    return iconFor(m.name);
  }

  label(m: Machine): string {
    return stateLabel(m.state);
  }

  open(m: Machine): void {
    openMachineDetails(this.dialog, m.machineId);
  }
}
