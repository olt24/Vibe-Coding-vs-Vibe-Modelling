import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Observable, pairwise } from 'rxjs';

import { LiveConnectionService } from '../live/live-connection.service';
import { MACHINES } from '../live/live.model';
import { RunFormService } from './run-form.service';
import { INVALID, createRunForm, realSeconds, runParameters, totalMinutes } from './run-form';
import { formatDuration, formatPercentage } from './run-format';
import { RequestFailure, SimulationApiService } from './simulation-api.service';

/**
 * Shows a problem as soon as an input has it, not only once it has been left: the form starts valid, so
 * an invalid value is always one that was just entered.
 */
class ShowAtOnce implements ErrorStateMatcher {
  isErrorState(control: AbstractControl | null): boolean {
    return control?.invalid ?? false;
  }
}

/** Sets the parameters of a run, starts and stops it and shows how far it has come. */
@Component({
  selector: 'app-simulation',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    AsyncPipe, ReactiveFormsModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatProgressBarModule
  ],
  providers: [{ provide: ErrorStateMatcher, useClass: ShowAtOnce }],
  templateUrl: './simulation.component.html',
  styleUrl: './simulation.component.css'
})
export class SimulationComponent {
  private readonly live = inject(LiveConnectionService);
  private readonly api = inject(SimulationApiService);

  readonly form = inject(RunFormService).form;
  readonly connection$ = this.live.connection$;
  readonly run$ = this.live.run$;
  readonly machines = MACHINES;
  readonly invalid = INVALID;
  readonly formatPercentage = formatPercentage;

  /** Whether a request of the button is under way. */
  readonly starting = signal(false);
  readonly stopping = signal(false);
  /** Why the last start or stop did not happen. */
  readonly failure = signal<RequestFailure | null>(null);

  constructor() {
    // A refusal over the active run is old news once that run is over. Other failures stay: a run
    // whose results could not be stored ends too, and its message must not vanish with it.
    this.run$.pipe(pairwise(), takeUntilDestroyed()).subscribe(([before, now]) => {
      if (before?.running && now && !now.running && this.failure()?.conflict) {
        this.failure.set(null);
      }
    });
  }

  get minutes(): number | null {
    return totalMinutes(this.form.controls.duration);
  }

  get realDuration(): string | null {
    const seconds = realSeconds(this.form);
    return seconds === null ? null : formatDuration(seconds);
  }

  /** Elapsed time is rounded down, so that it reaches the total only when the run has. */
  simulatedTime(seconds: number): string {
    return formatDuration(Math.floor(seconds));
  }

  /** Puts every parameter back to its default (SRS SIM-2). It sends nothing: a run is not touched. */
  restoreDefaults(): void {
    // The defaults are those a new form holds, written down in one place.
    this.form.reset(createRunForm().getRawValue());
  }

  start(): void {
    if (this.form.valid && !this.starting()) {
      this.send(this.api.start(runParameters(this.form)), this.starting);
    }
  }

  stop(): void {
    if (!this.stopping()) {
      this.send(this.api.stop(), this.stopping);
    }
  }

  /** What the request brings about arrives over the live connection, as it does for every other tab. */
  private send(request: Observable<unknown>, pending: ReturnType<typeof signal<boolean>>): void {
    this.failure.set(null);
    pending.set(true);
    request.subscribe({
      next: () => pending.set(false),
      error: (failure: RequestFailure) => {
        pending.set(false);
        this.failure.set(failure);
      }
    });
  }
}
