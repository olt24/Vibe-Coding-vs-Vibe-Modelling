import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Observable, combineLatest, map } from 'rxjs';

import { LiveConnectionService } from '../live/live-connection.service';
import { RunStatus } from '../simulation/run.model';
import { PACKAGE_COLOURS, Tracking } from './tracking.model';

/** What the view shows: nothing known yet, no run, or the active run with its tracking once that is here. */
export type TrackingData =
  | { kind: 'unknown' }
  | { kind: 'idle' }
  | { kind: 'active'; runId: number; tracking: Tracking | null; created: number };

function trackingData([run, tracking]: [RunStatus | null, Tracking | null]): TrackingData {
  if (run === null) {
    return { kind: 'unknown' };
  }
  if (!run.running) {
    return { kind: 'idle' };
  }
  // Tracking of another run, left from before this one, is not this run's.
  const current = tracking?.runId === run.runId ? tracking : null;
  return {
    kind: 'active',
    runId: run.runId,
    tracking: current,
    // Counted from the same message as the list, so that the two cannot disagree.
    created: current ? PACKAGE_COLOURS.reduce((sum, colour) => sum + current.packagesPerColour[colour], 0) : 0
  };
}

/** The latest packages of the active run and how the line performs (SIM-8). */
@Component({
  selector: 'app-tracking',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncPipe, RouterLink],
  templateUrl: './tracking.component.html',
  styleUrl: './tracking.component.css'
})
export class TrackingComponent {
  private readonly live = inject(LiveConnectionService);

  readonly colours = PACKAGE_COLOURS;
  readonly connection$ = this.live.connection$;
  readonly data$: Observable<TrackingData> =
    combineLatest([this.live.run$, this.live.tracking$]).pipe(map(trackingData));
}
