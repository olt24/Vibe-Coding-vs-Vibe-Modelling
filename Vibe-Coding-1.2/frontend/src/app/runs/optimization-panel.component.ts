import { ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, Input, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { Router } from '@angular/router';

import { MACHINES, MachineName } from '../live/live.model';
import { fillRunForm } from '../simulation/run-form';
import { RunFormService } from '../simulation/run-form.service';
import { RunParameters } from '../simulation/run.model';
import { RequestFailure } from '../simulation/simulation-api.service';
import { OptimizationApiService } from './optimization-api.service';
import { GOALS, Goal, KeptValues, Suggestion, Suggestions } from './optimization.model';
import { twoDecimals } from './run-text';
import { RunDetails } from './runs.model';

/** A value that a request may keep: g, or the m of a machine. */
type Value = 'g' | MachineName;

const VALUES: readonly Value[] = ['g', ...MACHINES];

/** A line of the comparison. */
interface Row {
  value: Value;
  label: string;
  current: string;
  suggested: string;
}

/** An answer, with what the request that brought it kept: the comparison follows that, not the ticks. */
interface Answer {
  kept: ReadonlySet<Value>;
  suggestions: Suggestions;
}

/**
 * Parameter suggestions for a stored run (SRS OPT-1, OPT-2, OPT-4, OPT-5). One request brings the
 * suggestions of all three goals; looking at another goal asks for nothing.
 */
@Component({
  selector: 'app-optimization-panel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatButtonModule, MatCheckboxModule, MatRadioModule],
  templateUrl: './optimization-panel.component.html',
  styleUrls: ['./runs.css', './optimization-panel.component.css']
})
export class OptimizationPanelComponent {
  private readonly api = inject(OptimizationApiService);
  private readonly form = inject(RunFormService).form;
  private readonly router = inject(Router);
  private readonly viewport = inject(ViewportScroller);
  private readonly destroyed = inject(DestroyRef);

  /** The run the suggestions are for. A view that shows another run makes a new panel. */
  @Input({ required: true }) run!: RunDetails;

  readonly values = VALUES;
  readonly goals = GOALS;
  readonly two = twoDecimals;

  /** What is ticked now. */
  readonly ticked = signal<ReadonlySet<Value>>(new Set());
  readonly pending = signal(false);
  readonly failure = signal<string | null>(null);
  readonly answer = signal<Answer | null>(null);
  readonly goal = signal<Goal>('MAX_PACKAGES_PER_HOUR');

  checkboxLabel(value: Value): string {
    return value === 'g' ? 'g' : `m of ${value}`;
  }

  tick(value: Value, checked: boolean): void {
    const ticked = new Set(this.ticked());
    if (checked) {
      ticked.add(value);
    } else {
      ticked.delete(value);
    }
    this.ticked.set(ticked);
  }

  request(): void {
    if (this.pending()) {
      return;
    }
    const kept = new Set(this.ticked());
    const body: KeptValues = { fixG: kept.has('g'), fixedMachines: MACHINES.filter((machine) => kept.has(machine)) };
    this.pending.set(true);
    // What an earlier request brought goes now, so that a failure never stands beside it.
    this.failure.set(null);
    this.answer.set(null);
    this.api.suggest(this.run.id, body).pipe(takeUntilDestroyed(this.destroyed)).subscribe({
      next: (suggestions) => {
        this.pending.set(false);
        this.answer.set({ kept, suggestions });
      },
      error: (failure: RequestFailure) => {
        this.pending.set(false);
        this.failure.set(failure.message);
      }
    });
  }

  suggestionOf(answer: Answer): Suggestion {
    return answer.suggestions.suggestions[this.goal()];
  }

  /** The selected goal's value of every parameter that the request did not keep (PLAN.md I-21). */
  rows(answer: Answer): Row[] {
    const suggested = this.suggestionOf(answer).parameters;
    return VALUES.filter((value) => !answer.kept.has(value)).map((value) => ({
      value,
      label: value === 'g' ? 'g (min)' : `m of ${value}`,
      current: oneDecimal(this.run.parameters, value),
      suggested: oneDecimal(suggested, value)
    }));
  }

  keptText(answer: Answer): string {
    const kept = VALUES.filter((value) => answer.kept.has(value)).map((value) => this.checkboxLabel(value));
    return kept.length === 0 ? 'Nothing was kept: every value could change.'
      : `Kept at the run's values: ${kept.join(', ')}.`;
  }

  /** Puts the selected suggestion into the run form and goes there. A run starts only from there (OPT-5). */
  use(answer: Answer): void {
    fillRunForm(this.form, this.suggestionOf(answer).parameters);
    // The router leaves the page scrolled as far down as the button was; the form is to be seen from its top.
    this.router.navigate(['/simulation']).then((went) => {
      if (went) {
        this.viewport.scrollToPosition([0, 0]);
      }
    });
  }
}

function oneDecimal(parameters: RunParameters, value: Value): string {
  return (value === 'g' ? parameters.packageGenerationInterval : parameters.machinePowerMultipliers[value])
    .toFixed(1);
}
