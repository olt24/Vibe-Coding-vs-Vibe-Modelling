import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { Schedule } from '../core/models';
import { ScheduleData } from './schedule-data.service';
import { ScheduleFieldsComponent } from './schedule-fields.component';
import { EditForm, editFormOf, editProblemOf, updateOf } from './schedule-form';
import { SlotSuggestionsComponent } from './slot-suggestions.component';

export interface ScheduleEditData {
  scheduleId: number;
}

/** Changes every value of a schedule (SRS SCH-5). The form is filled once and then belongs to the user. */
@Component({
  selector: 'app-schedule-edit-dialog',
  standalone: true,
  imports: [FormsModule, MatButtonModule, MatCheckboxModule, MatDialogModule, MatFormFieldModule, MatInputModule,
    ScheduleFieldsComponent, SlotSuggestionsComponent],
  template: `
    <h2 mat-dialog-title>Edit schedule</h2>
    <form novalidate (ngSubmit)="save()" aria-label="Edit schedule">
      <mat-dialog-content>
        @if (gone) {
          <p data-field="gone">This schedule no longer exists.</p>
        } @else if (form) {
          <app-schedule-fields [form]="form" />
          <div class="more">
            <mat-form-field>
              <mat-label>Start time</mat-label>
              <input matInput type="time" name="startTime" [(ngModel)]="form.startTime">
            </mat-form-field>
            <mat-checkbox name="applyToMonitoring" [(ngModel)]="form.applyToMonitoring">
              Apply to monitoring
            </mat-checkbox>
          </div>
          <app-slot-suggestions [duration]="form.duration" [unit]="form.durationUnit" (picked)="pick($event)" />
        }
        @if (problem) {
          <p class="problem" role="alert">{{ problem }}</p>
        }
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button mat-button type="button" mat-dialog-close>Cancel</button>
        <button mat-flat-button color="primary" type="submit" [disabled]="busy || gone || !form">Save</button>
      </mat-dialog-actions>
    </form>
  `,
  styles: [`
    mat-dialog-content { padding-top: 8px !important; }
    .more { display: flex; flex-wrap: wrap; align-items: center; gap: 0 24px; }
    .problem { color: #c62828; }
  `]
})
export class ScheduleEditDialogComponent {
  private readonly http = inject(HttpClient);
  private readonly reference = inject<MatDialogRef<ScheduleEditDialogComponent>>(MatDialogRef);
  private readonly data = inject<ScheduleEditData>(MAT_DIALOG_DATA);

  form: EditForm | null = null;
  gone = false;
  busy = false;
  problem: string | null = null;
  /** Whether a suggested slot was chosen during this edit; the time then counts as confirmed (I-19). */
  private timePicked = false;

  constructor() {
    inject(ScheduleData)
      .schedules$.pipe(takeUntilDestroyed())
      .subscribe(schedules => {
        const schedule = schedules.find(each => each.id === this.data.scheduleId);
        this.gone = !schedule;
        if (schedule) {
          this.form ??= editFormOf(schedule);
        }
      });
  }

  /** Takes over the time of day of a suggested slot; the date stays. */
  pick(startTime: string): void {
    this.form!.startTime = startTime;
    this.timePicked = true;
  }

  save(): void {
    if (!this.form || this.busy || this.gone) {
      return;
    }
    this.problem = editProblemOf(this.form);
    if (this.problem) {
      return;
    }
    this.busy = true;
    this.http.put<Schedule>(`/api/schedules/${this.data.scheduleId}`, updateOf(this.form, this.timePicked)).subscribe({
      next: () => this.reference.close(),
      error: (error: HttpErrorResponse) => {
        this.busy = false;
        this.problem = error.error?.message ?? 'The schedule could not be saved: the backend did not answer.';
      }
    });
  }
}
