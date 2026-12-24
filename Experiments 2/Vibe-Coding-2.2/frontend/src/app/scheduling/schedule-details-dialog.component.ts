import { Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { SCHEDULE_MACHINES, ScheduleView } from '../core/schedule.models';
import { ScheduleService } from '../core/schedule.service';
import { plural } from './schedule-form';
import { displayTime } from './schedule-lists';
import { ScheduleEditDialogComponent } from './schedule-edit-dialog.component';

export interface ScheduleDetailsData {
  schedule: ScheduleView;
}

/** SCH-4: the details of a schedule with a hint for unconfirmed ones, Edit and a confirmed Delete. */
@Component({
  selector: 'app-schedule-details-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title data-testid="sd-title">{{ schedule.description }}</h2>
    <mat-dialog-content data-testid="schedule-details">
      <dl>
        <div><dt>Description</dt><dd data-testid="sd-description">{{ schedule.description }}</dd></div>
        <div><dt>Machine</dt><dd data-testid="sd-machine">{{ machine }}</dd></div>
        <div><dt>Start</dt><dd data-testid="sd-start">{{ start }}</dd></div>
        <div><dt>Duration</dt><dd data-testid="sd-duration">{{ duration }}</dd></div>
        <div><dt>Repeats</dt><dd data-testid="sd-interval">every {{ interval }}</dd></div>
        <div><dt>Applied to monitoring</dt><dd data-testid="sd-applied">{{ schedule.applyToMonitoring ? 'yes' : 'no' }}</dd></div>
      </dl>
      @if (!schedule.exactTimeSpecified) {
        <p class="hint" data-testid="sd-hint">
          <i class="fa fa-exclamation-triangle warn" aria-hidden="true"></i>
          The time of this schedule is not fixed yet. Edit it to fix the time.
        </p>
      }
      @if (error()) {
        <p class="error" role="alert" data-testid="sd-error">{{ error() }}</p>
      }
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      @if (confirming()) {
        <span class="ask">Delete this schedule?</span>
        <button mat-flat-button color="warn" data-testid="sd-delete-confirm" (click)="remove()">Yes, delete</button>
        <button mat-button data-testid="sd-delete-cancel" (click)="confirming.set(false)">No</button>
      } @else {
        <button mat-flat-button color="primary" data-testid="sd-edit" (click)="edit()">Edit</button>
        <button mat-button color="warn" data-testid="sd-delete" (click)="confirming.set(true)">Delete</button>
        <button mat-button mat-dialog-close data-testid="sd-close">Close</button>
      }
    </mat-dialog-actions>
  `,
  styles: [
    `
      dl { margin: 0; }
      dl div { display: flex; justify-content: space-between; gap: 24px; padding: 5px 0; border-bottom: 1px solid #eee; }
      dt { color: #555; }
      dd { margin: 0; font-weight: 500; text-align: right; }
      .hint { background: #fff3e0; border: 1px solid #ffcc80; border-radius: 4px; padding: 8px 12px; margin: 12px 0 0; }
      .warn { color: #e65100; margin-right: 4px; }
      .error { color: #b71c1c; }
      .ask { margin-right: 8px; }
    `,
  ],
})
export class ScheduleDetailsDialogComponent {
  private readonly data = inject<ScheduleDetailsData>(MAT_DIALOG_DATA);
  private readonly service = inject(ScheduleService);
  private readonly dialog = inject(MatDialog);
  private readonly ref = inject(MatDialogRef<ScheduleDetailsDialogComponent>);

  readonly schedule = this.data.schedule;
  readonly machine = SCHEDULE_MACHINES.find((m) => m.key === this.schedule.machine)?.label ?? this.schedule.machine;
  readonly start = displayTime(this.schedule.startTime);
  readonly duration = plural(this.schedule.duration, this.schedule.durationUnit);
  readonly interval = plural(this.schedule.repeatEvery, this.schedule.repeatUnit);
  readonly confirming = signal(false);
  readonly error = signal<string | null>(null);

  edit(): void {
    this.ref.close();
    ScheduleEditDialogComponent.open(this.dialog, this.schedule);
  }

  remove(): void {
    this.service.remove(this.schedule.id).subscribe({
      next: () => this.ref.close(),
      error: (e) => {
        this.confirming.set(false);
        this.error.set(e?.error?.message ?? 'The schedule could not be deleted.');
      },
    });
  }

  static open(dialog: MatDialog, schedule: ScheduleView) {
    return dialog.open(ScheduleDetailsDialogComponent, {
      data: { schedule } satisfies ScheduleDetailsData,
      width: '460px',
      maxWidth: '95vw',
      autoFocus: false,
    });
  }
}
