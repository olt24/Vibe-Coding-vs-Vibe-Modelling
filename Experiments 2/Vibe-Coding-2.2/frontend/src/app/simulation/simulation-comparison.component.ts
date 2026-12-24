import { Component, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { of, switchMap } from 'rxjs';
import { SimulationDataService } from '../core/simulation-data.service';
import { SimulationDetails, SimulationSummary } from '../core/simulation.models';
import { formatSeconds, formatThroughput, machineRows, runMetrics } from './run-compare';

type Side = 'a' | 'b';

/** SIM-10: two runs side by side with their key values, each expandable to the results of every machine. */
@Component({
  selector: 'app-simulation-comparison',
  standalone: true,
  template: `
    <h1>Simulation comparison</h1>
    <div class="choose">
      @for (side of sides; track side) {
        <label>Run {{ side === 'a' ? 'A' : 'B' }}
          <select [attr.data-testid]="'compare-select-' + side" (change)="choose(side, $event)">
            <option value="">Choose a run</option>
            @for (r of runs(); track r.simulationId) {
              <option [value]="r.simulationId" [selected]="id(side)() === r.simulationId">#{{ r.simulationId }} {{ r.name }}</option>
            }
          </select>
        </label>
      }
    </div>
    <div class="panels">
      @for (side of sides; track side) {
        <section class="panel" [attr.data-testid]="'compare-side-' + side">
          @if (details(side); as run) {
            @if (metrics(run); as m) {
            <h2 data-testid="compare-title">#{{ run.simulationId }} {{ run.name }}</h2>
            <dl>
              <div><dt>Status</dt><dd data-testid="metric-status">{{ m.status }}</dd></div>
              <div><dt>Mode</dt><dd data-testid="metric-mode">{{ m.mode }}</dd></div>
              <div><dt>Duration</dt><dd data-testid="metric-duration">{{ m.duration }} s</dd></div>
              <div><dt>Total consumption</dt><dd data-testid="metric-consumption">{{ m.totalConsumption }} Wh</dd></div>
              <div><dt>Average consumption</dt><dd data-testid="metric-average-consumption">{{ m.avgConsumption }} Wh</dd></div>
              <div><dt>Average throughput</dt><dd data-testid="metric-throughput">{{ throughput(m.avgThroughput) }} pkg/h</dd></div>
              <div><dt>Total downtime</dt><dd data-testid="metric-downtime">{{ seconds(m.totalDowntimeSec) }} s</dd></div>
              <div><dt>Processed workpieces</dt><dd data-testid="metric-processed">{{ m.processed }}</dd></div>
              <div><dt>Errors</dt><dd data-testid="metric-errors">{{ m.errors }}</dd></div>
              <div><dt>Simulated machines</dt><dd data-testid="metric-machines">{{ m.countMachines }}</dd></div>
            </dl>
            <button type="button" class="toggle" data-testid="machines-toggle" (click)="toggle(side)">
              {{ isOpen(side) ? 'Hide' : 'Show' }} machine results ({{ m.withResults }})
            </button>
            @if (isOpen(side)) {
              <table data-testid="machine-results">
                <thead>
                  <tr><th>Machine</th><th>Processed</th><th>Errors</th><th>Downtime (ms)</th><th>Plant (ms)</th><th>Real (ms)</th>
                      <th>Duration (s)</th><th>Consumption (Wh)</th><th>Throughput (pkg/h)</th></tr>
                </thead>
                <tbody>
                  @for (r of rows(run); track r.slotKey) {
                    <tr data-testid="machine-result-row" [attr.data-slot]="r.slotKey">
                      <td>{{ r.title }}</td><td>{{ r.processed }}</td><td>{{ r.errors }}</td><td>{{ r.downtimeMs }}</td>
                      <td>{{ r.plantDurationMs }}</td><td>{{ r.realDurationMs }}</td><td>{{ r.durationSec }}</td>
                      <td>{{ r.consumption }}</td><td>{{ throughput(r.throughput) }}</td>
                    </tr>
                  } @empty {
                    <tr><td colspan="9" class="empty">No machine has results yet</td></tr>
                  }
                </tbody>
              </table>
            }
            }
          } @else if (id(side)()) {
            <p>Loading the run...</p>
          } @else {
            <p class="hint" data-testid="compare-empty">No run chosen.</p>
          }
        </section>
      }
    </div>
  `,
  styles: [
    `
      .choose { display: flex; gap: 24px; flex-wrap: wrap; margin-bottom: 16px; }
      label { display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: #444; }
      select { font: inherit; padding: 6px 8px; min-width: 260px; }
      .panels { display: grid; grid-template-columns: repeat(auto-fit, minmax(420px, 1fr)); gap: 16px; align-items: start; }
      .panel { background: #fff; border: 1px solid #ccc; border-radius: 8px; padding: 4px 16px 16px; overflow-x: auto; }
      dl { margin: 0; }
      dl div { display: flex; justify-content: space-between; padding: 5px 0; border-bottom: 1px solid #eee; }
      dt { color: #555; }
      dd { margin: 0; font-weight: 500; }
      .toggle { margin-top: 12px; font: inherit; cursor: pointer; padding: 6px 12px; }
      table { margin-top: 12px; border-collapse: collapse; font-size: 13px; }
      th, td { border: 1px solid #ddd; padding: 4px 8px; text-align: right; white-space: nowrap; }
      th:first-child, td:first-child { text-align: left; }
      .hint, .empty { color: #777; }
    `,
  ],
})
export class SimulationComparisonComponent {
  private readonly data = inject(SimulationDataService);

  readonly sides: Side[] = ['a', 'b'];
  readonly runs = toSignal(this.data.runs$, { initialValue: [] as SimulationSummary[] });
  private readonly chosen = { a: signal<number | null>(null), b: signal<number | null>(null) };
  private readonly watched = {
    a: toSignal(toObservable(this.chosen.a).pipe(switchMap((id) => (id === null ? of(null) : this.data.watch(id)))), { initialValue: null as SimulationDetails | null }),
    b: toSignal(toObservable(this.chosen.b).pipe(switchMap((id) => (id === null ? of(null) : this.data.watch(id)))), { initialValue: null as SimulationDetails | null }),
  };
  private readonly open = signal<ReadonlySet<Side>>(new Set());

  constructor() {
    this.data.connect();
  }

  id(side: Side) {
    return this.chosen[side];
  }

  /** The run of this side while it is the chosen one. */
  details(side: Side): SimulationDetails | null {
    const run = this.watched[side]();
    return run !== null && run.simulationId === this.chosen[side]() ? run : null;
  }

  choose(side: Side, event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.chosen[side].set(value === '' ? null : Number(value));
  }

  metrics = runMetrics;
  rows = machineRows;
  throughput = formatThroughput;
  seconds = formatSeconds;

  isOpen(side: Side): boolean {
    return this.open().has(side);
  }

  toggle(side: Side): void {
    this.open.update((set) => {
      const next = new Set(set);
      if (!next.delete(side)) {
        next.add(side);
      }
      return next;
    });
  }
}
