import { ChangeDetectionStrategy, Component, DestroyRef, Input, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { Router } from '@angular/router';

import { MACHINES, RunParameters } from '../live/live.model';
import { failureMessage } from '../simulation/simulation-api.service';
import { SimulationFormService } from '../simulation/simulation-form.service';
import { twoDecimals } from './run-format';
import { RunsApi } from './runs-api.service';
import { Goal, RunDetails, Suggestion } from './runs.model';

/** The key of the package interval among the values that can be kept; the others are machine names. */
const INTERVAL = 'g';

/** The goals in the words of SRS OPT-1, in its order. */
const GOALS: readonly { goal: Goal; label: string }[] = [
  { goal: 'MAX_PACKAGES_PER_HOUR', label: 'Most packages per hour' },
  { goal: 'MIN_ENERGY_PER_HOUR', label: 'Least energy per hour' },
  { goal: 'MIN_ENERGY_PER_PACKAGE', label: 'Least energy per package' },
];

/** The parameters a suggestion can change (PLAN.md I-21); T and the speed are the run's. */
const PARAMETERS: readonly { key: string; label: string; value: (parameters: RunParameters) => number }[] = [
  { key: INTERVAL, label: 'Package interval g (min)', value: (parameters) => parameters.packageGenerationInterval },
  ...MACHINES.map((machine) => ({
    key: machine,
    label: machine,
    value: (parameters: RunParameters) => parameters.machinePowerMultipliers[machine],
  })),
];

/** An answer with what its request was made of, so that what is shown belongs together. */
interface Answer {
  suggestions: Suggestion[];
  /** The values the request kept; the checkboxes may have changed since. */
  kept: ReadonlySet<string>;
  /** The run's parameters. */
  current: RunParameters;
}

/**
 * Parameter suggestions for a run (SRS OPT-1, OPT-2, OPT-4 and OPT-5): what to keep, the request, and
 * for each goal what would change. It sends nothing but the request the user asks for.
 */
@Component({
  selector: 'app-run-optimization',
  standalone: true,
  imports: [MatButtonModule, MatCardModule, MatCheckboxModule, MatRadioModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <mat-card class="optimization">
      <mat-card-content>
        <h2>Parameter suggestions</h2>
        <p>
          Random parameter sets with this run's duration and speed, each predicted from the stored runs most like it.
        </p>

        <fieldset>
          <legend>Keep at this run's values</legend>
          <div class="keep">
            @for (parameter of parameters; track parameter.key) {
              <mat-checkbox [attr.data-keep]="parameter.key" [checked]="ticked().has(parameter.key)"
                            (change)="tick(parameter.key, $event.checked)">
                {{ parameter.key === intervalKey ? 'Package interval g' : parameter.label }}
              </mat-checkbox>
            }
          </div>
        </fieldset>

        <button mat-flat-button color="primary" type="button" class="request" [disabled]="pending()"
                (click)="request()">
          <i class="fa fa-magic" aria-hidden="true"></i> Suggest parameters
        </button>
        @if (pending()) {
          <p class="computing" role="status">
            <i class="fa fa-spinner fa-spin" aria-hidden="true"></i> Computing suggestions…
          </p>
        }
        @if (failure(); as message) {
          <p class="failed" role="alert">{{ message }}</p>
        }

        @if (shown(); as view) {
          <mat-radio-group class="goals" aria-label="Goal" [value]="goal()" (change)="goal.set($event.value)">
            @for (choice of goals; track choice.goal) {
              <mat-radio-button [value]="choice.goal" [attr.data-goal]="choice.goal">{{ choice.label }}</mat-radio-button>
            }
          </mat-radio-group>

          <div class="suggestion" [attr.data-shown]="view.suggestion.goal">
            @if (view.rows.length) {
              <table>
                <thead>
                  <tr><th scope="col">Parameter</th><th scope="col">This run</th><th scope="col">Suggested</th></tr>
                </thead>
                <tbody>
                  @for (row of view.rows; track row.key) {
                    <tr [attr.data-parameter]="row.key">
                      <th scope="row">{{ row.label }}</th>
                      <td class="current">{{ row.current }}</td>
                      <td class="suggested" [class.changed]="row.suggested !== row.current">{{ row.suggested }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            } @else {
              <p class="all-kept">Every parameter was kept, so there is nothing to change.</p>
            }

            <h3>Predicted</h3>
            <dl>
              @for (figure of view.predictions; track figure.field) {
                <div>
                  <dt>{{ figure.label }}</dt>
                  <dd [attr.data-prediction]="figure.field">{{ figure.value }}</dd>
                </div>
              }
            </dl>
            @if (view.suggestion.predictions.packagesPerHour === 0) {
              <p class="no-packages" role="alert">
                <i class="fa fa-exclamation-triangle" aria-hidden="true"></i>
                No packages are predicted: the stored runs most like this suggestion have no results or made no
                packages, so these predictions say little.
              </p>
            }

            <button mat-stroked-button type="button" class="use" (click)="use(view.suggestion)">
              <i class="fa fa-arrow-right" aria-hidden="true"></i> Use these parameters
            </button>
            <p class="hint">This fills the form of the simulation view with the whole set. It starts nothing.</p>
          </div>
        }
      </mat-card-content>
    </mat-card>
  `,
  styles: `
    :host { display: block; margin-top: 16px; }
    mat-card { max-width: 560px; }
    h2 { margin: 0 0 8px; font-size: 16px; font-weight: 500; }
    h3 { margin: 16px 0 4px; font-size: 14px; font-weight: 500; }
    fieldset { border: 0; margin: 0 0 8px; padding: 0; }
    legend { font-weight: 500; padding: 0; }
    .keep { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); }
    .computing, .hint { color: rgba(0, 0, 0, 0.6); }
    .hint { margin: 4px 0 0; font-size: 12px; }
    .failed { color: #b3261e; }
    .goals { display: flex; flex-wrap: wrap; gap: 0 12px; margin-top: 16px; }
    table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
    th, td { padding: 4px 4px; border-bottom: 1px solid #e0e0e0; text-align: right; font-weight: 400; }
    thead th { font-weight: 500; }
    th:first-child { text-align: left; overflow-wrap: anywhere; }
    td.changed { font-weight: 700; }
    dl { margin: 0 0 12px; font-variant-numeric: tabular-nums; }
    dl div { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 16px; line-height: 1.8;
      border-bottom: 1px solid #e0e0e0; }
    dt { color: rgba(0, 0, 0, 0.6); }
    dd { margin: 0; text-align: right; }
    .no-packages { padding: 8px 12px; border-radius: 4px; background: #fff3e0; color: #8d3c00;
      border: 1px solid #ef6c00; }
  `,
})
export class RunOptimizationComponent {
  @Input({ required: true }) run!: RunDetails;

  private readonly api = inject(RunsApi);
  private readonly form = inject(SimulationFormService);
  private readonly router = inject(Router);
  private readonly destroyed = inject(DestroyRef);

  readonly parameters = PARAMETERS;
  readonly intervalKey = INTERVAL;
  readonly goals = GOALS;

  readonly ticked = signal<ReadonlySet<string>>(new Set());
  readonly pending = signal(false);
  readonly failure = signal<string | null>(null);
  private readonly answer = signal<Answer | null>(null);
  readonly goal = signal<Goal>(GOALS[0].goal);

  /** What is shown for the chosen goal; null until suggestions have arrived. */
  readonly shown = computed(() => {
    const answer = this.answer();
    const suggestion = answer?.suggestions.find((candidate) => candidate.goal === this.goal());
    if (!answer || !suggestion) {
      return null;
    }
    const { packagesPerHour, energyPerHourWh, energyPerPackageWh } = suggestion.predictions;
    return {
      suggestion,
      rows: PARAMETERS.filter((parameter) => !answer.kept.has(parameter.key)).map((parameter) => ({
        key: parameter.key,
        label: parameter.label,
        current: parameter.value(answer.current).toFixed(1),
        suggested: parameter.value(suggestion.parameters).toFixed(1),
      })),
      predictions: [
        { field: 'packages-per-hour', label: 'Packages per hour', value: twoDecimals(packagesPerHour) },
        { field: 'energy-per-hour', label: 'Energy per hour (Wh)', value: twoDecimals(energyPerHourWh) },
        { field: 'energy-per-package', label: 'Energy per package (Wh)', value: twoDecimals(energyPerPackageWh) },
      ],
    };
  });

  tick(key: string, ticked: boolean): void {
    const next = new Set(this.ticked());
    if (ticked) {
      next.add(key);
    } else {
      next.delete(key);
    }
    this.ticked.set(next);
  }

  request(): void {
    if (this.pending()) {
      return;
    }
    // Read now, and kept with the answer: the checkboxes may change while it is on its way.
    const kept = this.ticked();
    const current = this.run.parameters;
    this.pending.set(true);
    this.failure.set(null);
    this.api
      .optimize(this.run.id, {
        fixG: kept.has(INTERVAL),
        fixedMachines: MACHINES.filter((machine) => kept.has(machine)),
      })
      .pipe(takeUntilDestroyed(this.destroyed))
      .subscribe({
        next: ({ suggestions }) => {
          this.pending.set(false);
          this.answer.set({ suggestions, kept, current });
        },
        // What arrived before stays: it still belongs to what it kept.
        error: (error) => {
          this.pending.set(false);
          this.failure.set(failureMessage(error));
        },
      });
  }

  use(suggestion: Suggestion): void {
    this.form.use(suggestion.parameters);
    this.router.navigate(['/simulation']);
  }
}
