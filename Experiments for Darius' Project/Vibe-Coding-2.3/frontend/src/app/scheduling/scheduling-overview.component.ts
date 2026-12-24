import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Occurrence } from '../core/models';
import { MonthCalendarComponent } from './month-calendar.component';
import { openScheduleDetails, openScheduleEdit } from './schedule-dialogs.component';
import { ScheduleListsComponent } from './schedule-lists.component';
import { DURATION_UNITS, REPEAT_UNITS, SCHEDULE_MACHINES, ScheduleForm, emptyForm, toRequest, validate } from './schedule-config';
import { SCHEDULE_EXPORT_URL, ScheduleService } from './schedule.service';

/** Creating schedules (SCH-1), the calendar (SCH-2) and the CSV export (SCH-7). */
@Component({
  selector: 'app-scheduling-overview',
  standalone: true,
  imports: [FormsModule, MatButtonModule, MatDatepickerModule, MatDialogModule, MonthCalendarComponent, ScheduleListsComponent],
  template: `
    <h1 data-testid="view-title">Scheduling</h1>

    <form class="create" (ngSubmit)="create()" data-testid="schedule-form" novalidate>
      <h2>New schedule</h2>
      <div class="fields">
        <label>Description
          <input name="description" data-testid="schedule-description" [(ngModel)]="form.description" />
        </label>
        <label>Machine
          <select name="machine" data-testid="schedule-machine" [(ngModel)]="form.machine">
            <option value="">choose a machine</option>
            @for (m of machines; track m.key) {
              <option [value]="m.key">{{ m.label }}</option>
            }
          </select>
        </label>
        <label>Start date
          <span class="pair">
            <input name="startDate" data-testid="schedule-date" placeholder="yyyy-mm-dd" [matDatepicker]="picker" [(ngModel)]="form.startDate" />
            <mat-datepicker-toggle [for]="picker"></mat-datepicker-toggle>
            <mat-datepicker #picker></mat-datepicker>
          </span>
        </label>
        <label>Duration
          <span class="pair">
            <input name="duration" type="number" data-testid="schedule-duration" [(ngModel)]="form.duration" />
            <select name="durationUnit" data-testid="schedule-duration-unit" aria-label="Duration unit" [(ngModel)]="form.durationUnit">
              @for (u of durationUnits; track u) {
                <option [value]="u">{{ u }}</option>
              }
            </select>
          </span>
        </label>
        <label>Repeat every
          <span class="pair">
            <input name="repeatEvery" type="number" data-testid="schedule-repeat" [(ngModel)]="form.repeatEvery" />
            <select name="repeatUnit" data-testid="schedule-repeat-unit" aria-label="Interval unit" [(ngModel)]="form.repeatUnit">
              @for (u of repeatUnits; track u) {
                <option [value]="u">{{ u }}</option>
              }
            </select>
          </span>
        </label>
      </div>
      @if (message) {
        <p class="message" role="alert" data-testid="schedule-message">{{ message }}</p>
      }
      <button mat-flat-button color="primary" type="submit" data-testid="schedule-create" [disabled]="creating">Create</button>
      <a mat-stroked-button data-testid="schedule-export" [href]="exportUrl" download="schedules.csv">Export CSV</a>
    </form>

    <div class="planning">
      <app-month-calendar (selected)="details($event)" />
      <app-schedule-lists (edit)="edit($event)" />
    </div>
  `,
  styles: [
    `
      .create { margin: 8px 0 24px; }
      .planning { display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start; }
      app-month-calendar { flex: 1 1 640px; min-width: 0; }
      app-schedule-lists { flex: 0 1 260px; }
      .fields { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 12px 16px; margin-bottom: 12px; }
      label { display: flex; flex-direction: column; gap: 4px; font-size: 0.9rem; }
      .pair { display: flex; align-items: center; gap: 6px; }
      .pair input { flex: 1; min-width: 0; }
      .pair mat-datepicker-toggle { margin: -8px 0; }
      input, select { padding: 6px 8px; font: inherit; }
      .message { color: #b3261e; font-weight: 500; }
      a { margin-left: 8px; }
    `,
  ],
})
export class SchedulingOverviewComponent {
  private readonly schedules = inject(ScheduleService);
  private readonly dialog = inject(MatDialog);

  readonly machines = SCHEDULE_MACHINES;
  readonly durationUnits = DURATION_UNITS;
  readonly repeatUnits = REPEAT_UNITS;
  readonly exportUrl = SCHEDULE_EXPORT_URL;

  form: ScheduleForm = emptyForm();
  message: string | null = null;
  creating = false;

  details(occurrence: Occurrence): void {
    openScheduleDetails(this.dialog, occurrence.scheduleId, occurrence.start);
  }

  edit(scheduleId: number): void {
    openScheduleEdit(this.dialog, scheduleId);
  }

  create(): void {
    this.message = validate(this.form);
    if (this.message) {
      return;
    }
    this.creating = true;
    this.schedules.create(toRequest(this.form)).subscribe({
      next: () => {
        this.creating = false;
        this.form = emptyForm();
      },
      error: (e) => {
        this.creating = false;
        this.message = e?.error?.message ?? 'The schedule could not be created.';
      },
    });
  }
}
