import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatListModule } from '@angular/material/list';

import { LiveDataService } from '../core/live-data.service';
import { Machine } from '../core/models';
import { MachineDetails } from '../shared/machine-details.service';
import { machineIcon } from '../shared/machine-icon';
import { OverviewLayout } from './overview-layout';

/** Monitoring overview at /monitoring, the view the application opens on (SRS MON-2). */
@Component({
  selector: 'app-monitoring-overview',
  standalone: true,
  imports: [AsyncPipe, MatButtonToggleModule, MatListModule],
  template: `
    <h1>Monitoring overview</h1>
    <mat-button-toggle-group aria-label="Layout" [value]="view.layout" (change)="view.layout = $event.value">
      <mat-button-toggle value="grid"><i class="fa fa-th-large" aria-hidden="true"></i> Grid</mat-button-toggle>
      <mat-button-toggle value="list"><i class="fa fa-list" aria-hidden="true"></i> List</mat-button-toggle>
    </mat-button-toggle-group>

    @if (view.layout === 'grid') {
      <div class="grid">
        @for (machine of machines$ | async; track machine.machineId) {
          <button type="button" class="card" [attr.data-machine]="machine.machineId" (click)="open(machine)">
            <i class="fa fa-3x {{ icon(machine) }}" aria-hidden="true"></i>
            <span class="name">{{ machine.displayName }}</span>
            <span class="state" [attr.data-state]="machine.state">{{ machine.state }}</span>
          </button>
        }
      </div>
    } @else {
      <mat-action-list>
        @for (machine of machines$ | async; track machine.machineId) {
          <button mat-list-item class="row" [attr.data-machine]="machine.machineId" (click)="open(machine)">
            <span class="line">
              <i class="fa fa-fw {{ icon(machine) }}" aria-hidden="true"></i>
              <span class="name">{{ machine.displayName }}</span>
              <span class="state" [attr.data-state]="machine.state">{{ machine.state }}</span>
            </span>
          </button>
        }
      </mat-action-list>
    }
  `,
  styles: [`
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; margin-top: 16px; }
    .card { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 20px; background: white;
      border: 1px solid #ddd; border-radius: 8px; font: inherit; cursor: pointer; }
    .card:hover { border-color: #3f51b5; }
    .name { font-weight: 500; }
    .line { display: flex; align-items: center; gap: 16px; }
    .line .name { min-width: 18em; }
    .state { font-size: 13px; padding: 2px 8px; border-radius: 10px; background: #eee; }
    .state[data-state='RUNNING'] { background: #c8e6c9; }
    .state[data-state='ERROR'] { background: #ffcdd2; }
  `]
})
export class MonitoringOverviewComponent {
  readonly view = inject(OverviewLayout);
  readonly machines$ = inject(LiveDataService).machines$;
  private readonly details = inject(MachineDetails);

  icon(machine: Machine): string {
    return machineIcon(machine.name);
  }

  open(machine: Machine): void {
    this.details.open(machine.machineId);
  }
}
