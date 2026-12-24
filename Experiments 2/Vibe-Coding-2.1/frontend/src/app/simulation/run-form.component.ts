import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { filter, take } from 'rxjs';

import { LiveDataService } from '../core/live-data.service';
import { Simulation } from '../core/models';
import { estimateRun, formatTime } from './run-estimate';
import { RunForm, SLOTS, SPEED_PRESETS, defaultForm, problemOf, requestOf, suggestedName } from './run-form';

/** The form for a new run (SRS SIM-1, SIM-3, Table 3.3). */
@Component({
  selector: 'app-run-form',
  standalone: true,
  imports: [FormsModule, MatButtonModule, MatCardModule, MatCheckboxModule, MatFormFieldModule, MatInputModule,
    MatRadioModule, MatSelectModule],
  template: `
    <mat-card>
      <form novalidate (ngSubmit)="start()" aria-label="New run">
        <div class="fields">
          <mat-form-field class="name">
            <mat-label>Name</mat-label>
            <input matInput name="simulationName" [(ngModel)]="form.simulationName">
          </mat-form-field>
          <mat-form-field>
            <mat-label>Speed</mat-label>
            <mat-select name="simulationSpeed" [(ngModel)]="form.simulationSpeed">
              @for (speed of speeds; track speed) {
                <mat-option [value]="speed">{{ speed }} ×</mat-option>
              }
            </mat-select>
          </mat-form-field>
          <mat-form-field>
            <mat-label>Order</mat-label>
            <mat-select name="packageOrder" [(ngModel)]="form.packageOrder">
              <mat-option value="COLOR_SORTED">COLOR_SORTED</mat-option>
              <mat-option value="RANDOM">RANDOM</mat-option>
            </mat-select>
          </mat-form-field>
        </div>

        <fieldset>
          <legend>Mode and machines</legend>
          <mat-radio-group name="allMachines" [(ngModel)]="form.allMachines" aria-label="Mode">
            <mat-radio-button [value]="false">Partial run</mat-radio-button>
            <mat-radio-button [value]="true">Full run</mat-radio-button>
          </mat-radio-group>
          <div class="slots">
            @for (slot of slots; track slot.key) {
              <mat-checkbox [name]="slot.key" [attr.data-slot]="slot.key" [disabled]="form.allMachines"
                            [(ngModel)]="form.machines[slot.key]">{{ slot.label }}</mat-checkbox>
            }
          </div>
        </fieldset>

        <div class="fields">
          <mat-form-field>
            <mat-label>Red workpieces</mat-label>
            <input matInput type="number" min="0" name="redPackagesCount" [(ngModel)]="form.redPackagesCount">
          </mat-form-field>
          <mat-form-field>
            <mat-label>Blue workpieces</mat-label>
            <input matInput type="number" min="0" name="bluePackagesCount" [(ngModel)]="form.bluePackagesCount">
          </mat-form-field>
          <mat-form-field>
            <mat-label>Error chance (%)</mat-label>
            <input matInput type="number" min="0" max="100" name="errorChancePercent"
                   [(ngModel)]="form.errorChancePercent">
          </mat-form-field>
          <mat-form-field>
            <mat-label>Non-recoverable share (%)</mat-label>
            <input matInput type="number" min="0" max="100" name="nonRecoverableErrorChancePercent"
                   [(ngModel)]="form.nonRecoverableErrorChancePercent">
          </mat-form-field>
          <mat-form-field>
            <mat-label>Retries per workpiece</mat-label>
            <input matInput type="number" min="0" name="maxRetriesPerPackage" [(ngModel)]="form.maxRetriesPerPackage">
          </mat-form-field>
          <mat-form-field>
            <mat-label>Recovery time (s)</mat-label>
            <input matInput type="number" min="0" name="errorRecoveryTimeSec" [(ngModel)]="form.errorRecoveryTimeSec">
          </mat-form-field>
          <mat-form-field>
            <mat-label>Seed (0 draws one)</mat-label>
            <input matInput type="number" min="0" name="randomSeed" [(ngModel)]="form.randomSeed">
          </mat-form-field>
          <mat-checkbox name="verboseLog" [(ngModel)]="form.verboseLog">Verbose log</mat-checkbox>
        </div>

        @if (estimate; as estimated) {
          <p class="estimate" data-field="estimate">
            Estimated time: <strong data-field="plant">{{ time(estimated.plantMs) }}</strong> plant,
            <strong data-field="real">{{ time(estimated.realMs) }}</strong> real
          </p>
          @if (estimated.tooLong) {
            <p class="long" data-field="long" role="status">
              This run is estimated to take more than 10 minutes of real time.
            </p>
          }
        }
        @if (problem) {
          <p class="problem" role="alert">{{ problem }}</p>
        }
        <div class="actions">
          <button mat-flat-button color="primary" type="submit" [disabled]="starting">Start run</button>
          <button mat-button type="button" (click)="reset()">Reset</button>
        </div>
      </form>
    </mat-card>
  `,
  styles: [`
    mat-card { padding: 16px; }
    .fields { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 0 16px;
      align-items: center; }
    .name { grid-column: span 2; }
    fieldset { border: 1px solid #ddd; border-radius: 4px; margin: 0 0 16px; }
    .slots { display: flex; flex-wrap: wrap; gap: 0 16px; }
    .problem { color: #c62828; margin: 0 0 12px; }
    .estimate { margin: 0 0 8px; }
    .long { color: #b26a00; font-weight: 500; margin: 0 0 12px; }
    .actions { display: flex; gap: 8px; }
  `]
})
export class RunFormComponent {
  private readonly http = inject(HttpClient);
  private readonly live = inject(LiveDataService);

  readonly speeds = SPEED_PRESETS;
  readonly slots = SLOTS;

  /** The name the form suggested last; the user's own name is never replaced. */
  private suggestion = '';
  private runCount = 0;

  form: RunForm = defaultForm(this.suggestion);
  problem: string | null = null;
  starting = false;

  constructor() {
    this.live.runs$.pipe(takeUntilDestroyed()).subscribe(runs => (this.runCount = runs?.length ?? 0));
    // The number of runs counts as it is when the form is opened, which may be before it is known (I-11).
    this.live.runs$.pipe(filter(runs => runs !== null), take(1), takeUntilDestroyed())
      .subscribe(() => this.suggestName());
  }

  /** The estimate for the values as they are now, so it follows every edit. */
  get estimate() {
    return estimateRun(this.form);
  }

  readonly time = formatTime;

  reset(): void {
    this.suggestion = suggestedName(this.runCount);
    this.form = defaultForm(this.suggestion);
    this.problem = null;
  }

  start(): void {
    this.problem = problemOf(this.form);
    if (this.problem || this.starting) {
      return;
    }
    this.starting = true;
    this.http.post<Simulation>('/api/simulations', requestOf(this.form)).subscribe({
      next: run => {
        this.starting = false;
        this.live.addRun(run);
        this.suggestName();
      },
      error: (error: HttpErrorResponse) => {
        this.starting = false;
        this.problem = error.error?.message ?? 'The run could not be started: the backend did not answer.';
      }
    });
  }

  /** Suggests the next name, if the field still holds the previous suggestion. */
  private suggestName(): void {
    const untouched = this.form.simulationName === this.suggestion;
    this.suggestion = suggestedName(this.runCount);
    if (untouched) {
      this.form.simulationName = this.suggestion;
    }
  }
}
