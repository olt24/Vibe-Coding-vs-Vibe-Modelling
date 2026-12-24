import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { LiveDataService } from '../core/live-data.service';
import { Machine } from '../core/models';
import { MachineDetails } from '../shared/machine-details.service';
import { machineIcon } from '../shared/machine-icon';
import { BAND_LABELS, healthBand, healthText, totalText } from './health';
import { previewMachines } from './preview';

/** Home dashboard at /dashboard (SRS MON-1). */
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [AsyncPipe, MatButtonModule, MatCardModule, RouterLink],
  template: `
    <h1>Dashboard</h1>

    @if (metrics$ | async; as metrics) {
      <section class="metrics" aria-label="Global metrics">
        <mat-card class="metric health" [attr.data-band]="metrics.band">
          <span class="caption">Health score</span>
          <span class="figure" data-metric="health">{{ metrics.health }}</span>
          <span class="band">{{ metrics.bandLabel }}</span>
        </mat-card>
        <mat-card class="metric">
          <span class="caption">CO2 total</span>
          <span class="figure" data-metric="co2">{{ metrics.co2 }}</span>
        </mat-card>
        <mat-card class="metric">
          <span class="caption">Energy total</span>
          <span class="figure" data-metric="energy">{{ metrics.energy }}</span>
        </mat-card>
      </section>
    }

    <h2>Machines</h2>
    <section class="strip" aria-label="Machines in line order">
      @for (machine of machines$ | async; track machine.machineId) {
        <button type="button" class="entry" [class.active]="machine.state === 'RUNNING'"
                [attr.data-machine]="machine.machineId" (click)="open(machine)">
          <i class="fa fa-2x {{ icon(machine) }}" aria-hidden="true"></i>
          <span class="name">{{ machine.displayName }}</span>
          <span class="state">{{ machine.state }}</span>
        </button>
      }
    </section>

    <h2>Preview</h2>
    <ul class="preview">
      @for (machine of preview$ | async; track machine.machineId) {
        <li [attr.data-machine]="machine.machineId">
          <span class="name">{{ machine.displayName }}</span>
          <span class="state">{{ machine.state }}</span>
        </li>
      }
    </ul>
    <a mat-stroked-button routerLink="/monitoring">Open the monitoring overview</a>
  `,
  styles: [`
    h2 { margin-top: 28px; }
    .metrics { display: flex; flex-wrap: wrap; gap: 16px; }
    .metric { display: flex; flex-direction: column; gap: 4px; min-width: 220px; padding: 16px 20px; }
    .caption { opacity: 0.7; }
    .figure { font-size: 30px; }
    .health { border-left: 8px solid #9e9e9e; }
    .health[data-band='good'] { border-left-color: #2e7d32; background: #e8f5e9; }
    .health[data-band='fair'] { border-left-color: #f9a825; background: #fff8e1; }
    .health[data-band='poor'] { border-left-color: #c62828; background: #ffebee; }
    .strip { display: flex; flex-wrap: wrap; gap: 8px; }
    .entry { display: flex; flex-direction: column; align-items: center; gap: 6px; min-width: 150px; padding: 12px;
      background: white; border: 2px solid #ddd; border-radius: 8px; font: inherit; cursor: pointer; }
    .entry.active { border-color: #2e7d32; background: #c8e6c9; }
    .entry .state, .preview .state { font-size: 13px; opacity: 0.8; }
    .preview { list-style: none; padding: 0; }
    .preview li { display: flex; gap: 16px; padding: 6px 0; }
    .preview .name { min-width: 18em; }
  `]
})
export class DashboardComponent {
  private readonly live = inject(LiveDataService);
  private readonly details = inject(MachineDetails);

  readonly metrics$ = this.live.stats$.pipe(
    map(stats => stats && {
      band: healthBand(stats.healthScore),
      bandLabel: BAND_LABELS[healthBand(stats.healthScore)],
      health: healthText(stats.healthScore),
      co2: totalText(stats.totalCo2Emissions, 'g'),
      energy: totalText(stats.totalEnergyConsumption, 'kWh')
    })
  );
  readonly machines$ = this.live.machines$;
  readonly preview$ = this.live.machines$.pipe(map(previewMachines));

  icon(machine: Machine): string {
    return machineIcon(machine.name);
  }

  open(machine: Machine): void {
    this.details.open(machine.machineId);
  }
}
