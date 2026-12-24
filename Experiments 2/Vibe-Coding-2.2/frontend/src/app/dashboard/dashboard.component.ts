import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { RouterLink } from '@angular/router';
import { LiveDataService } from '../core/live-data.service';
import { GlobalStats, Machine } from '../core/models';
import { formatHealth, formatTotal, healthBand } from '../shared/health';
import { MachineDetailsDialogComponent } from '../shared/machine-details-dialog.component';

/** Entries in the dashboard machine preview (PREVIEW_COUNT). */
export const PREVIEW_COUNT = 3;

/** MON-1: health score, CO2 and energy totals, a strip of the six machines, and a preview in registration order. */
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, MatDialogModule],
  template: `
    <h1>Dashboard</h1>
    <section class="tiles">
      <div class="tile health" [class]="'tile health health-' + band()" [attr.data-band]="band()"
           data-testid="health-tile">
        <span class="label">Health score</span>
        <span class="value" data-testid="health-score">{{ health() }}</span>
      </div>
      <div class="tile">
        <span class="label">CO2 total</span>
        <span class="value" data-testid="co2-total">{{ co2() }} g</span>
      </div>
      <div class="tile">
        <span class="label">Energy total</span>
        <span class="value" data-testid="energy-total">{{ energy() }} kWh</span>
      </div>
    </section>

    <h2>Machines</h2>
    <div class="strip" data-testid="machine-strip">
      @for (m of machines(); track m.machineId) {
        <button type="button" class="entry" [class.active]="isActive(m)" [attr.data-active]="isActive(m)"
                data-testid="strip-entry" [attr.data-machine]="m.machineId" (click)="open(m)">
          <span class="name">{{ m.displayName }}</span>
          <span class="state" data-testid="strip-state">{{ m.state }}</span>
        </button>
      }
    </div>

    <h2>First machines</h2>
    <ul class="preview" data-testid="machine-preview">
      @for (m of preview(); track m.machineId) {
        <li data-testid="preview-entry" [attr.data-machine]="m.machineId">
          <span class="name">{{ m.displayName }}</span>
          <span class="state" data-testid="preview-state">{{ m.state }}</span>
        </li>
      }
    </ul>
    <a routerLink="/monitoring" data-testid="preview-link">Open monitoring overview</a>
  `,
  styles: [
    `
      .tiles { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 8px; }
      .tile { display: flex; flex-direction: column; gap: 4px; min-width: 190px; padding: 14px 20px;
              border-radius: 8px; border: 1px solid #ccc; background: #fff; }
      .tile .label { font-size: 13px; color: #555; }
      .tile .value { font-size: 28px; font-weight: 500; }
      .health-good { background: #e8f5e9; border-color: #2e7d32; }
      .health-good .value { color: #1b5e20; }
      .health-warn { background: #fff8e1; border-color: #f9a825; }
      .health-warn .value { color: #8d6e00; }
      .health-bad { background: #ffebee; border-color: #c62828; }
      .health-bad .value { color: #b71c1c; }
      .health-unknown { background: #f5f5f5; border-color: #bdbdbd; }
      .health-unknown .value { color: #616161; }
      .strip { display: flex; gap: 12px; flex-wrap: wrap; }
      .entry { font: inherit; cursor: pointer; display: flex; flex-direction: column; gap: 4px; align-items: flex-start;
               padding: 10px 14px; border: 1px solid #ccc; border-radius: 8px; background: #fff; }
      .entry.active { border-color: #2e7d32; background: #e8f5e9; box-shadow: 0 0 0 2px #a5d6a7; }
      .name { font-weight: 500; }
      .state { font-size: 13px; color: #444; }
      .preview { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 6px; max-width: 420px; }
      .preview li { display: flex; justify-content: space-between; padding: 8px 12px; border: 1px solid #ddd;
                    border-radius: 6px; background: #fafafa; }
    `,
  ],
})
export class DashboardComponent {
  private readonly live = inject(LiveDataService);
  private readonly dialog = inject(MatDialog);

  readonly machines = toSignal(this.live.machines$, { initialValue: [] as Machine[] });
  private readonly stats = toSignal(this.live.stats$, { initialValue: null as GlobalStats | null });

  private readonly score = computed(() => this.stats()?.healthScore ?? -1);
  readonly health = computed(() => formatHealth(this.score()));
  readonly band = computed(() => healthBand(this.score()));
  readonly co2 = computed(() => formatTotal(this.stats()?.totalCo2Emissions ?? 0));
  readonly energy = computed(() => formatTotal(this.stats()?.totalEnergyConsumption ?? 0));
  /** The first machines in registration order, not line order. */
  readonly preview = computed(() =>
    [...this.machines()].sort((a, b) => a.registrationIndex - b.registrationIndex).slice(0, PREVIEW_COUNT),
  );

  constructor() {
    this.live.connect();
  }

  isActive(m: Machine): boolean {
    return m.state === 'RUNNING';
  }

  open(m: Machine): void {
    MachineDetailsDialogComponent.open(this.dialog, m.machineId);
  }
}
