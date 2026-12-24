import { AsyncPipe, DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Observable, Subject, of } from 'rxjs';

import { LiveConnectionService } from '../live/live-connection.service';
import { LoadStatusComponent } from './load-status.component';
import { Loaded, reloading, storedRunChanges } from './reloading';
import { STATE_MARKS, realDuration, signedPercent, twoDecimals, whole } from './run-text';
import { RunsApiService } from './runs-api.service';
import { RecentRun } from './runs.model';

/** A figure of the comparison: its name, the class of its row and how each run's value is written. */
interface Figure {
  key: string;
  label: string;
  value: (run: RecentRun) => string;
}

const FIGURES: readonly Figure[] = [
  { key: 'duration', label: 'Real duration', value: (run) => realDuration(run.durationMillis) },
  { key: 'per-hour', label: 'Packages per hour', value: (run) => twoDecimals(run.packagesPerHour) },
  { key: 'energy', label: 'Total energy (Wh)', value: (run) => twoDecimals(run.totalEnergy) },
  { key: 'expected', label: 'Expected packages', value: (run) => whole(run.expectedPackages) },
  { key: 'generated', label: 'Generated packages', value: (run) => whole(run.generatedPackages) },
  { key: 'difference', label: 'Generated against expected', value: (run) => signedPercent(run.differencePercent) }
];

/** The three most recent runs side by side (ANA-2). */
@Component({
  selector: 'app-run-comparison',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncPipe, DatePipe, RouterLink, LoadStatusComponent],
  templateUrl: './run-comparison.component.html',
  styleUrl: './runs.css'
})
export class RunComparisonComponent {
  private readonly api = inject(RunsApiService);

  readonly retry = new Subject<void>();
  readonly figures = FIGURES;
  readonly marks = STATE_MARKS;

  readonly data$: Observable<Loaded<readonly RecentRun[]>> = reloading(
    of(null), storedRunChanges(inject(LiveConnectionService)), this.retry, () => this.api.recent());
}
