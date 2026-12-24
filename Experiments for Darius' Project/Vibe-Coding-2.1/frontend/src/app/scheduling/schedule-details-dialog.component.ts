import { AsyncPipe } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { map } from 'rxjs';

import { ScheduleData } from './schedule-data.service';
import { durationText, intervalText, timeText } from './schedule-lists';
import { machineInfo } from './schedule-machines';

export interface ScheduleDetailsData {
  scheduleId: number;
  /** The start of the occurrence that was selected. */
  occurrence: string;
}

/** The details of a schedule, with editing and deleting (SRS SCH-4). Closing with `edit` asks to edit it. */
@Component({
  selector: 'app-schedule-details-dialog',
  standalone: true,
  imports: [AsyncPipe, MatButtonModule, MatDialogModule],
  template: `
    @if (view$ | async; as view) {
      <h2 mat-dialog-title>{{ view.schedule?.description ?? 'Schedule' }}</h2>
      <mat-dialog-content>
        @if (view.schedule; as schedule) {
          <dl>
            <dt>Machine</dt>
            <dd data-field="machine">{{ machine(schedule.machine).label }}</dd>
            <dt>This occurrence</dt>
            <dd data-field="occurrence">{{ time(data.occurrence) }}</dd>
            <dt>Start</dt>
            <dd data-field="start">{{ time(schedule.startTime) }}</dd>
            <dt>Duration</dt>
            <dd data-field="duration">{{ duration(schedule) }}</dd>
            <dt>Interval</dt>
            <dd data-field="interval">{{ interval(schedule) }}</dd>
            <dt>Applied to monitoring</dt>
            <dd data-field="applied">{{ schedule.applyToMonitoring ? 'yes' : 'no' }}</dd>
          </dl>
          @if (!schedule.exactTimeSpecified) {
            <p class="hint" data-field="hint">
              <i class="fa fa-exclamation-triangle" aria-hidden="true"></i>
              The time is not confirmed yet. Edit the schedule and set its time of day.
            </p>
          }
        } @else {
          <p data-field="gone">This schedule no longer exists.</p>
        }
        @if (problem) {
          <p class="problem" role="alert">{{ problem }}</p>
        }
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        @if (!view.schedule) {
          <button mat-button mat-dialog-close>Close</button>
        } @else if (asking) {
          <span class="question">Delete this schedule for good?</span>
          <button mat-flat-button color="warn" type="button" data-action="confirm" [disabled]="busy"
                  (click)="delete()">Delete</button>
          <button mat-button type="button" data-action="keep" (click)="asking = false">Keep</button>
        } @else {
          <button mat-button color="warn" type="button" data-action="delete" (click)="asking = true">Delete</button>
          <button mat-flat-button color="primary" type="button" data-action="edit"
                  [mat-dialog-close]="'edit'">Edit</button>
          <button mat-button mat-dialog-close>Close</button>
        }
      </mat-dialog-actions>
    }
  `,
  styles: [`
    dl { display: grid; grid-template-columns: auto 1fr; gap: 6px 24px; margin: 0; }
    dt { opacity: 0.7; }
    dd { margin: 0; }
    .hint { color: #8d6e00; }
    .problem { color: #c62828; }
    .question { margin-right: auto; padding-left: 8px; }
  `]
})
export class ScheduleDetailsDialogComponent {
  private readonly http = inject(HttpClient);
  private readonly reference = inject<MatDialogRef<ScheduleDetailsDialogComponent>>(MatDialogRef);

  readonly data = inject<ScheduleDetailsData>(MAT_DIALOG_DATA);
  readonly machine = machineInfo;
  readonly duration = durationText;
  readonly interval = intervalText;
  readonly time = timeText;

  asking = false;
  busy = false;
  problem: string | null = null;

  readonly view$ = inject(ScheduleData).schedules$.pipe(
    map(schedules => ({ schedule: schedules.find(each => each.id === this.data.scheduleId) ?? null }))
  );

  delete(): void {
    this.busy = true;
    this.problem = null;
    this.http.delete(`/api/schedules/${this.data.scheduleId}`).subscribe({
      next: () => this.reference.close(),
      error: (error: HttpErrorResponse) => {
        this.busy = false;
        this.asking = false;
        this.problem = error.error?.message ?? 'The schedule could not be deleted: the backend did not answer.';
      }
    });
  }
}
