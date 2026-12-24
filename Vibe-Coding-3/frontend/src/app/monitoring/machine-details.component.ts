import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { combineLatest, map } from 'rxjs';

import { LiveConnection } from '../live/live-connection.service';
import { MachineState, SimulatedMachine } from '../live/live.model';
import { AttributeRow, attributeRows } from './machine-attributes';
import { describeHeldPackage } from './shown-twins';

export interface MachineDetailsData {
  machineName: string;
}

/** What the simulated twin tells during a run (SRS MON-3, PLAN.md I-8). */
interface Simulated {
  runId: number;
  stateName: string;
  heldPackage: string;
  overload: string;
  overheatingCounter: number;
}

interface Details {
  /** Of the twin that the cards show: the simulated one during a run. Null if there is none yet. */
  state: MachineState | null;
  simulated: Simulated | null;
  /** The attributes with their live values; null before the live twin has arrived. */
  rows: AttributeRow[] | null;
}

function describe(runId: number, machine: SimulatedMachine): Simulated {
  return {
    runId,
    stateName: machine.stateName,
    heldPackage: describeHeldPackage(machine.heldPackage),
    overload: `${Math.round(machine.overloadPercentage)} %`,
    overheatingCounter: machine.overheatingCounter,
  };
}

/**
 * The details of one machine in a dialog: name, state and every attribute of its type. It follows the
 * live twin while it is open. During a run it adds the simulated twin's values and says that the
 * attributes are live ones.
 */
@Component({
  selector: 'app-machine-details',
  standalone: true,
  imports: [AsyncPipe, MatButtonModule, MatDialogModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2 mat-dialog-title>{{ machineName }}</h2>
    <mat-dialog-content>
      <!-- The dialog dims the page, so it has its own notice. -->
      @if ((status$ | async) === 'lost') {
        <p class="lost" role="status">
          <i class="fa fa-exclamation-triangle" aria-hidden="true"></i>
          Connection to the backend lost. These values may be out of date.
        </p>
      }
      @if (details$ | async; as details) {
        @if (details.state) {
          <p class="state-line">
            {{ details.simulated ? 'Simulated state' : 'State' }}
            <span class="state state-badge" [attr.data-state]="details.state">{{ details.state }}</span>
          </p>
        }
        @if (details.simulated; as simulated) {
          <section class="simulated" aria-labelledby="simulated-values">
            <h3 id="simulated-values">Simulated, run {{ simulated.runId }}</h3>
            <dl>
              <div><dt>Model state</dt><dd data-field="state-name">{{ simulated.stateName }}</dd></div>
              <div><dt>Held package</dt><dd data-field="held-package">{{ simulated.heldPackage }}</dd></div>
              <div><dt>Overload</dt><dd data-field="overload">{{ simulated.overload }}</dd></div>
              <div>
                <dt>Overheating counter</dt>
                <dd data-field="overheating-counter">{{ simulated.overheatingCounter }}</dd>
              </div>
            </dl>
          </section>
        }
        @if (details.rows) {
          <table>
            <caption>
              {{ details.simulated ? 'Live values of the real line, not simulated' : 'Live values' }}
            </caption>
            <thead>
              <tr><th scope="col">Attribute</th><th scope="col">Value</th></tr>
            </thead>
            <tbody>
              @for (row of details.rows; track row.name) {
                <tr><th scope="row">{{ row.name }}</th><td>{{ row.value }}</td></tr>
              }
            </tbody>
          </table>
        } @else {
          <p>No {{ details.simulated ? 'live data' : 'data' }} from this machine yet.</p>
        }
      }
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button type="button" mat-dialog-close>Close</button>
    </mat-dialog-actions>
  `,
  styles: `
    .lost { padding: 8px 12px; border-radius: 4px; background: #fff3e0; color: #8d3c00; border: 1px solid #ef6c00; }
    .state-line { display: flex; align-items: center; gap: 8px; }
    .simulated { border-left: 4px solid #3f51b5; padding-left: 12px; margin-bottom: 20px; }
    .simulated h3 { margin: 0 0 4px; font-size: 14px; font-weight: 500; }
    .simulated dl { margin: 0; }
    .simulated dl div { display: flex; justify-content: space-between; gap: 8px; line-height: 1.8; }
    dt { color: rgba(0, 0, 0, 0.6); }
    dd { margin: 0; text-align: right; font-variant-numeric: tabular-nums; }
    /* A caption says which twin the values are of, so it is easy to see. */
    .simulated ~ table caption { font-size: 14px; font-weight: 500; color: rgba(0, 0, 0, 0.87); }
    table { width: 100%; border-collapse: collapse; }
    caption { text-align: left; font-size: 12px; color: rgba(0, 0, 0, 0.6); }
    th, td { padding: 4px 0; text-align: left; border-bottom: 1px solid #e0e0e0; }
    thead th { font-size: 12px; color: rgba(0, 0, 0, 0.6); }
    tbody th { font-weight: 400; }
    td, thead th:last-child { text-align: right; font-variant-numeric: tabular-nums; }
  `,
})
export class MachineDetailsComponent {
  readonly machineName = inject<MachineDetailsData>(MAT_DIALOG_DATA).machineName;
  private readonly connection = inject(LiveConnection);

  readonly status$ = this.connection.status$;
  readonly details$ = combineLatest([this.connection.run$, this.connection.twins$]).pipe(
    map(([run, twins]): Details => {
      const twin = twins.find((candidate) => candidate.machineName === this.machineName);
      const machine = run?.running
        ? run.machines?.find((candidate) => candidate.machineName === this.machineName)
        : undefined;
      return {
        state: machine?.state ?? twin?.state ?? null,
        simulated: machine ? describe(run!.runId!, machine) : null,
        rows: twin ? attributeRows(twin) : null,
      };
    }),
  );
}
