import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { combineLatest, map } from 'rxjs';

import { LiveConnectionService } from '../live/live-connection.service';
import { activeRun } from '../live/run.model';
import { MACHINE_NAMES, MachineName } from '../live/twin.model';
import { LineSchematicComponent } from './line-schematic.component';
import { MachineCardComponent } from './machine-card.component';
import { MachineDetailsComponent, MachineDetailsData } from './machine-details.component';
import { liveMachine, ShownMachine, simulatedMachine } from './shown-machine';

interface Card {
  readonly machine: ShownMachine;
  readonly samples: readonly boolean[];
}

const NO_SAMPLES: readonly boolean[] = [];

/**
 * The start page: the six twins, updating by themselves. These are the live twins,
 * or the simulated ones while a run is active (MON-5).
 */
@Component({
  selector: 'app-monitoring',
  standalone: true,
  imports: [AsyncPipe, LineSchematicComponent, MachineCardComponent, MatDialogModule],
  templateUrl: './monitoring.component.html',
  styleUrl: './monitoring.component.css',
})
export class MonitoringComponent {
  private readonly connection = inject(LiveConnectionService);
  private readonly dialog = inject(MatDialog);

  readonly view$ = combineLatest({
    state: this.connection.state$,
    twins: this.connection.liveTwins$,
    activity: this.connection.activity$,
    run: this.connection.run$,
  }).pipe(
    map(({ state, twins, activity, run }) => {
      const active = activeRun(run);
      // In the fixed process order, whatever order the messages came in.
      const liveTwins = MACHINE_NAMES.flatMap((name) => twins.get(name) ?? []);
      const shown = active ? active.machines.map(simulatedMachine) : liveTwins.map(liveMachine);
      const simulatedRun = active?.runId ?? null;
      // Samples of other twins than those shown would be shown as theirs.
      const samples = activity.runId === simulatedRun ? activity.samples : undefined;
      return {
        state,
        simulatedRun,
        cards: shown.map((machine): Card => ({
          machine,
          samples: samples?.get(machine.machineName) ?? NO_SAMPLES,
        })),
        machines: active ? active.machines : liveTwins,
      };
    }),
  );

  openDetails(machineName: MachineName): void {
    const data: MachineDetailsData = { machineName };
    this.dialog.open(MachineDetailsComponent, { data, width: '420px', maxWidth: '95vw' });
  }
}
