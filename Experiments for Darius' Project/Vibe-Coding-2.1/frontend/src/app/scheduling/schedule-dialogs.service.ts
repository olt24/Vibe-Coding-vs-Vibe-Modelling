import { Injectable, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

import { ScheduleDetailsData, ScheduleDetailsDialogComponent } from './schedule-details-dialog.component';
import { ScheduleEditData, ScheduleEditDialogComponent } from './schedule-edit-dialog.component';

/** Opens the dialogs of schedules. */
@Injectable({ providedIn: 'root' })
export class ScheduleDialogs {
  private readonly dialog = inject(MatDialog);

  /** The details of a schedule, seen from one of its occurrences; they may lead to editing it. */
  openDetails(scheduleId: number, occurrence: string): void {
    const data: ScheduleDetailsData = { scheduleId, occurrence };
    this.dialog
      .open(ScheduleDetailsDialogComponent, { data, width: '440px', maxWidth: '95vw' })
      .afterClosed()
      .subscribe(result => {
        if (result === 'edit') {
          this.openEdit(scheduleId);
        }
      });
  }

  openEdit(scheduleId: number): void {
    const data: ScheduleEditData = { scheduleId };
    this.dialog.open(ScheduleEditDialogComponent, { data, width: '720px', maxWidth: '95vw' });
  }
}
