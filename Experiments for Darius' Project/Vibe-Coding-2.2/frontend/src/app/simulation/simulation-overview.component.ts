import { Component, computed, inject, signal } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { toSignal } from '@angular/core/rxjs-interop';
import { SimulationDataService } from '../core/simulation-data.service';
import { SimulationSummary } from '../core/simulation.models';
import {
  defaultForm, MACHINE_OPTIONS, RunForm, SPEED_PRESETS, toRequest, validateForm,
} from './run-form';
import { parseImport } from './run-config';
import { estimateRun, formatEstimate } from './run-estimate';
import { RunDetailsDialogComponent } from './run-details-dialog.component';
import { filterRuns, SortDirection, SortKey, sortRuns, statusOf, StatusFilter } from './run-list';

/** SIM-1, SIM-3, SIM-4: the new-run form and the live list of runs. */
@Component({
  selector: 'app-simulation-overview',
  standalone: true,
  imports: [MatDialogModule],
  template: `
    <h1>Simulation overview</h1>

    <form class="form" (submit)="start($event)" data-testid="run-form" novalidate>
      <h2>New run</h2>
      <div class="grid">
        <label>Name
          <input type="text" data-testid="form-name" [value]="name()" (input)="nameOverride.set(text($event))" />
        </label>
        <label>Speed
          <select data-testid="form-speed" (change)="patch({ speed: num($event) })">
            @for (s of speeds; track s) {
              <option [value]="s" [selected]="form().speed === s">{{ s }}</option>
            }
          </select>
        </label>
        <label>Error chance (%)
          <input type="number" data-testid="form-error-chance" [value]="show(form().errorChancePercent)"
                 (input)="patch({ errorChancePercent: num($event) })" />
        </label>
        <label>Non-recoverable error chance (%)
          <input type="number" data-testid="form-nonrecoverable" [value]="show(form().nonRecoverableErrorChancePercent)"
                 (input)="patch({ nonRecoverableErrorChancePercent: num($event) })" />
        </label>
        <label>Max retries per workpiece
          <input type="number" data-testid="form-retries" [value]="show(form().maxRetries)"
                 (input)="patch({ maxRetries: num($event) })" />
        </label>
        <label>Error recovery time (s)
          <input type="number" data-testid="form-recovery" [value]="show(form().recoverySec)"
                 (input)="patch({ recoverySec: num($event) })" />
        </label>
        <label>Red workpieces
          <input type="number" data-testid="form-red" [value]="show(form().red)" (input)="patch({ red: num($event) })" />
        </label>
        <label>Blue workpieces
          <input type="number" data-testid="form-blue" [value]="show(form().blue)" (input)="patch({ blue: num($event) })" />
        </label>
        <label>Package order
          <select data-testid="form-order" (change)="patch({ order: text($event) === 'RANDOM' ? 'RANDOM' : 'COLOR_SORTED' })">
            <option value="COLOR_SORTED" [selected]="form().order === 'COLOR_SORTED'">Colour sorted</option>
            <option value="RANDOM" [selected]="form().order === 'RANDOM'">Random</option>
          </select>
        </label>
        <label>Random seed (0 = draw one)
          <input type="number" data-testid="form-seed" [value]="show(form().seed)" (input)="patch({ seed: num($event) })" />
        </label>
      </div>
      <div class="checks">
        <label class="check"><input type="checkbox" data-testid="form-verbose" [checked]="form().verbose"
                                    (change)="patch({ verbose: checked($event) })" /> Verbose log</label>
        <label class="check"><input type="checkbox" data-testid="form-full" [checked]="form().full"
                                    (change)="patch({ full: checked($event) })" /> Full run (all machines, one after another)</label>
      </div>
      <fieldset [disabled]="form().full" class="machines">
        <legend>Machines of a partial run</legend>
        @for (o of machineOptions; track o.key) {
          <label class="check">
            <input type="checkbox" [attr.data-testid]="'form-machine-' + o.key" [checked]="form().machines.includes(o.key)"
                   (change)="toggleMachine(o.key, checked($event))" /> {{ o.label }}
          </label>
        }
      </fieldset>
      @if (estimate(); as e) {
        <p class="estimate" data-testid="estimate">
          Estimated plant time <strong data-testid="estimate-plant">{{ fmt(e.plantMs) }}</strong>,
          real time <strong data-testid="estimate-real">{{ fmt(e.realMs) }}</strong>
        </p>
        @if (e.long) {
          <p class="long" role="status" data-testid="estimate-warning">
            <i class="fa fa-exclamation-triangle" aria-hidden="true"></i> The estimated real time is above 10 minutes.
          </p>
        }
      }
      @if (error()) {
        <p class="error" role="alert" data-testid="form-error">{{ error() }}</p>
      }
      <button type="submit" class="start" data-testid="form-start">Start</button>
    </form>

    <h2>Runs</h2>
    <div class="import">
      <button type="button" data-testid="import-button" (click)="picker.click()">Import configuration</button>
      <input #picker type="file" accept=".json,application/json" hidden data-testid="import-file" (change)="importFile($event)" />
      @if (importError()) {
        <span class="error inline" role="alert" data-testid="import-error">{{ importError() }}</span>
      }
    </div>
    <div class="bar">
      <label>Status
        <select data-testid="filter-status" (change)="filter.set(asFilter(text($event)))">
          <option value="all">All</option>
          <option value="running">Running</option>
          <option value="finished">Finished</option>
          <option value="failed">Failed</option>
        </select>
      </label>
      <label>Sort by
        <select data-testid="sort-key" (change)="sortKey.set(asKey(text($event)))">
          <option value="startTime">Start time</option>
          <option value="status">Status</option>
          <option value="name">Name</option>
        </select>
      </label>
      <button type="button" data-testid="sort-direction" (click)="toggleDirection()">
        {{ direction() === 'desc' ? 'Descending' : 'Ascending' }}
      </button>
    </div>
    <table class="runs" data-testid="run-list">
      <thead>
        <tr><th>ID</th><th>Status</th><th>Name</th><th>Duration (s)</th><th>Machines</th><th>Consumption (Wh)</th><th>Mode</th></tr>
      </thead>
      <tbody>
        @for (r of shown(); track r.simulationId) {
          <tr data-testid="run-row" class="clickable" tabindex="0" [attr.data-id]="r.simulationId" [attr.data-status]="status(r)"
              (click)="open(r)" (keydown.enter)="open(r)">
            <td data-testid="run-id">{{ r.simulationId }}</td>
            <td><span class="status" [class]="'status ' + status(r)" data-testid="run-status">{{ status(r) }}</span></td>
            <td data-testid="run-name">{{ r.name }}</td>
            <td data-testid="run-duration">{{ r.duration }}</td>
            <td data-testid="run-machines">{{ r.countMachines }}</td>
            <td data-testid="run-consumption">{{ r.totalConsumption }}</td>
            <td data-testid="run-mode">{{ r.fullSimulation ? 'full' : 'partial' }}</td>
          </tr>
        } @empty {
          <tr><td colspan="7" class="empty" data-testid="run-empty">No runs</td></tr>
        }
      </tbody>
    </table>
  `,
  styles: [
    `
      .form { background: #fff; border: 1px solid #ccc; border-radius: 8px; padding: 8px 16px 16px; max-width: 900px; }
      .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 12px 16px; }
      label { display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: #444; }
      input[type=text], input[type=number], select { font: inherit; padding: 6px 8px; border: 1px solid #bbb; border-radius: 4px; }
      .checks, .machines { display: flex; flex-wrap: wrap; gap: 8px 20px; margin-top: 12px; }
      .machines { border: 1px solid #ddd; border-radius: 6px; padding: 8px 12px; }
      label.check { flex-direction: row; align-items: center; gap: 6px; font-size: 14px; color: #222; }
      .error { color: #b71c1c; background: #ffebee; border: 1px solid #ef9a9a; border-radius: 4px; padding: 8px 12px; margin: 12px 0 0; }
      .estimate { margin: 12px 0 0; color: #333; }
      .long { margin: 6px 0 0; color: #8d4a00; background: #fff3e0; border: 1px solid #ffcc80; border-radius: 4px; padding: 6px 12px; }
      .start { margin-top: 14px; font: inherit; padding: 8px 24px; border: 0; border-radius: 4px; background: #1565c0; color: #fff; cursor: pointer; }
      .import { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }
      .import button { font: inherit; padding: 6px 12px; cursor: pointer; }
      .error.inline { margin: 0; }
      .bar { display: flex; align-items: flex-end; gap: 16px; margin-bottom: 10px; }
      .bar button { font: inherit; padding: 6px 12px; cursor: pointer; }
      .runs { border-collapse: collapse; min-width: 720px; background: #fff; }
      .runs th, .runs td { border: 1px solid #ddd; padding: 6px 12px; text-align: left; }
      .runs th { background: #f5f5f5; font-size: 13px; }
      .clickable { cursor: pointer; }
      .clickable:hover { background: #f0f4ff; }
      .empty { color: #777; text-align: center; }
      .status { padding: 2px 8px; border-radius: 10px; font-size: 13px; }
      .status.running { background: #e3f2fd; color: #0d47a1; }
      .status.finished { background: #e8f5e9; color: #1b5e20; }
      .status.failed { background: #ffebee; color: #b71c1c; }
    `,
  ],
})
export class SimulationOverviewComponent {
  private readonly data = inject(SimulationDataService);
  private readonly dialog = inject(MatDialog);

  readonly speeds = SPEED_PRESETS;
  readonly machineOptions = MACHINE_OPTIONS;

  readonly runs = toSignal(this.data.runs$, { initialValue: [] as SimulationSummary[] });
  readonly form = signal<RunForm>(defaultForm(0));
  /** The name the user typed; null shows the default "Simulation n" (I-11). */
  readonly nameOverride = signal<string | null>(null);
  readonly name = computed(() => this.nameOverride() ?? `Simulation ${this.runs().length + 1}`);
  readonly error = signal<string | null>(null);
  /** The estimate of SIM-2 for the form as it is now; null while there is nothing to estimate. */
  readonly estimate = computed(() => estimateRun({ ...this.form(), name: this.name() }));
  readonly importError = signal<string | null>(null);

  readonly filter = signal<StatusFilter>('all');
  readonly sortKey = signal<SortKey>('startTime');
  readonly direction = signal<SortDirection>('desc');
  readonly shown = computed(() => sortRuns(filterRuns(this.runs(), this.filter()), this.sortKey(), this.direction()));

  constructor() {
    this.data.connect();
  }

  status(run: SimulationSummary): string {
    return statusOf(run);
  }

  open(run: SimulationSummary): void {
    RunDetailsDialogComponent.open(this.dialog, run.simulationId);
  }

  patch(change: Partial<RunForm>): void {
    this.form.update((f) => ({ ...f, ...change }));
  }

  toggleMachine(key: string, on: boolean): void {
    this.form.update((f) => ({ ...f, machines: on ? [...f.machines.filter((k) => k !== key), key] : f.machines.filter((k) => k !== key) }));
  }

  toggleDirection(): void {
    this.direction.update((d) => (d === 'desc' ? 'asc' : 'desc'));
  }

  start(event: Event): void {
    event.preventDefault();
    const form: RunForm = { ...this.form(), name: this.name() };
    const problem = validateForm(form);
    this.error.set(problem);
    if (problem) {
      return;
    }
    this.data.create(toRequest(form)).subscribe({
      next: () => this.nameOverride.set(null),
      error: (e) => this.error.set(e?.error?.message ?? 'The run could not be started.'),
    });
  }

  /** Starts a run from a configuration file (SIM-9); a refused file starts nothing and shows its reason. */
  async importFile(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = ''; // the same file can be chosen again
    if (!file) {
      return;
    }
    const result = parseImport(await file.text());
    if (result.error !== undefined) {
      this.importError.set(`${file.name}: ${result.error}`);
      return;
    }
    this.importError.set(null);
    this.data.create(result.request).subscribe({
      error: (e) => this.importError.set(e?.error?.message ?? 'The run could not be started.'),
    });
  }

  fmt = formatEstimate;

  show(value: number | null): string {
    return value === null ? '' : String(value);
  }

  text(event: Event): string {
    return (event.target as HTMLInputElement | HTMLSelectElement).value;
  }

  num(event: Event): number | null {
    const raw = this.text(event).trim();
    const value = raw === '' ? NaN : Number(raw);
    return Number.isNaN(value) ? null : value;
  }

  checked(event: Event): boolean {
    return (event.target as HTMLInputElement).checked;
  }

  asFilter(value: string): StatusFilter {
    return value === 'running' || value === 'finished' || value === 'failed' ? value : 'all';
  }

  asKey(value: string): SortKey {
    return value === 'status' || value === 'name' ? value : 'startTime';
  }
}
