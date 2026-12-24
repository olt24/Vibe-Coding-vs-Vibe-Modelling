import { Component, Input } from '@angular/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';

import { ActiveRun } from '../live/run.model';
import { formatClock } from './simulation-form.service';

/** The progress of the active run (SIM-7). */
@Component({
  selector: 'app-run-progress',
  standalone: true,
  imports: [MatProgressBarModule],
  template: `
    <h2>Run {{ run.runId }}</h2>
    <mat-progress-bar mode="determinate" [value]="run.percentDone" aria-label="Simulated time done" />
    <dl>
      <dt>Simulated time</dt>
      <dd class="time">{{ clock(run.elapsedSimulatedSeconds) }} of {{ clock(run.totalSimulatedSeconds) }}</dd>
      <dt>Done</dt>
      <dd class="percent">{{ percent() }} %</dd>
      <dt>Expected packages</dt>
      <dd class="expected">{{ run.expectedPackages }}</dd>
      <dt>Generated packages</dt>
      <dd class="generated">{{ run.generatedPackages }}</dd>
      <dt>Completed packages</dt>
      <dd class="completed">{{ run.completedPackages }}</dd>
      <dt>Overheating events</dt>
      <dd class="overheating">{{ run.overheatingEvents }}</dd>
    </dl>
  `,
  styles: `
    h2 {
      margin: 0 0 8px;
    }

    dl {
      display: grid;
      grid-template-columns: max-content auto;
      gap: 4px 16px;
    }

    dd {
      margin: 0;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class RunProgressComponent {
  @Input({ required: true }) run!: ActiveRun;

  /** @return a simulated time; a started second counts only once it is over */
  clock(seconds: number): string {
    return formatClock(Math.floor(seconds));
  }

  /** Rounded down, so that 100 % is shown only when the time is up. */
  percent(): string {
    return (Math.floor(this.run.percentDone * 10) / 10).toFixed(1);
  }
}
