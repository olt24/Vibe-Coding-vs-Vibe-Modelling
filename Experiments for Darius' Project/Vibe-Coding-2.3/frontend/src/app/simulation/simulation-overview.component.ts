import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import { LiveDataService } from '../core/live-data.service';
import { SimulationSummary } from '../core/models';
import { Estimate, estimate, secondsText } from './estimate';
import { openRunDetails } from './run-details-dialog.component';
import { FormValues, SLOTS, SPEED_PRESETS, defaultForm, toRequest, validate } from './simulation-config';
import { SortDirection, SortKey, StatusFilter, filterRuns, modeLabel, sortRuns, statusLabel } from './simulation-list';

/** The new-run form and the list of all runs (SIM-1, SIM-3, SIM-4). */
@Component({
  selector: 'app-simulation-overview',
  standalone: true,
  imports: [FormsModule, MatButtonModule, MatDialogModule],
  template: `
    <h1 data-testid="view-title">Simulation</h1>

    <form class="config" (ngSubmit)="start()" data-testid="run-form" novalidate>
      <h2>New run</h2>
      <div class="grid">
        <label>Name
          <input name="name" data-testid="field-name" [(ngModel)]="form.name" (ngModelChange)="nameTouched = true" />
        </label>
        <label>Speed
          <select name="speed" data-testid="field-speed" [(ngModel)]="form.speed">
            @for (s of speeds; track s) {
              <option [ngValue]="s">{{ s }}</option>
            }
          </select>
        </label>
        <label>Error chance (%)
          <input name="error" type="number" data-testid="field-error" [(ngModel)]="form.errorChancePercent" />
        </label>
        <label>Non-recoverable share (%)
          <input name="nonRecoverable" type="number" data-testid="field-non-recoverable" [(ngModel)]="form.nonRecoverableErrorChancePercent" />
        </label>
        <label>Retries per workpiece
          <input name="retries" type="number" data-testid="field-retries" [(ngModel)]="form.maxRetriesPerPackage" />
        </label>
        <label>Recovery time (s)
          <input name="recovery" type="number" data-testid="field-recovery" [(ngModel)]="form.errorRecoveryTimeSec" />
        </label>
        <label>Red workpieces
          <input name="red" type="number" data-testid="field-red" [(ngModel)]="form.redPackagesCount" />
        </label>
        <label>Blue workpieces
          <input name="blue" type="number" data-testid="field-blue" [(ngModel)]="form.bluePackagesCount" />
        </label>
        <label>Order
          <select name="order" data-testid="field-order" [(ngModel)]="form.packageOrder">
            <option value="COLOR_SORTED">COLOR_SORTED</option>
            <option value="RANDOM">RANDOM</option>
          </select>
        </label>
        <label>Seed (0 draws a new one)
          <input name="seed" type="number" data-testid="field-seed" [(ngModel)]="form.randomSeed" />
        </label>
        <label class="inline">
          <input name="verbose" type="checkbox" data-testid="field-verbose" [(ngModel)]="form.verboseLog" /> Verbose log
        </label>
      </div>

      <fieldset>
        <legend>Machines</legend>
        <label class="inline">
          <input name="mode" type="radio" data-testid="mode-partial" [checked]="!form.full" (change)="form.full = false" /> Partial run
        </label>
        <label class="inline">
          <input name="mode" type="radio" data-testid="mode-full" [checked]="form.full" (change)="form.full = true" /> Full run
        </label>
        @if (!form.full) {
          <div class="machines" data-testid="machine-choices">
            @for (slot of slots; track slot.key) {
              <label class="inline">
                <input type="checkbox" [attr.data-testid]="'machine-' + slot.key" [name]="'m-' + slot.key"
                       [checked]="form.machines.includes(slot.key)" (change)="toggle(slot.key)" /> {{ slot.label }}
              </label>
            }
          </div>
        }
      </fieldset>

      @if (estimated(); as e) {
        <p data-testid="estimate">
          Estimated plant time <strong data-testid="estimate-plant">{{ time(e.plantMs) }}</strong>,
          real time <strong data-testid="estimate-real">{{ time(e.realMs) }}</strong>
          @if (e.long) {
            <span class="long" data-testid="estimate-long">
              <i class="fa fa-exclamation-triangle" aria-hidden="true"></i> More than 10 minutes
            </span>
          }
        </p>
      }
      @if (message) {
        <p class="message" role="alert" data-testid="form-message">{{ message }}</p>
      }
      <button mat-flat-button color="primary" type="submit" data-testid="start-button" [disabled]="starting">Start</button>
    </form>

    <div class="import">
      <button mat-stroked-button type="button" data-testid="import-button" (click)="picker.click()">Import configuration</button>
      <input #picker type="file" accept=".json,application/json" hidden data-testid="import-file" (change)="importFile(picker)" />
      @if (importMessage) {
        <p class="message" role="alert" data-testid="import-message">{{ importMessage }}</p>
      }
    </div>

    <h2>Runs</h2>
    <div class="controls">
      <label>Status
        <select data-testid="filter-status" [(ngModel)]="filter" name="filter" [ngModelOptions]="{ standalone: true }">
          <option value="all">all</option>
          <option value="running">running</option>
          <option value="finished">finished</option>
          <option value="failed">failed</option>
        </select>
      </label>
      <label>Sort by
        <select data-testid="sort-key" [(ngModel)]="sortKey" name="sortKey" [ngModelOptions]="{ standalone: true }">
          <option value="startTime">start time</option>
          <option value="status">status</option>
          <option value="name">name</option>
        </select>
      </label>
      <label>Direction
        <select data-testid="sort-direction" [(ngModel)]="direction" name="direction" [ngModelOptions]="{ standalone: true }">
          <option value="desc">descending</option>
          <option value="asc">ascending</option>
        </select>
      </label>
    </div>

    <table class="runs" data-testid="run-table">
      <thead>
        <tr><th>ID</th><th>Status</th><th>Name</th><th>Duration (s)</th><th>Machines</th><th>Consumption (Wh)</th><th>Mode</th></tr>
      </thead>
      <tbody>
        @for (run of shown(); track run.simulationId) {
          <tr data-testid="run-row" [attr.data-state]="run.state">
            <td data-testid="run-id">{{ run.simulationId }}</td>
            <td data-testid="run-status">{{ status(run) }}</td>
            <td data-testid="run-name">
              <button type="button" class="open" data-testid="run-open" (click)="open(run)">{{ run.name }}</button>
            </td>
            <td data-testid="run-duration">{{ run.duration }}</td>
            <td data-testid="run-machines">{{ run.countMachines }}</td>
            <td data-testid="run-consumption">{{ run.totalConsumption }}</td>
            <td data-testid="run-mode">{{ mode(run) }}</td>
          </tr>
        }
      </tbody>
    </table>
  `,
  styles: [
    `
      .long { color: #b45309; margin-left: 8px; font-weight: 500; }
      .import { margin-bottom: 16px; }
      .config { margin: 8px 0 24px; }
      .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px 16px; margin-bottom: 12px; }
      label { display: flex; flex-direction: column; gap: 4px; font-size: 0.9rem; }
      label.inline { flex-direction: row; align-items: center; gap: 6px; display: inline-flex; margin-right: 16px; }
      input[type='number'], input:not([type]), select { padding: 6px 8px; font: inherit; }
      fieldset { margin: 0 0 12px; padding: 8px 12px; }
      .machines { margin-top: 8px; }
      .message { color: #b3261e; font-weight: 500; }
      .controls { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 8px; }
      table.runs { border-collapse: collapse; width: 100%; }
      button.open { background: none; border: none; padding: 0; font: inherit; color: #1a56db; cursor: pointer; text-decoration: underline; }
      table.runs th, table.runs td { text-align: left; padding: 6px 10px; border-bottom: 1px solid #ddd; }
    `,
  ],
})
export class SimulationOverviewComponent implements OnInit, OnDestroy {
  private readonly live = inject(LiveDataService);
  private readonly dialog = inject(MatDialog);
  private subscription?: Subscription;

  readonly speeds = SPEED_PRESETS;
  readonly slots = SLOTS;

  form: FormValues = defaultForm(0);
  message: string | null = null;
  starting = false;
  importMessage: string | null = null;
  nameTouched = false;

  runs: SimulationSummary[] = [];
  filter: StatusFilter = 'all';
  sortKey: SortKey = 'startTime';
  direction: SortDirection = 'desc';

  ngOnInit(): void {
    this.subscription = this.live.simulations$.subscribe((runs) => {
      this.runs = runs;
      if (!this.nameTouched) {
        this.form.name = defaultForm(runs.length).name; // I-11: the name counts every run
      }
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  shown(): SimulationSummary[] {
    return sortRuns(filterRuns(this.runs, this.filter), this.sortKey, this.direction);
  }

  status(run: SimulationSummary): string {
    return statusLabel(run);
  }

  mode(run: SimulationSummary): string {
    return modeLabel(run);
  }

  open(run: SimulationSummary): void {
    openRunDetails(this.dialog, run.simulationId);
  }

  /** Starts a run from the picked file (SIM-9). */
  async importFile(picker: HTMLInputElement): Promise<void> {
    const file = picker.files?.[0];
    if (!file) {
      return;
    }
    this.importMessage = null;
    const content = await file.text();
    picker.value = ''; // so that picking the same file again is a change
    this.live.importSimulation(content).subscribe({
      error: (e) => (this.importMessage = `${file.name} was not imported: ${e?.error?.message ?? 'the request failed'}`),
    });
  }

  /** Recalculated while the user edits (SIM-2). */
  estimated(): Estimate | null {
    return estimate(this.form);
  }

  time(ms: number): string {
    return secondsText(ms);
  }

  toggle(key: string): void {
    this.form.machines = this.form.machines.includes(key)
      ? this.form.machines.filter((k) => k !== key)
      : [...this.form.machines, key];
  }

  start(): void {
    const problem = validate(this.form);
    this.message = problem;
    if (problem) {
      return;
    }
    this.starting = true;
    this.live.startSimulation(toRequest(this.form)).subscribe({
      next: () => {
        this.starting = false;
        this.nameTouched = false;
        this.form = defaultForm(this.live.simulations$.value.length);
      },
      error: (e) => {
        this.starting = false;
        this.message = e?.error?.message ?? 'The run could not be started.';
      },
    });
  }
}
