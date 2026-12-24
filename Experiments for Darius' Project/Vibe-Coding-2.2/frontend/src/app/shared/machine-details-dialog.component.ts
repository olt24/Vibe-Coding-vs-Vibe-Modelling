import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { LiveDataService } from '../core/live-data.service';
import { machineDetailRows } from './machine-format';

/** Data of the dialog: which machine to show. */
export interface MachineDetailsData {
  machineId: string;
}

/**
 * The machine details of MON-3. It follows the live data, so an open dialog updates by itself. Reusable: open it with
 * {@link MachineDetailsDialogComponent.open} from any view.
 */
@Component({
  selector: 'app-machine-details-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title data-testid="machine-details-title">{{ machine()?.displayName ?? 'Machine' }}</h2>
    <mat-dialog-content data-testid="machine-details">
      @if (machine()) {
        <dl class="rows">
          @for (row of rows(); track row.label) {
            <div class="row" data-testid="detail-row">
              <dt>{{ row.label }}</dt>
              <dd>{{ row.value }}</dd>
            </div>
          }
        </dl>
      } @else {
        <p>This machine is not available.</p>
      }
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close data-testid="machine-details-close">Close</button>
    </mat-dialog-actions>
  `,
  styles: [
    `
      .rows { margin: 0; }
      .row { display: flex; justify-content: space-between; gap: 24px; padding: 4px 0; border-bottom: 1px solid #eee; }
      dt { color: #555; }
      dd { margin: 0; font-weight: 500; text-align: right; }
    `,
  ],
})
export class MachineDetailsDialogComponent {
  private readonly data = inject<MachineDetailsData>(MAT_DIALOG_DATA);
  private readonly live = inject(LiveDataService);

  readonly machine = toSignal(this.live.machine$(this.data.machineId), { initialValue: null });
  readonly rows = computed(() => {
    const m = this.machine();
    return m ? machineDetailRows(m) : [];
  });

  static open(dialog: MatDialog, machineId: string) {
    return dialog.open(MachineDetailsDialogComponent, {
      data: { machineId } satisfies MachineDetailsData,
      width: '420px',
      autoFocus: false,
    });
  }
}
