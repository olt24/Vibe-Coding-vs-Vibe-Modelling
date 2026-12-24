import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { LiveConnection } from './live/live-connection.service';
import { RunEndOffersComponent } from './run-end/run-end-offers.component';
import { formatPercentage } from './simulation/durations';

/** Application shell: title, navigation, the notices of active and ended runs and the current view. */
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
    RunEndOffersComponent,
  ],
  template: `
    <mat-toolbar color="primary">
      <span class="title">FT-DT</span>
      <nav aria-label="Main">
        <a mat-button routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">
          <i class="fa fa-desktop" aria-hidden="true"></i> Monitoring
        </a>
        <a mat-button routerLink="/simulation" routerLinkActive="active">
          <i class="fa fa-sliders" aria-hidden="true"></i> Simulation
        </a>
        <a mat-button routerLink="/tracking" routerLinkActive="active">
          <i class="fa fa-list" aria-hidden="true"></i> Tracking
        </a>
        <!-- Marked for the list, the comparison and a single run. -->
        <a mat-button routerLink="/runs" routerLinkActive="active">
          <i class="fa fa-history" aria-hidden="true"></i> Runs
        </a>
      </nav>
      <span class="spacer"></span>
      @if (connection.run$ | async; as run) {
        <!-- Announced when it appears and when it goes, not with every change of the percentage. -->
        <span class="announcement" role="status">{{ run.running ? 'A simulation run is active' : '' }}</span>
        @if (run.running) {
          <a mat-flat-button class="run-indicator" routerLink="/simulation"
             [class.stale]="(connection.status$ | async) === 'lost'">
            <i class="fa fa-play-circle" aria-hidden="true"></i>
            Run {{ run.runId }} active · {{ percentage(run.percentageDone) }} %
            @if ((connection.status$ | async) === 'lost') {
              (connection lost)
            }
          </a>
        }
      }
    </mat-toolbar>
    <main>
      <router-outlet />
    </main>
    <!-- Outside the view, so that it is there on every route. -->
    <app-run-end-offers />
  `,
  styles: `
    .title {
      margin-right: 24px;
    }

    /* The links wrap too: there are more of them than a narrow screen holds in one line. */
    nav {
      display: flex;
      flex-wrap: wrap;
    }

    nav a.active {
      text-decoration: underline;
    }

    /* On a narrow screen the toolbar takes as many lines as it needs. */
    mat-toolbar {
      flex-wrap: wrap;
      height: auto;
      min-height: 64px;
      row-gap: 4px;
      padding-top: 4px;
      padding-bottom: 4px;
    }

    .spacer {
      flex: 1;
    }

    .run-indicator {
      background: #fff;
      color: #1b5e20;
    }

    .run-indicator.stale {
      color: #8d3c00;
      background: #fff3e0;
    }

    .announcement {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    main {
      padding: 16px;
    }
  `,
})
export class AppComponent {
  /** Using it here means that every view has the connection, and so hears of runs. */
  readonly connection = inject(LiveConnection);

  percentage(done: number | null): string {
    return formatPercentage(done ?? 0);
  }
}
