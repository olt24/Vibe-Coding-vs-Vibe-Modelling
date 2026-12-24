import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { combineLatest, distinctUntilChanged, filter, map } from 'rxjs';

import { LiveConnectionService } from '../live/live-connection.service';
import { MachineName, Twin } from '../live/live.model';
import { SimulatedMachine } from '../simulation/run.model';
import { detailLines } from './machine-attributes';
import { describePackage } from './shown-twin';

/**
 * The dialog with one machine's state and every attribute, which follows the twin while it is open. During
 * a run it shows the simulated twin first, and the attributes, which only the live twin has, as live
 * values (PLAN.md I-8).
 */
@Component({
  selector: 'app-machine-details',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncPipe, MatButtonModule, MatDialogModule],
  templateUrl: './machine-details.component.html',
  styleUrl: './machine-details.component.css'
})
export class MachineDetailsComponent {
  private readonly live = inject(LiveConnectionService);

  /** Only the name is handed in: the twin itself comes from the live data, so that it stays current. */
  readonly machineName = inject<MachineName>(MAT_DIALOG_DATA);

  readonly connection$ = this.live.connection$;
  readonly describePackage = describePackage;

  private readonly liveTwin$ = this.live.twins$.pipe(
    map((twins) => twins.find((twin) => twin.machineName === this.machineName)),
    filter((twin): twin is Twin => twin !== undefined),
    distinctUntilChanged(),
    map((twin) => ({ state: twin.state, lines: detailLines(twin) }))
  );

  /** The simulated twin of the active run, or null without a run. */
  private readonly simulated$ = this.live.run$.pipe(
    map((run): { runId: number; machine: SimulatedMachine } | null => {
      if (!run?.running) {
        return null;
      }
      const machine = run.machines.find((candidate) => candidate.machineName === this.machineName);
      return machine ? { runId: run.runId, machine } : null;
    }),
    distinctUntilChanged()
  );

  readonly details$ = combineLatest([this.liveTwin$, this.simulated$]).pipe(
    map(([liveTwin, simulated]) => ({ live: liveTwin, simulated }))
  );
}
