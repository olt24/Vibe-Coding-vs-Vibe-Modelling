import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Observable, map, startWith } from 'rxjs';

import { LiveConnection } from '../live/live-connection.service';
import { MACHINES } from '../live/live.model';
import { formatClock, realDurationSeconds } from './durations';
import { RunProgressComponent } from './run-progress.component';
import { SimulationApi, failureMessage } from './simulation-api.service';
import { FIELDS, LONGEST_DURATION_MINUTES, SimulationFormService, allowed } from './simulation-form.service';

/** An invalid value is shown as soon as it is there, not only after its field has been left. */
class ShowAtOnce implements ErrorStateMatcher {
  isErrorState(control: FormControl | null): boolean {
    return !!control?.invalid;
  }
}

/** What came of the user's last request. */
interface Outcome {
  failed: boolean;
  text: string;
  /** The run that the message says was stopped. */
  stoppedRun?: number;
}

const NONE = '–';

/** Setting the parameters of a run, starting and stopping it, and following the active one. */
@Component({
  selector: 'app-simulation',
  standalone: true,
  imports: [
    AsyncPipe,
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    RunProgressComponent,
  ],
  providers: [{ provide: ErrorStateMatcher, useClass: ShowAtOnce }],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>Simulation</h1>
    <p>Set the parameters of a run, start it and follow it.</p>
    <!-- Read before anything is started (PLAN.md I-20, SRS USE-1). -->
    <p class="hint">
      <i class="fa fa-info-circle" aria-hidden="true"></i>
      With the default parameters a run takes 75 minutes. You can stop a run at any time, and its results are kept.
    </p>

    @if ((connection.status$ | async) === 'lost') {
      <p class="lost" role="status">
        <i class="fa fa-exclamation-triangle" aria-hidden="true"></i>
        Connection to the backend lost. What is shown about runs may be out of date. Reconnecting…
      </p>
    }

    <div class="columns">
      <mat-card>
        <mat-card-content>
          <form [formGroup]="form" (ngSubmit)="start()" novalidate>
            <fieldset>
              <legend>Simulated duration T</legend>
              <div class="row">
                @for (part of durationParts; track part.name) {
                  <mat-form-field>
                    <mat-label>{{ part.label }}</mat-label>
                    <input matInput type="number" inputmode="numeric" [formControlName]="part.name" [name]="part.name"
                           [min]="part.rule.min" [max]="part.rule.max" step="1" />
                    <mat-error>{{ part.allowed }}</mat-error>
                  </mat-form-field>
                }
              </div>
              @if (form.hasError('totalDuration')) {
                <p class="error total-error" role="alert">
                  Together, T must be from 1 to {{ longestMinutes }} minutes (365 days).
                </p>
              }
            </fieldset>

            <fieldset>
              <legend>Speed and packages</legend>
              <div class="row">
                <mat-form-field>
                  <mat-label>Speed multiplier s</mat-label>
                  <input matInput type="number" inputmode="numeric" formControlName="speed" name="speed" min="1" max="500"
                         step="1" />
                  <mat-error>{{ speedAllowed }}</mat-error>
                </mat-form-field>
                <mat-form-field>
                  <mat-label>Package interval g (min)</mat-label>
                  <input matInput type="number" inputmode="decimal" formControlName="interval" name="interval" min="1" max="5"
                         step="0.1" />
                  <mat-error>{{ intervalAllowed }}</mat-error>
                </mat-form-field>
              </div>
            </fieldset>

            <fieldset formGroupName="multipliers">
              <legend>Machine speed multipliers m</legend>
              <div class="row machines">
                @for (machine of machines; track machine) {
                  <mat-form-field>
                    <mat-label>{{ machine }}</mat-label>
                    <input matInput type="number" inputmode="decimal" [formControlName]="machine" [name]="machine" min="0.5"
                           max="2" step="0.1" />
                    <mat-error>{{ multiplierAllowed }}</mat-error>
                  </mat-form-field>
                }
              </div>
            </fieldset>

            @if (durations$ | async; as durations) {
              <p class="durations">
                <span data-field="simulated-duration">T = {{ durations.simulated }} min</span>
                <span data-field="real-duration">Real duration T ÷ s: {{ durations.real }}</span>
              </p>
            }

            <div class="actions">
              <button mat-flat-button color="primary" type="submit" class="start"
                      [disabled]="form.invalid || starting()">
                <i class="fa fa-play" aria-hidden="true"></i> Start run
              </button>
              <button mat-stroked-button type="button" class="stop" (click)="stop()"
                      [disabled]="stopping() || !(connection.run$ | async)?.running">
                <i class="fa fa-stop" aria-hidden="true"></i> Stop run
              </button>
              <button mat-button type="button" class="restore" (click)="restoreDefaults()">
                <i class="fa fa-undo" aria-hidden="true"></i> Restore defaults
              </button>
            </div>

            @if (outcome(); as result) {
              <p class="outcome" [class.error]="result.failed" [attr.role]="result.failed ? 'alert' : 'status'">
                {{ result.text }}
              </p>
            }
          </form>
        </mat-card-content>
      </mat-card>

      @if (connection.run$ | async; as run) {
        @if (run.running) {
          <mat-card class="progress" [class.stale]="(connection.status$ | async) === 'lost'">
            <mat-card-content>
              <app-run-progress [run]="run" />
            </mat-card-content>
          </mat-card>
        } @else if (run.runId !== null) {
          <mat-card class="ended">
            <mat-card-content>
              <p>Run {{ run.runId }} has ended and its results are stored.</p>
            </mat-card-content>
          </mat-card>
        }
      }
    </div>
  `,
  styles: `
    h1 { margin: 0 0 4px; }
    .hint { max-width: 736px; padding: 8px 12px; border-radius: 4px; background: #e8eaf6; color: #1a237e; }
    .lost { padding: 8px 12px; border-radius: 4px; background: #fff3e0; color: #8d3c00; border: 1px solid #ef6c00; }
    .columns { display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start; }
    .columns > mat-card:first-child { flex: 2 1 320px; max-width: 760px; }
    .columns > mat-card + mat-card { flex: 1 1 280px; max-width: 420px; }
    fieldset { border: 0; margin: 0 0 8px; padding: 0; }
    legend { font-weight: 500; margin-bottom: 8px; }
    /* Wide enough for the longest label; a narrow window gets one field per line. */
    .row { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 0 12px; }
    .row.machines { grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); }
    /* Room for an error message of two lines without moving the fields below. */
    mat-form-field { margin-bottom: 12px; }
    .durations { display: flex; flex-wrap: wrap; gap: 4px 24px; font-variant-numeric: tabular-nums; }
    .actions { display: flex; flex-wrap: wrap; gap: 12px; }
    .error { color: #b3261e; }
    .stale { opacity: 0.6; }
  `,
})
export class SimulationComponent {
  readonly connection = inject(LiveConnection);
  private readonly api = inject(SimulationApi);
  private readonly service = inject(SimulationFormService);

  readonly form = this.service.form;
  readonly machines = MACHINES;
  readonly longestMinutes = LONGEST_DURATION_MINUTES;
  readonly durationParts = (['days', 'hours', 'minutes'] as const).map((name) => ({
    name,
    label: name.charAt(0).toUpperCase() + name.slice(1),
    rule: FIELDS[name],
    allowed: allowed(FIELDS[name]),
  }));
  readonly speedAllowed = allowed(FIELDS.speed);
  readonly intervalAllowed = allowed(FIELDS.interval);
  readonly multiplierAllowed = allowed(FIELDS.multiplier);

  /** T in minutes and the real duration, following the values as they change. */
  readonly durations$: Observable<{ simulated: string; real: string }> = this.form.valueChanges.pipe(
    startWith(null),
    map(() => {
      const minutes = this.service.durationMinutes();
      const speed = this.service.speed();
      return {
        simulated: minutes === null ? NONE : String(minutes),
        real: minutes === null || speed === null ? NONE : formatClock(realDurationSeconds(minutes, speed)),
      };
    }),
  );

  readonly starting = signal(false);
  readonly stopping = signal(false);
  readonly outcome = signal<Outcome | null>(null);

  constructor() {
    // The end of a run can make a message untrue, such as the one that it is still active.
    this.connection.runEnded$.pipe(takeUntilDestroyed()).subscribe((runId) => {
      if (this.outcome()?.stoppedRun !== runId) {
        this.outcome.set(null);
      }
    });
  }

  restoreDefaults(): void {
    this.service.restoreDefaults();
  }

  start(): void {
    // A press of Enter submits the form even while the button is disabled.
    if (this.form.invalid || this.starting()) {
      return;
    }
    this.request(this.starting, this.api.start(this.service.parameters()), (runId) => ({
      text: `Run ${runId} started.`,
    }));
  }

  stop(): void {
    this.request(this.stopping, this.api.stop(), (runId) => ({ text: `Run ${runId} stopped.`, stoppedRun: runId }));
  }

  private request(
    pending: ReturnType<typeof signal<boolean>>,
    answer: Observable<number>,
    success: (runId: number) => Omit<Outcome, 'failed'>,
  ): void {
    pending.set(true);
    this.outcome.set(null);
    answer.subscribe({
      next: (runId) => {
        pending.set(false);
        this.outcome.set({ failed: false, ...success(runId) });
      },
      error: (error) => {
        pending.set(false);
        this.outcome.set({ failed: true, text: failureMessage(error) });
      },
    });
  }
}
