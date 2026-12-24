import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { combineLatest, map } from 'rxjs';

import { LiveConnectionService } from '../live/live-connection.service';
import { activeRun } from '../live/run.model';
import { MachineName } from '../live/twin.model';
import { attributeRows } from './machine-attributes';
import { packageText } from './shown-machine';
import { TwinStateComponent } from './twin-state.component';

export interface MachineDetailsData {
  readonly machineName: MachineName;
}

/**
 * The details of one machine. It is given only the name and follows the
 * connection itself, so it stays current while open.
 */
@Component({
  selector: 'app-machine-details',
  standalone: true,
  imports: [AsyncPipe, MatButtonModule, MatDialogModule, TwinStateComponent],
  templateUrl: './machine-details.component.html',
  styleUrl: './machine-details.component.css',
})
export class MachineDetailsComponent {
  private readonly connection = inject(LiveConnectionService);
  readonly machineName = inject<MachineDetailsData>(MAT_DIALOG_DATA).machineName;

  readonly view$ = combineLatest({
    state: this.connection.state$,
    twins: this.connection.liveTwins$,
    run: this.connection.run$,
  }).pipe(
    map(({ state, twins, run }) => {
      const twin = twins.get(this.machineName);
      const active = activeRun(run);
      const simulated = active?.machines.find((machine) => machine.machineName === this.machineName);
      return {
        lost: state === 'lost',
        twin,
        rows: twin ? attributeRows(twin) : [],
        simulation: active && simulated
          ? {
              runId: active.runId,
              state: simulated.state,
              rows: [
                { name: 'State name', value: simulated.stateName },
                { name: 'Held package', value: packageText(simulated.heldPackage) },
                { name: 'Overload', value: `${Math.round(simulated.overloadPercent)} %` },
                { name: 'Overheating counter', value: String(simulated.overheatingCounter) },
              ],
            }
          : null,
      };
    }),
  );
}
