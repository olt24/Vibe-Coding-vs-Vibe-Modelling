import { Injectable, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

import { MachineDetailsData, MachineDetailsDialogComponent } from './machine-details-dialog.component';

/** Opens the details of a machine from any view. */
@Injectable({ providedIn: 'root' })
export class MachineDetails {
  private readonly dialog = inject(MatDialog);

  open(machineId: string): void {
    const data: MachineDetailsData = { machineId };
    this.dialog.open(MachineDetailsDialogComponent, { data, width: '420px' });
  }
}
