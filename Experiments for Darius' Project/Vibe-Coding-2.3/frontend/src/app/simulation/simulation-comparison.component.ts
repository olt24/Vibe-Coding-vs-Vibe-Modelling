import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { Subscription, filter, skip } from 'rxjs';
import { LiveDataService } from '../core/live-data.service';
import { SimulationDetails, SimulationSummary } from '../core/models';
import { aggregate, formatThroughput } from './comparison';
import { mergeRun } from './run-details';
import { modeLabel, sortRuns, statusLabel } from './simulation-list';

interface Side {
  key: 'left' | 'right';
  id: number | null;
  run: SimulationDetails | null;
  expanded: boolean;
}

/** Two runs side by side, live, each expandable to its machine results (SIM-10). */
@Component({
  selector: 'app-simulation-comparison',
  standalone: true,
  imports: [FormsModule, MatButtonModule],
  template: `
    <h1 data-testid="view-title">Simulation Comparison</h1>
    <div class="sides">
      @for (side of sides; track side.key) {
        <section class="side" [attr.data-testid]="'side-' + side.key">
          <label>Run
            <select data-testid="compare-select" [ngModel]="side.id" (ngModelChange)="choose(side, $event)">
              <option [ngValue]="null">choose a run</option>
              @for (r of runs; track r.simulationId) {
                <option [ngValue]="r.simulationId">#{{ r.simulationId }} {{ r.name }}</option>
              }
            </select>
          </label>
          @if (side.run) {
            <table class="values">
              @for (row of rows(side.run); track row.key) {
                <tr>
                  <th scope="row">{{ row.label }}</th>
                  <td [attr.data-testid]="'value-' + row.key">{{ row.value }}</td>
                </tr>
              }
            </table>
            <button mat-button type="button" data-testid="compare-expand" [attr.aria-expanded]="side.expanded"
                    (click)="side.expanded = !side.expanded">
              {{ side.expanded ? 'Hide machines' : 'Show machines' }}
            </button>
            @if (side.expanded) {
              <div class="scroll">
                <table class="machines">
                  <thead>
                    <tr>
                      <th>Machine</th><th>Processed</th><th>Errors</th><th>Downtime (ms)</th><th>Plant (ms)</th>
                      <th>Real (ms)</th><th>Duration (s)</th><th>Consumption (Wh)</th><th>Throughput (pkg/h)</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (m of side.run.simMachines; track m.simMachineId) {
                      <tr data-testid="compare-machine" [attr.data-slot]="m.slotKey">
                        <td>{{ m.slotKey }}</td>
                        @if (m.result; as r) {
                          <td>{{ r.processedPackagesCount }}</td>
                          <td>{{ r.errorCount }}</td>
                          <td>{{ r.downtimeMs }}</td>
                          <td>{{ r.simulatedDurationMs }}</td>
                          <td>{{ r.realDurationMs }}</td>
                          <td>{{ r.duration }}</td>
                          <td>{{ r.consumption }}</td>
                          <td>{{ throughput(r.throughput) }}</td>
                        } @else {
                          <td colspan="8">not started</td>
                        }
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            }
          }
        </section>
      }
    </div>
  `,
  styles: [
    `
      .sides { display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start; }
      .side { flex: 1 1 420px; min-width: 0; border: 1px solid #ddd; border-radius: 6px; padding: 12px; }
      label { display: flex; flex-direction: column; gap: 4px; font-size: 0.9rem; }
      select { padding: 6px 8px; font: inherit; }
      table { border-collapse: collapse; }
      .values { margin: 12px 0; width: 100%; }
      .values th { text-align: left; font-weight: 500; }
      .values th, .values td { padding: 4px 8px; border-bottom: 1px solid #eee; }
      .scroll { overflow-x: auto; }
      .machines th, .machines td { text-align: right; padding: 4px 8px; border-bottom: 1px solid #eee; white-space: nowrap; }
      .machines th:first-child, .machines td:first-child { text-align: left; }
    `,
  ],
})
export class SimulationComparisonComponent implements OnInit, OnDestroy {
  private readonly live = inject(LiveDataService);
  private readonly subscriptions = new Subscription();

  runs: SimulationSummary[] = [];
  readonly sides: Side[] = [
    { key: 'left', id: null, run: null, expanded: false },
    { key: 'right', id: null, run: null, expanded: false },
  ];

  ngOnInit(): void {
    this.subscriptions.add(
      this.live.simulations$.subscribe((runs) => (this.runs = sortRuns(runs, 'startTime', 'desc'))),
    );
    this.subscriptions.add(
      this.live.runMessages$.subscribe((run) => {
        for (const side of this.sides) {
          if (side.id === run.simulationId) {
            side.run = mergeRun(side.run, run);
          }
        }
      }),
    );
    // after a lost connection the chosen runs are loaded again (the first value is the current one)
    this.subscriptions.add(
      this.live.connected$.pipe(skip(1), filter(Boolean)).subscribe(() => this.sides.forEach((s) => this.load(s))),
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  choose(side: Side, id: number | null): void {
    side.id = id;
    side.run = null;
    this.load(side);
  }

  rows(run: SimulationDetails): { key: string; label: string; value: string | number }[] {
    const a = aggregate(run);
    return [
      { key: 'status', label: 'Status', value: statusLabel(run) },
      { key: 'mode', label: 'Mode', value: modeLabel(run) },
      { key: 'duration', label: 'Duration (s)', value: run.duration },
      { key: 'total', label: 'Total consumption (Wh)', value: run.totalConsumption },
      { key: 'average', label: 'Average consumption per machine (Wh)', value: run.avgConsumption },
      { key: 'throughput', label: 'Average throughput (pkg/h)', value: formatThroughput(a.averageThroughput) },
      { key: 'downtime', label: 'Total downtime (s)', value: a.downtimeSec },
      { key: 'processed', label: 'Processed workpieces', value: a.processed },
      { key: 'errors', label: 'Errors', value: a.errors },
      { key: 'machines', label: 'Simulated machines', value: run.countMachines },
    ];
  }

  throughput(value: number): string {
    return formatThroughput(value);
  }

  private load(side: Side): void {
    const id = side.id;
    if (id === null) {
      return;
    }
    this.live.getSimulation(id).subscribe({
      next: (run) => {
        if (side.id === id) {
          side.run = mergeRun(side.run, run);
        }
      },
      error: () => undefined, // the side stays empty; choosing again or a reconnect loads it
    });
  }
}
