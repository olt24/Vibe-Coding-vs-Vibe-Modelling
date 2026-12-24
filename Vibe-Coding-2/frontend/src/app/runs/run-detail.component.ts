import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { distinctUntilChanged, map, startWith, Subject, switchMap } from 'rxjs';

import { RunParameters } from '../live/run.model';
import { MACHINE_NAMES } from '../live/twin.model';
import { LoadFailedComponent } from './load-failed.component';
import { Loaded, RunChanges } from './run-changes.service';
import { StoredRun } from './run-history.model';
import { RunOptimizationComponent } from './run-optimization.component';
import { RunResultsComponent } from './run-results.component';
import { durationText, MISSING, TIME_FORMAT } from './run-format';
import { RunStateMarkComponent } from './run-state-mark.component';
import { RunsApiService } from './runs-api.service';

const NOTHING_YET: Loaded<StoredRun> = { failed: false, notFound: false };

/**
 * One stored run: the parameters it was started with, suggestions for better ones
 * and, once it has ended, its results (SRS ANA-3).
 */
@Component({
  selector: 'app-run-detail',
  standalone: true,
  imports: [
    AsyncPipe,
    DatePipe,
    LoadFailedComponent,
    RouterLink,
    RunOptimizationComponent,
    RunResultsComponent,
    RunStateMarkComponent,
  ],
  templateUrl: './run-detail.component.html',
  styleUrls: ['./runs.css'],
})
export class RunDetailComponent {
  private readonly api = inject(RunsApiService);
  private readonly changes = inject(RunChanges);

  readonly timeFormat = TIME_FORMAT;
  readonly machines = MACHINE_NAMES;
  readonly durationText = durationText;
  readonly missing = MISSING;
  readonly again$ = new Subject<void>();

  readonly view$ = inject(ActivatedRoute).paramMap.pipe(
    map((params) => params.get('id')!),
    distinctUntilChanged(),
    // Nothing of the run shown before stays while the next one is loaded.
    switchMap((id) => this.changes.load(() => this.api.get(id), this.again$).pipe(startWith(NOTHING_YET))),
  );

  /** @return T of the parameters, in minutes */
  minutes(parameters: RunParameters): number {
    return parameters.simulationDays * 24 * 60 + parameters.simulationHours * 60 + parameters.simulationMinutes;
  }
}
