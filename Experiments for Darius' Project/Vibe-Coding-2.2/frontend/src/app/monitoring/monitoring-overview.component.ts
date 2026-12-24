import { NgClass } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { LiveDataService } from '../core/live-data.service';
import { Machine } from '../core/models';
import { MachineDetailsDialogComponent } from '../shared/machine-details-dialog.component';
import { machineIcon } from '../shared/machine-format';

/** MON-2: the six machines in line order, as a grid of cards or a list of rows; selecting one opens its details. */
@Component({
  selector: 'app-monitoring-overview',
  standalone: true,
  imports: [NgClass, MatButtonToggleModule, MatDialogModule],
  template: `
    <h1>Monitoring overview</h1>
    <div class="bar">
      <mat-button-toggle-group [value]="mode()" (change)="mode.set($event.value)" aria-label="Layout">
        <mat-button-toggle value="grid" data-testid="view-grid">Grid</mat-button-toggle>
        <mat-button-toggle value="list" data-testid="view-list">List</mat-button-toggle>
      </mat-button-toggle-group>
      <span class="connection" [class.live]="connected()" data-testid="connection">
        {{ connected() ? 'Live' : 'Reconnecting...' }}
      </span>
    </div>
    @if (mode() === 'grid') {
      <div class="grid" data-testid="machine-grid">
        @for (m of machines(); track m.machineId) {
          <button type="button" class="card" data-testid="machine-card" [attr.data-machine]="m.machineId"
                  (click)="open(m)">
            <i class="fa fa-3x" [ngClass]="icon(m)" aria-hidden="true"></i>
            <span class="name" data-testid="machine-name">{{ m.displayName }}</span>
            <span class="state" [ngClass]="'state-' + m.state" data-testid="machine-state">{{ m.state }}</span>
          </button>
        }
      </div>
    } @else {
      <div class="list" data-testid="machine-list">
        @for (m of machines(); track m.machineId) {
          <button type="button" class="row" data-testid="machine-row" [attr.data-machine]="m.machineId"
                  (click)="open(m)">
            <i class="fa fa-lg" [ngClass]="icon(m)" aria-hidden="true"></i>
            <span class="name" data-testid="machine-name">{{ m.displayName }}</span>
            <span class="state" [ngClass]="'state-' + m.state" data-testid="machine-state">{{ m.state }}</span>
          </button>
        }
      </div>
    }
  `,
  styles: [
    `
      .bar { display: flex; align-items: center; gap: 16px; margin-bottom: 16px; }
      .connection { color: #b26a00; font-size: 14px; }
      .connection.live { color: #2e7d32; }
      .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 16px; }
      .card, .row { font: inherit; cursor: pointer; background: #fff; border: 1px solid #ccc; border-radius: 8px; }
      .card { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 16px; }
      .list { display: flex; flex-direction: column; gap: 8px; max-width: 640px; }
      .row { display: flex; align-items: center; gap: 16px; padding: 10px 16px; text-align: left; }
      .row .fa { width: 28px; text-align: center; }
      .row .name { flex: 1; }
      .name { font-weight: 500; }
      .state { font-size: 13px; padding: 2px 8px; border-radius: 12px; background: #eee; }
      .state-RUNNING { background: #c8e6c9; }
      .state-ERROR { background: #ffcdd2; }
      .state-STOPPED { background: #e0e0e0; }
    `,
  ],
})
export class MonitoringOverviewComponent {
  private readonly live = inject(LiveDataService);
  private readonly dialog = inject(MatDialog);

  readonly mode = signal<'grid' | 'list'>('grid');
  readonly machines = toSignal(this.live.machines$, { initialValue: [] as Machine[] });
  readonly connected = toSignal(this.live.connected$, { initialValue: false });

  constructor() {
    this.live.connect();
  }

  icon(m: Machine): string {
    return machineIcon(m.name);
  }

  open(m: Machine): void {
    MachineDetailsDialogComponent.open(this.dialog, m.machineId);
  }
}
