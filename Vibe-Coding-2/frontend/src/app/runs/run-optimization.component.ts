import { Component, DestroyRef, inject, Input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';

import { MACHINE_NAMES, MachineName } from '../live/twin.model';
import { SimulationApiService } from '../simulation/simulation-api.service';
import { SimulationFormService } from '../simulation/simulation-form.service';
import { FixedValues, OptimizationGoal, StoredRun, Suggestion } from './run-history.model';
import { twoDecimals } from './run-format';
import { RunsApiService } from './runs-api.service';

const GOALS: readonly { readonly goal: OptimizationGoal; readonly label: string }[] = [
  { goal: 'MAX_PACKAGES_PER_HOUR', label: 'Most packages per hour' },
  { goal: 'MIN_ENERGY_PER_HOUR', label: 'Least energy per hour' },
  { goal: 'MIN_ENERGY_PER_PACKAGE', label: 'Least energy per package' },
];

/** A parameter that was not kept, with both of its values. */
interface Row {
  /** `g` or the machine's name. */
  readonly key: string;
  readonly label: string;
  readonly current: string;
  readonly suggested: string;
}

/** An answer together with what was asked, which alone says which values were kept. */
interface Answer {
  readonly kept: FixedValues;
  readonly suggestions: readonly Suggestion[];
}

/**
 * Parameter suggestions for one stored run (SRS OPT-1, OPT-2, OPT-4, OPT-5). One
 * request answers all three goals, so choosing another only changes what is shown.
 * It lives as long as the view shows the same run.
 */
@Component({
  selector: 'app-run-optimization',
  standalone: true,
  imports: [MatButtonModule, MatCheckboxModule, MatRadioModule],
  templateUrl: './run-optimization.component.html',
  styleUrls: ['./runs.css', './run-optimization.component.css'],
})
export class RunOptimizationComponent {
  private readonly api = inject(RunsApiService);
  private readonly failures = inject(SimulationApiService);
  private readonly form = inject(SimulationFormService);
  private readonly router = inject(Router);
  private readonly destroyed = inject(DestroyRef);

  @Input({ required: true }) run!: StoredRun;

  readonly machines = MACHINE_NAMES;
  readonly goals = GOALS;
  readonly twoDecimals = twoDecimals;

  /** What the next request is to keep. */
  keepG = false;
  readonly keptMachines = new Set<MachineName>();

  goal: OptimizationGoal = 'MAX_PACKAGES_PER_HOUR';
  pending = false;
  /** Why the last request failed. */
  failure = '';
  answer: Answer | null = null;

  keepMachine(machine: MachineName, keep: boolean): void {
    if (keep) {
      this.keptMachines.add(machine);
    } else {
      this.keptMachines.delete(machine);
    }
  }

  request(): void {
    if (this.pending) {
      return;
    }
    const kept: FixedValues = {
      fixG: this.keepG,
      fixedMachines: this.machines.filter((machine) => this.keptMachines.has(machine)),
    };
    this.pending = true;
    this.failure = '';
    // Suggestions asked for earlier would pass for the answer to this request.
    this.answer = null;
    this.api
      .optimize(this.run.id, kept)
      // Nothing is changed by the request, so it can be given up with the view.
      .pipe(takeUntilDestroyed(this.destroyed), finalize(() => (this.pending = false)))
      .subscribe({
        next: ({ suggestions }) => (this.answer = { kept, suggestions }),
        error: (failure) => (this.failure = this.failures.failureMessage(failure)),
      });
  }

  /** @return the suggestion for the selected goal */
  selected(answer: Answer): Suggestion {
    return answer.suggestions.find((suggestion) => suggestion.goal === this.goal)!;
  }

  /** @return the parameters that were not kept (PLAN.md I-21), g first */
  rows(answer: Answer): Row[] {
    const current = this.run.parameters;
    const suggested = this.selected(answer).parameters;
    const row = (key: string, label: string, before: number, after: number): Row => ({
      key,
      label,
      current: before.toFixed(1),
      suggested: after.toFixed(1),
    });
    const machines = this.machines
      .filter((machine) => !answer.kept.fixedMachines.includes(machine))
      .map((machine) =>
        row(machine, `m of ${machine}`, current.machinePowerMultipliers[machine],
          suggested.machinePowerMultipliers[machine]),
      );
    return answer.kept.fixG
      ? machines
      : [
          row('g', 'Package generation interval g', current.packageGenerationInterval,
            suggested.packageGenerationInterval),
          ...machines,
        ];
  }

  /** @return the kept values in words */
  keptText(kept: FixedValues): string {
    const names = [...(kept.fixG ? ['g'] : []), ...kept.fixedMachines.map((machine) => `m of ${machine}`)];
    return names.length ? names.join(', ') : 'none';
  }

  /** Puts the selected suggestion into the form of the next run. Starting it is up to the user. */
  use(answer: Answer): void {
    this.form.use(this.selected(answer).parameters);
    void this.router.navigate(['/simulation']);
  }
}
