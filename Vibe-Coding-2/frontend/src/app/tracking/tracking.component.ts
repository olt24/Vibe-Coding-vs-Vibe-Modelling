import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { combineLatest, map } from 'rxjs';

import { LiveConnectionService } from '../live/live-connection.service';
import { activeRun, PackageColour } from '../live/run.model';

/** The packages of the active run: the latest one by one, and statistics over all (SIM-8). */
@Component({
  selector: 'app-tracking',
  standalone: true,
  imports: [AsyncPipe, RouterLink],
  templateUrl: './tracking.component.html',
  styleUrl: './tracking.component.css',
})
export class TrackingComponent {
  private readonly connection = inject(LiveConnectionService);

  readonly colours: readonly PackageColour[] = ['RED', 'BLUE', 'WHITE'];

  readonly view$ = combineLatest({
    state: this.connection.state$,
    run: this.connection.run$,
    tracking: this.connection.tracking$,
  }).pipe(
    map(({ state, run, tracking }) => {
      const active = activeRun(run);
      return {
        lost: state === 'lost',
        // Null until the backend has said whether a run is active.
        known: run !== null,
        active,
        // Packages of another run, such as an earlier one, are not this one's.
        data: active && tracking?.runId === active.runId ? tracking : null,
      };
    }),
  );

  /** @return a number with two decimals and its unit, or "—" while there is none */
  twoDecimals(value: number | null, unit: string): string {
    return value === null ? '—' : `${value.toFixed(2)} ${unit}`;
  }
}
