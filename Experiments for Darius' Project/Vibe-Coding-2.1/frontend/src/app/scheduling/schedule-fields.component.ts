import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DateAdapter, MAT_DATE_FORMATS } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

import { ISO_DATE_FORMATS, IsoDateAdapter } from './iso-date-adapter';
import { SCHEDULE_MACHINES } from './schedule-machines';
import { DURATION_UNITS, REPEAT_UNITS, ScheduleForm } from './schedule-form';

/** The fields that creating and editing a schedule share (SRS SCH-1). They write into the given form. */
@Component({
  selector: 'app-schedule-fields',
  standalone: true,
  imports: [FormsModule, MatDatepickerModule, MatFormFieldModule, MatInputModule, MatSelectModule],
  providers: [
    { provide: DateAdapter, useClass: IsoDateAdapter },
    { provide: MAT_DATE_FORMATS, useValue: ISO_DATE_FORMATS }
  ],
  template: `
    <div class="fields">
      <mat-form-field class="wide">
        <mat-label>Description</mat-label>
        <input matInput name="description" [(ngModel)]="form.description">
      </mat-form-field>
      <mat-form-field>
        <mat-label>Machine</mat-label>
        <mat-select name="machine" [(ngModel)]="form.machine">
          @for (machine of machines; track machine.key) {
            <mat-option [value]="machine.key">{{ machine.label }}</mat-option>
          }
        </mat-select>
      </mat-form-field>
      <mat-form-field>
        <mat-label>Start date</mat-label>
        <input matInput name="startDate" placeholder="yyyy-MM-dd" [matDatepicker]="picker"
               [(ngModel)]="form.startDate">
        <mat-datepicker-toggle matIconSuffix [for]="picker">
          <i matDatepickerToggleIcon class="fa fa-calendar" aria-hidden="true"></i>
        </mat-datepicker-toggle>
        <mat-datepicker #picker />
      </mat-form-field>
      <mat-form-field>
        <mat-label>Duration</mat-label>
        <input matInput type="number" min="1" name="duration" [(ngModel)]="form.duration">
      </mat-form-field>
      <mat-form-field>
        <mat-label>Duration unit</mat-label>
        <mat-select name="durationUnit" [(ngModel)]="form.durationUnit">
          @for (unit of durationUnits; track unit) {
            <mat-option [value]="unit">{{ unit }}</mat-option>
          }
        </mat-select>
      </mat-form-field>
      <mat-form-field>
        <mat-label>Repeat every</mat-label>
        <input matInput type="number" min="1" name="repeatEvery" [(ngModel)]="form.repeatEvery">
      </mat-form-field>
      <mat-form-field>
        <mat-label>Interval unit</mat-label>
        <mat-select name="repeatUnit" [(ngModel)]="form.repeatUnit">
          @for (unit of repeatUnits; track unit) {
            <mat-option [value]="unit">{{ unit }}</mat-option>
          }
        </mat-select>
      </mat-form-field>
    </div>
  `,
  styles: [`
    .fields { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 0 16px; }
    .wide { grid-column: span 2; }
    @media (max-width: 500px) { .wide { grid-column: auto; } }
    mat-datepicker-toggle .fa { font-size: 18px; vertical-align: middle; }
  `]
})
export class ScheduleFieldsComponent {
  @Input({ required: true }) form!: ScheduleForm;

  readonly machines = SCHEDULE_MACHINES;
  readonly durationUnits = DURATION_UNITS;
  readonly repeatUnits = REPEAT_UNITS;
}
