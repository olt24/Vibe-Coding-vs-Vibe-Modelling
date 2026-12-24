import { AsyncPipe, DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BehaviorSubject, Observable, Subject, filter, scan } from 'rxjs';

import { PLOTLY_LOADER } from '../chart/plotly-chart.component';
import { LiveConnectionService } from '../live/live-connection.service';
import { MACHINES } from '../live/live.model';
import { RunParameters } from '../simulation/run.model';
import { LoadStatusComponent } from './load-status.component';
import { OptimizationPanelComponent } from './optimization-panel.component';
import { Loaded, reloading, storedRunChanges } from './reloading';
import { RunResultsComponent } from './run-results.component';
import { STATE_MARKS, realDuration } from './run-text';
import { RunsApiService } from './runs-api.service';
import { RunDetails } from './runs.model';

/** One stored run with its parameters, suggestions of others and, once it has ended, its results (ANA-3). */
@Component({
  selector: 'app-run-detail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncPipe, DatePipe, RouterLink, LoadStatusComponent, OptimizationPanelComponent, RunResultsComponent],
  templateUrl: './run-detail.component.html',
  styleUrl: './runs.css'
})
export class RunDetailComponent {
  private readonly api = inject(RunsApiService);

  constructor() {
    // The charts need the library, which is large. Fetched while the run is, it is there when the results are;
    // asked for by the first chart only, it would start after them (PER-5). A failure shows when a chart asks.
    inject(PLOTLY_LOADER)().catch(() => {});
  }

  /** The ID in the address, `/runs/:id`. */
  @Input() set id(value: string) {
    this.requested.next(value);
  }

  private readonly requested = new BehaviorSubject<string | null>(null);
  readonly retry = new Subject<void>();
  readonly machines = MACHINES;
  readonly marks = STATE_MARKS;
  readonly realDuration = realDuration;

  readonly data$: Observable<Loaded<RunDetails>> = reloading(
    this.requested.pipe(filter((id): id is string => id !== null)),
    storedRunChanges(inject(LiveConnectionService)), this.retry, (id) => this.api.run(id)
  ).pipe(scan(keepingResults));

  totalMinutes(parameters: RunParameters): number {
    return parameters.simulationDays * 24 * 60 + parameters.simulationHours * 60 + parameters.simulationMinutes;
  }
}

/**
 * Results that were loaded again unchanged stay the object they were, so that their charts are not drawn
 * again whenever another run starts or ends.
 */
function keepingResults(before: Loaded<RunDetails>, now: Loaded<RunDetails>): Loaded<RunDetails> {
  const shown = before.data;
  const next = now.data;
  return shown?.results && next && shown !== next && shown.id === next.id
    && JSON.stringify(shown.results) === JSON.stringify(next.results)
    ? { ...now, data: { ...next, results: shown.results } }
    : now;
}
