import { Injectable, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

import { RunDetailsData, RunDetailsDialogComponent } from './run-details-dialog.component';

/** Opens the details of a run. */
@Injectable({ providedIn: 'root' })
export class RunDetails {
  private readonly dialog = inject(MatDialog);

  open(simulationId: number): void {
    const data: RunDetailsData = { simulationId };
    this.dialog.open(RunDetailsDialogComponent, { data, width: '760px', maxWidth: '95vw' });
  }
}
