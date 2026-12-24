import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';

import { RunStatus } from '../live/live.model';
import { formatClock, formatPercentage } from './durations';

/** The progress of the active run (SRS SIM-7). */
@Component({
  selector: 'app-run-progress',
  standalone: true,
  imports: [MatProgressBarModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2>Run {{ run.runId }} is active</h2>
    <mat-progress-bar mode="determinate" [value]="run.percentageDone ?? 0" aria-label="Progress of the run" />
    <dl>
      <div><dt>Elapsed simulated time</dt><dd data-field="elapsed">{{ elapsed }}</dd></div>
      <div><dt>Total simulated time</dt><dd data-field="total">{{ total }}</dd></div>
      <div><dt>Done</dt><dd data-field="percentage">{{ percentage }} %</dd></div>
      <div><dt>Expected packages</dt><dd data-field="expected">{{ run.expectedPackages }}</dd></div>
      <div><dt>Generated packages</dt><dd data-field="generated">{{ run.generatedPackages }}</dd></div>
      <div><dt>Completed packages</dt><dd data-field="completed">{{ run.completedPackages }}</dd></div>
      <div><dt>Overheating events</dt><dd data-field="overheating">{{ run.overheatingEvents }}</dd></div>
    </dl>
    <p class="hint">Simulated times are shown as hours:minutes:seconds.</p>
  `,
  styles: `
    :host { display: block; }
    h2 { margin: 0 0 12px; font-size: 18px; }
    dl { margin: 12px 0 0; }
    dl div { display: flex; justify-content: space-between; gap: 12px; line-height: 1.8; }
    dt { color: rgba(0, 0, 0, 0.6); }
    dd { margin: 0; text-align: right; font-variant-numeric: tabular-nums; }
    .hint { margin: 8px 0 0; font-size: 12px; color: rgba(0, 0, 0, 0.6); }
  `,
})
export class RunProgressComponent {
  @Input({ required: true }) run!: RunStatus;

  get elapsed(): string {
    // Rounded down: the elapsed time never shows more than has passed.
    return formatClock(Math.floor(this.run.elapsedSimulatedSeconds ?? 0));
  }

  get total(): string {
    return formatClock(this.run.totalSimulatedSeconds ?? 0);
  }

  get percentage(): string {
    return formatPercentage(this.run.percentageDone ?? 0);
  }
}
