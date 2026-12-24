import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { combineLatest, map } from 'rxjs';

import { LiveConnectionService } from './live/live-connection.service';
import { activeRun } from './live/run.model';
import { RunEndedNoticesComponent } from './runs/run-ended-notices.component';

/**
 * The app shell: application name, navigation and, around the current view, the
 * note of an active run and the notices of ended ones.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    AsyncPipe,
    MatButtonModule,
    MatToolbarModule,
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    RunEndedNoticesComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  private readonly connection = inject(LiveConnectionService);

  readonly run$ = combineLatest({ state: this.connection.state$, run: this.connection.run$ }).pipe(
    map(({ state, run }) => {
      const active = activeRun(run);
      return {
        lost: state === 'lost',
        id: active?.runId ?? null,
        // Rounded down, so that 100 % is shown only when the time is up.
        percent: Math.floor(active?.percentDone ?? 0),
      };
    }),
  );
}
