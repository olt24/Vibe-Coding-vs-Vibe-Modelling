import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subject } from 'rxjs';

import { LoadFailedComponent } from './load-failed.component';
import { RunChanges } from './run-changes.service';
import { RecentRun } from './run-history.model';
import { countText, differenceText, durationText, TIME_FORMAT, twoDecimals } from './run-format';
import { RunStateMarkComponent } from './run-state-mark.component';
import { RunsApiService } from './runs-api.service';

/** One line of the comparison: what is compared, and how each run's value reads. */
interface Row {
  readonly key: string;
  readonly label: string;
  readonly text: (run: RecentRun) => string;
}

const date = new DatePipe('en-US');

/** What SRS ANA-2 compares. */
const ROWS: readonly Row[] = [
  { key: 'started', label: 'Start date', text: (run) => date.transform(run.timeStarted, TIME_FORMAT)! },
  { key: 'duration', label: 'Real duration', text: (run) => durationText(run.durationMillis) },
  { key: 'per-hour', label: 'Packages per hour', text: (run) => twoDecimals(run.packagesPerHour) },
  { key: 'energy', label: 'Total energy (Wh)', text: (run) => twoDecimals(run.totalEnergyWh) },
  { key: 'expected', label: 'Expected packages', text: (run) => countText(run.expectedPackages) },
  { key: 'generated', label: 'Generated packages', text: (run) => countText(run.generatedPackages) },
  { key: 'difference', label: 'Generated against expected', text: (run) => differenceText(run.differencePercent) },
];

/** The three most recent runs side by side (SRS ANA-2). */
@Component({
  selector: 'app-run-comparison',
  standalone: true,
  imports: [AsyncPipe, LoadFailedComponent, RouterLink, RunStateMarkComponent],
  templateUrl: './run-comparison.component.html',
  styleUrls: ['./runs.css'],
})
export class RunComparisonComponent {
  private readonly api = inject(RunsApiService);

  readonly rows = ROWS;
  readonly again$ = new Subject<void>();
  readonly view$ = inject(RunChanges).load(() => this.api.recent(), this.again$);
}
