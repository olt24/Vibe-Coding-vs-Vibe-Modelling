import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Observable, combineLatest, map } from 'rxjs';

import { LiveConnectionService, SimulatedActivity } from '../live/live-connection.service';
import { MachineName, Twin } from '../live/live.model';
import { RunStatus } from '../simulation/run.model';
import { LineSchematicComponent } from './line-schematic.component';
import { MachineCardComponent } from './machine-card.component';
import { MachineDetailsComponent } from './machine-details.component';
import { PlacedPackage, ShownTwin, placedPackages } from './shown-twin';

const NO_SAMPLES: readonly boolean[] = [];
const NO_ACTIVITY: ReadonlyMap<MachineName, readonly boolean[]> = new Map();

/**
 * What the view shows at one moment. The schematic, the cards and the label are all drawn from one such
 * value, so they cannot disagree about whether they show live or simulated twins.
 */
export interface MonitoringData {
  /** The run whose simulated twins are shown, or null while live twins are. */
  runId: number | null;
  twins: readonly ShownTwin[];
  /** The packages in the simulated line; null while live twins are shown. */
  packages: readonly PlacedPackage[] | null;
  /** The activity samples of the twins shown. */
  activity: ReadonlyMap<MachineName, readonly boolean[]>;
}

/** Live twins, or the simulated ones while a run is active (MON-5). */
function monitoringData([twins, activity, run, simulated]: [
  readonly Twin[], ReadonlyMap<MachineName, readonly boolean[]>, RunStatus | null, SimulatedActivity | null
]): MonitoringData {
  if (!run?.running) {
    return { runId: null, twins, packages: null, activity };
  }
  return {
    runId: run.runId,
    twins: run.machines,
    packages: placedPackages(run.machines),
    // Samples of another run, left from before this one, are not this run's activity.
    activity: simulated?.runId === run.runId ? simulated.samples : NO_ACTIVITY
  };
}

/**
 * The start page: the line schematic and one card per machine, updating by themselves. They show the live
 * twins, and while a run is active the simulated ones.
 */
@Component({
  selector: 'app-monitoring',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncPipe, LineSchematicComponent, MachineCardComponent, MatDialogModule],
  templateUrl: './monitoring.component.html',
  styleUrl: './monitoring.component.css'
})
export class MonitoringComponent {
  private readonly live = inject(LiveConnectionService);
  private readonly dialog = inject(MatDialog);

  readonly connection$ = this.live.connection$;
  readonly data$: Observable<MonitoringData> = combineLatest(
    [this.live.twins$, this.live.activity$, this.live.run$, this.live.simulatedActivity$]
  ).pipe(map(monitoringData));
  /** One array for all cards without samples, so that it does not look new at every check. */
  readonly noSamples = NO_SAMPLES;

  openDetails(machine: MachineName): void {
    this.dialog.open(MachineDetailsComponent, { data: machine, width: '440px', maxWidth: '95vw' });
  }
}
