import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { RouterLink } from '@angular/router';
import { combineLatest, map } from 'rxjs';
import { LiveDataService } from '../core/live-data.service';
import { Machine } from '../core/models';
import { openMachineDetails } from '../shared/machine-details-dialog.component';
import { stateLabel } from '../shared/machine-icons';
import { formatHealth, formatTotal, healthBand, previewMachines } from './dashboard-format';

const BAND_TEXT = { good: 'Good', fair: 'Fair', poor: 'Poor', unknown: 'Unknown' };

/** The home dashboard (MON-1): health score, totals, machine strip and preview. */
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [AsyncPipe, RouterLink, MatDialogModule],
  template: `
    <h1 data-testid="view-title">Dashboard</h1>

    @if (view$ | async; as v) {
    <section class="figures">
      <div data-testid="health-score" [attr.data-band]="v.band" [class]="'figure health band-' + v.band">
        <div class="caption">Health score</div>
        <div class="value" data-testid="health-value">{{ v.health }}</div>
        <div class="band-text" data-testid="health-band-text">{{ v.bandText }}</div>
      </div>
      <div class="figure" data-testid="co2-card">
        <div class="caption">CO2 total</div>
        <div class="value" data-testid="co2-total">{{ v.co2 }}</div>
      </div>
      <div class="figure" data-testid="energy-card">
        <div class="caption">Energy total</div>
        <div class="value" data-testid="energy-total">{{ v.energy }}</div>
      </div>
    </section>

    <h2>Machines</h2>
    <section class="strip" data-testid="machine-strip">
      @for (m of v.machines; track m.id) {
        <button type="button" class="strip-entry" data-testid="strip-entry" [class.active]="m.state === 'RUNNING'"
                [attr.data-active]="m.state === 'RUNNING'" (click)="open(m)">
          <span class="name">
            @if (m.state === 'RUNNING') {
              <span class="dot" data-testid="active-marker" title="Running">&#9679;</span>
            }
            {{ m.displayName }}
          </span>
          <span class="state">{{ label(m) }}</span>
        </button>
      }
    </section>

    <h2>Preview</h2>
    <section class="preview" data-testid="machine-preview">
      @for (m of v.preview; track m.id) {
        <div class="preview-entry" data-testid="preview-entry">
          <span class="name">{{ m.displayName }}</span>
          <span class="state">{{ label(m) }}</span>
        </div>
      }
      <a routerLink="/monitoring" data-testid="preview-link">All machines</a>
    </section>
    }
  `,
  styles: [
    `
      .figures { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 8px; }
      .figure { border: 1px solid #ccc; border-radius: 6px; padding: 12px 20px; min-width: 180px; }
      .figure .caption { font-size: 13px; color: #555; }
      .figure .value { font-size: 28px; font-weight: 500; }
      .band-good { border-color: #2e7d32; background: #e8f5e9; }
      .band-fair { border-color: #f9a825; background: #fffde7; }
      .band-poor { border-color: #c62828; background: #ffebee; }
      .band-unknown { border-color: #9e9e9e; background: #f5f5f5; }
      .strip { display: flex; flex-wrap: wrap; gap: 8px; }
      .strip-entry { display: flex; flex-direction: column; align-items: flex-start; padding: 8px 14px; border: 1px solid #bbb;
        border-radius: 6px; background: #fafafa; cursor: pointer; font: inherit; }
      .strip-entry.active { border-color: #2e7d32; background: #e8f5e9; }
      .strip-entry .dot { color: #2e7d32; margin-right: 4px; }
      .strip-entry .name { font-weight: 500; }
      .preview { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; }
      .preview-entry { display: flex; gap: 8px; padding: 6px 12px; border: 1px solid #ddd; border-radius: 6px; }
      .preview-entry .name { font-weight: 500; }
    `,
  ],
})
export class DashboardComponent {
  readonly live = inject(LiveDataService);
  private readonly dialog = inject(MatDialog);

  /** Everything the template shows, recomputed when stats or machines change. */
  readonly view$ = combineLatest([this.live.stats$, this.live.machines$]).pipe(
    map(([stats, machines]) => {
      const score = stats ? stats.healthScore : -1;
      return {
        band: healthBand(score),
        bandText: BAND_TEXT[healthBand(score)],
        health: formatHealth(score),
        co2: formatTotal(stats ? stats.totalCo2Emissions : 0, 'g'),
        energy: formatTotal(stats ? stats.totalEnergyConsumption : 0, 'kWh'),
        machines,
        preview: previewMachines(machines),
      };
    }),
  );

  label(m: Machine): string {
    return stateLabel(m.state);
  }

  open(m: Machine): void {
    openMachineDetails(this.dialog, m.machineId);
  }
}
