import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { combineLatest, map } from 'rxjs';

import { LiveConnection } from '../live/live-connection.service';
import { MachineCardComponent } from './machine-card.component';
import { MachineDetailsComponent, MachineDetailsData } from './machine-details.component';
import { SchematicComponent } from './schematic.component';
import { shownTwins } from './shown-twins';

/**
 * The monitoring view: the six live twins as they are now, or while a run is active its simulated
 * twins. It says which it shows, and updates by itself.
 */
@Component({
  selector: 'app-monitoring',
  standalone: true,
  imports: [AsyncPipe, MachineCardComponent, MatCardModule, SchematicComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (shown$ | async; as shown) {
      <header [class.simulated]="shown.runId !== null">
        <h1>{{ shown.runId === null ? 'Live twins' : 'Simulated twins' }}</h1>
        <p role="status">
          @if (shown.runId === null) {
            The six machines of Island 1 as the line reports them now.
          } @else {
            Run {{ shown.runId }}: the six machines as the simulation has them, not the real line. The live
            twins return when the run ends.
          }
        </p>
      </header>

    @if (connection.status$ | async; as status) {
      <div class="connection" role="status">
        @if (status === 'connecting') {
          <p><i class="fa fa-refresh" aria-hidden="true"></i> Connecting to the backend…</p>
        } @else if (status === 'lost') {
          <p class="lost">
            <i class="fa fa-exclamation-triangle" aria-hidden="true"></i>
            Connection to the backend lost. The values shown may be out of date. Reconnecting…
          </p>
        }
      </div>

      @if (shown.machines.length) {
        <mat-card class="line" [class.stale]="status === 'lost'">
          <mat-card-content>
            <app-schematic [twins]="shown.machines" [packages]="shown.runId === null ? null : shown.packages" />
          </mat-card-content>
        </mat-card>
      }
      <div class="cards" [class.stale]="status === 'lost'">
        @for (machine of shown.machines; track machine.machineName) {
          <app-machine-card
            [machine]="machine"
            [samples]="machine.samples"
            (details)="openDetails(machine.machineName)" />
        }
      </div>
    }
    }
  `,
  styles: `
    h1 { margin: 0 0 4px; }
    /* The label of simulated twins stands out, so that they are not taken for the real line. */
    header.simulated { border-left: 4px solid #3f51b5; padding-left: 12px; margin-bottom: 16px; }
    header.simulated p { margin: 0; }
    .connection p { padding: 8px 12px; border-radius: 4px; background: #eeeeee; }
    .connection p.lost { background: #fff3e0; color: #8d3c00; border: 1px solid #ef6c00; }
    .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; }
    .line { margin-bottom: 16px; }
    .line.stale, .cards.stale { opacity: 0.6; }
  `,
})
export class MonitoringComponent {
  readonly connection = inject(LiveConnection);
  readonly shown$ = combineLatest([
    this.connection.run$,
    this.connection.twins$,
    this.connection.activity$,
    this.connection.simulatedActivity$,
  ]).pipe(map(([run, twins, activity, simulated]) => shownTwins(run, twins, activity, simulated)));
  private readonly dialog = inject(MatDialog);

  openDetails(machineName: string): void {
    this.dialog.open<MachineDetailsComponent, MachineDetailsData>(MachineDetailsComponent, {
      data: { machineName },
      width: '420px',
      maxWidth: '95vw',
    });
  }
}
