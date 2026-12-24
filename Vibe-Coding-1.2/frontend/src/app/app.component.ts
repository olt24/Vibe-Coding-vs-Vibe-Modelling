import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { LiveConnectionService } from './live/live-connection.service';
import { NAVIGATION } from './navigation';
import { RunEndNoticesComponent } from './notices/run-end-notices.component';
import { formatPercentage } from './simulation/run-format';

/** Application shell: the navigation, the current view and, on every view, whether a run is active or has ended. */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    AsyncPipe, MatButtonModule, MatToolbarModule, RouterLink, RouterLinkActive, RouterOutlet, RunEndNoticesComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  private readonly live = inject(LiveConnectionService);

  readonly navigation = NAVIGATION;
  readonly connection$ = this.live.connection$;
  readonly run$ = this.live.run$;
  readonly formatPercentage = formatPercentage;
}
