import { AsyncPipe } from '@angular/common';
import { Component, Inject, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { map } from 'rxjs';
import { LiveDataService } from '../core/live-data.service';
import { describeMachine } from './machine-format';

export interface MachineDetailsData {
  machineId: string;
}

/**
 * The machine details (MON-3). It reads the live machine, so values change while it is open.
 * Open it from any view with {@link openMachineDetails}.
 */
@Component({
  selector: 'app-machine-details-dialog',
  standalone: true,
  imports: [AsyncPipe, MatDialogModule, MatButtonModule],
  template: `
    @if (rows$ | async; as rows) {
      <h2 mat-dialog-title data-testid="details-title">{{ rows[0].value }}</h2>
      <mat-dialog-content>
        <table class="details" data-testid="details-table">
          @for (row of rows; track row.label) {
            <tr>
              <th scope="row">{{ row.label }}</th>
              <td [attr.data-testid]="'detail-' + row.label">{{ row.value }}</td>
            </tr>
          }
        </table>
      </mat-dialog-content>
    } @else {
      <h2 mat-dialog-title>Machine not found</h2>
    }
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close data-testid="details-close">Close</button>
    </mat-dialog-actions>
  `,
  styles: [
    `
      .details { border-collapse: collapse; }
      .details th { text-align: left; padding: 4px 24px 4px 0; font-weight: 500; }
      .details td { padding: 4px 0; }
    `,
  ],
})
export class MachineDetailsDialogComponent {
  private readonly live = inject(LiveDataService);

  readonly rows$ = this.live.machines$.pipe(
    map((machines) => {
      const machine = machines.find((m) => m.machineId === this.data.machineId);
      return machine ? describeMachine(machine) : null;
    }),
  );

  constructor(
    @Inject(MAT_DIALOG_DATA) private readonly data: MachineDetailsData,
    readonly dialogRef: MatDialogRef<MachineDetailsDialogComponent>,
  ) {}
}

/** Opens the details dialog of a machine; reusable by every view. */
export function openMachineDetails(dialog: MatDialog, machineId: string) {
  return dialog.open(MachineDetailsDialogComponent, { data: { machineId } satisfies MachineDetailsData, autoFocus: 'dialog' });
}
