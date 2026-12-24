import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { ErrorStateMatcher } from '@angular/material/core';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS, MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { combineLatest, finalize, map, Observable } from 'rxjs';

import { LiveConnectionService } from '../live/live-connection.service';
import { activeRun } from '../live/run.model';
import { MACHINE_NAMES } from '../live/twin.model';
import { RunProgressComponent } from './run-progress.component';
import { SimulationApiService } from './simulation-api.service';
import { formatClock, SimulationFormService } from './simulation-form.service';

/** Shows what is wrong as soon as it is wrong, not only after the field is left. */
class ShowAtOnce implements ErrorStateMatcher {
  isErrorState(control: AbstractControl | null): boolean {
    return !!control?.invalid;
  }
}

/** The view that sets the parameters of a run, starts and stops it and follows it. */
@Component({
  selector: 'app-simulation',
  standalone: true,
  imports: [
    AsyncPipe,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    RunProgressComponent,
  ],
  providers: [
    { provide: ErrorStateMatcher, useClass: ShowAtOnce },
    // The room below a field grows with its message, which would otherwise run into what follows.
    { provide: MAT_FORM_FIELD_DEFAULT_OPTIONS, useValue: { subscriptSizing: 'dynamic' } },
  ],
  templateUrl: './simulation.component.html',
  styleUrl: './simulation.component.css',
})
export class SimulationComponent {
  private readonly connection = inject(LiveConnectionService);
  private readonly api = inject(SimulationApiService);
  readonly values = inject(SimulationFormService);
  readonly form = this.values.form;
  readonly machines = MACHINE_NAMES;

  readonly view$ = combineLatest({ state: this.connection.state$, run: this.connection.run$ }).pipe(
    map(({ state, run }) => ({
      lost: state === 'lost',
      // Null until the backend has said whether a run is active.
      known: run !== null,
      active: activeRun(run),
    })),
  );

  /** A start or stop that has not been answered yet. */
  pending = false;
  /** Why the last start or stop failed. */
  failure = '';

  durationText(): string {
    const minutes = this.values.durationMinutes();
    return minutes === null ? '—' : `${minutes} min`;
  }

  realDurationText(): string {
    const seconds = this.values.realDurationSeconds();
    return seconds === null ? '—' : formatClock(seconds);
  }

  start(): void {
    const parameters = this.values.parameters();
    if (parameters) {
      this.send(() => this.api.start(parameters));
    }
  }

  stop(): void {
    this.send(() => this.api.stop());
  }

  private send(request: () => Observable<unknown>): void {
    if (this.pending) {
      return;
    }
    this.pending = true;
    this.failure = '';
    // Not given up when the view is left: that would cancel the request.
    request()
      .pipe(finalize(() => (this.pending = false)))
      .subscribe({ error: (failure) => (this.failure = this.api.failureMessage(failure)) });
  }
}
