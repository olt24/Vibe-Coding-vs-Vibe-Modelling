import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { Subscription, merge, startWith, switchMap } from 'rxjs';
import { LiveDataService } from '../core/live-data.service';
import { Schedule } from '../core/models';
import { DURATION_UNITS, REPEAT_UNITS, SCHEDULE_MACHINES, machineOf } from './schedule-config';
import { EditForm, formOf, toUpdate, validateEdit } from './schedule-edit';
import { amountText, dateTimeText } from './schedule-lists';
import { ScheduleService } from './schedule.service';
import { SlotSuggestionsComponent } from './slot-suggestions.component';

export interface ScheduleDialogData {
  scheduleId: number;
  /** The selected occurrence, yyyy-MM-ddTHH:mm (details only). */
  occurrence?: string;
}

/** One schedule, reached from a calendar occurrence, with Edit and Delete (SCH-4). */
@Component({
  selector: 'app-schedule-details-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title data-testid="schedule-details-title">{{ schedule?.description ?? 'Schedule' }}</h2>
    <mat-dialog-content>
      @if (schedule) {
        <table>
          @for (row of rows(schedule); track row.label) {
            <tr><th scope="row">{{ row.label }}</th><td [attr.data-testid]="'schedule-' + row.key">{{ row.value }}</td></tr>
          }
        </table>
        @if (!schedule.exactTimeSpecified) {
          <p class="hint" data-testid="schedule-hint">
            <i class="fa fa-exclamation-triangle" aria-hidden="true"></i>
            The time is not fixed yet. Edit the schedule and set its time.
          </p>
        }
      } @else if (missing) {
        <p data-testid="schedule-missing">This schedule no longer exists.</p>
      }
      @if (error) {
        <p class="error" role="alert">{{ error }}</p>
      }
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      @if (schedule) {
        @if (confirming) {
          <button mat-flat-button color="warn" data-testid="schedule-delete-confirm" (click)="remove()">
            Delete all occurrences
          </button>
        } @else {
          <button mat-button color="warn" data-testid="schedule-delete" (click)="confirming = true">Delete</button>
        }
        <button mat-flat-button color="primary" data-testid="schedule-edit" (click)="edit()">Edit</button>
      }
      <button mat-button mat-dialog-close data-testid="schedule-close">Close</button>
    </mat-dialog-actions>
  `,
  styles: [
    `
      th { text-align: left; padding: 4px 24px 4px 0; font-weight: 500; }
      .hint { color: #b45309; }
      .error { color: #b3261e; }
    `,
  ],
})
export class ScheduleDetailsDialogComponent implements OnInit, OnDestroy {
  private readonly schedules = inject(ScheduleService);
  private readonly live = inject(LiveDataService);
  private readonly dialog = inject(MatDialog);
  private readonly ref = inject<MatDialogRef<ScheduleDetailsDialogComponent>>(MatDialogRef);
  private readonly data = inject<ScheduleDialogData>(MAT_DIALOG_DATA);
  private subscription?: Subscription;

  schedule: Schedule | null = null;
  missing = false;
  confirming = false;
  error: string | null = null;

  ngOnInit(): void {
    this.subscription = merge(this.live.schedulesChanged$, this.schedules.changed$)
      .pipe(
        startWith(undefined),
        switchMap(() => this.schedules.list()),
      )
      .subscribe((all) => {
        this.schedule = all.find((s) => s.scheduleId === this.data.scheduleId) ?? null;
        this.missing = this.schedule === null;
      });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  rows(s: Schedule): { key: string; label: string; value: string }[] {
    return [
      { key: 'machine', label: 'Machine', value: machineOf(s.machine).label },
      { key: 'start', label: 'Start', value: dateTimeText(s.startTime) },
      { key: 'occurrence', label: 'Selected occurrence', value: dateTimeText(this.data.occurrence ?? s.startTime) },
      { key: 'duration', label: 'Duration', value: amountText(s.duration, s.durationUnit) },
      { key: 'interval', label: 'Repeats every', value: amountText(s.repeatEvery, s.repeatUnit) },
      { key: 'apply', label: 'Applied to monitoring', value: s.applyToMonitoring ? 'yes' : 'no' },
    ];
  }

  edit(): void {
    this.ref.close();
    openScheduleEdit(this.dialog, this.data.scheduleId);
  }

  remove(): void {
    this.subscription?.unsubscribe(); // the deletion itself must not show "no longer exists"
    this.schedules.delete(this.data.scheduleId).subscribe({
      next: () => this.ref.close(),
      error: (e) => (this.error = e?.error?.message ?? 'The schedule could not be deleted.'),
    });
  }
}

/** Changes every field of a schedule, its start date and time and whether it is applied (SCH-5). */
@Component({
  selector: 'app-schedule-edit-dialog',
  standalone: true,
  imports: [FormsModule, MatDialogModule, MatButtonModule, MatDatepickerModule, SlotSuggestionsComponent],
  template: `
    <h2 mat-dialog-title>Edit schedule</h2>
    <mat-dialog-content>
      @if (form) {
        <div class="fields">
          <label>Description
            <input data-testid="edit-description" [(ngModel)]="form.description" />
          </label>
          <label>Machine
            <select data-testid="edit-machine" [(ngModel)]="form.machine">
              @for (m of machines; track m.key) {
                <option [value]="m.key">{{ m.label }}</option>
              }
            </select>
          </label>
          <label>Start date
            <span class="pair">
              <input data-testid="edit-date" placeholder="yyyy-mm-dd" [matDatepicker]="picker" [(ngModel)]="form.startDate" />
              <mat-datepicker-toggle [for]="picker"></mat-datepicker-toggle>
              <mat-datepicker #picker></mat-datepicker>
            </span>
          </label>
          <label>Start time
            <input type="time" data-testid="edit-time" [(ngModel)]="form.time" />
          </label>
          <label>Duration
            <span class="pair">
              <input type="number" data-testid="edit-duration" [(ngModel)]="form.duration" />
              <select data-testid="edit-duration-unit" aria-label="Duration unit" [(ngModel)]="form.durationUnit">
                @for (u of durationUnits; track u) {
                  <option [value]="u">{{ u }}</option>
                }
              </select>
            </span>
          </label>
          <label>Repeat every
            <span class="pair">
              <input type="number" data-testid="edit-repeat" [(ngModel)]="form.repeatEvery" />
              <select data-testid="edit-repeat-unit" aria-label="Interval unit" [(ngModel)]="form.repeatUnit">
                @for (u of repeatUnits; track u) {
                  <option [value]="u">{{ u }}</option>
                }
              </select>
            </span>
          </label>
          <label class="inline">
            <input type="checkbox" data-testid="edit-apply" [(ngModel)]="form.applyToMonitoring" /> Apply to monitoring
          </label>
        </div>
        <app-slot-suggestions [duration]="form.duration" [unit]="form.durationUnit" (picked)="pick($event)" />
      }
      @if (message) {
        <p class="error" role="alert" data-testid="edit-message">{{ message }}</p>
      }
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close data-testid="edit-cancel">Cancel</button>
      <button mat-flat-button color="primary" data-testid="edit-save" [disabled]="!form || saving" (click)="save()">Save</button>
    </mat-dialog-actions>
  `,
  styles: [
    `
      .fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 16px; }
      label { display: flex; flex-direction: column; gap: 4px; font-size: 0.9rem; }
      label.inline { flex-direction: row; align-items: center; gap: 6px; }
      .pair { display: flex; align-items: center; gap: 6px; }
      .pair input { flex: 1; min-width: 0; }
      .pair mat-datepicker-toggle { margin: -8px 0; }
      input, select { padding: 6px 8px; font: inherit; min-width: 0; box-sizing: border-box; }
      .error { color: #b3261e; }
    `,
  ],
})
export class ScheduleEditDialogComponent implements OnInit {
  private readonly schedules = inject(ScheduleService);
  private readonly ref = inject<MatDialogRef<ScheduleEditDialogComponent>>(MatDialogRef);
  private readonly data = inject<ScheduleDialogData>(MAT_DIALOG_DATA);

  readonly machines = SCHEDULE_MACHINES;
  readonly durationUnits = DURATION_UNITS;
  readonly repeatUnits = REPEAT_UNITS;

  /** Filled once, so a change pushed meanwhile does not overwrite what the user types. */
  form: EditForm | null = null;
  message: string | null = null;
  saving = false;
  /** A suggested slot was chosen during this edit; it confirms even an unchanged time (I-19). */
  private timePicked = false;

  ngOnInit(): void {
    this.schedules.list().subscribe({
      next: (all) => {
        const schedule = all.find((s) => s.scheduleId === this.data.scheduleId);
        if (schedule) {
          this.form = formOf(schedule);
        } else {
          this.message = 'This schedule no longer exists.';
        }
      },
      error: () => (this.message = 'The schedule could not be loaded.'),
    });
  }

  /** Sets only the time of day; the date stays. */
  pick(time: string): void {
    if (this.form) {
      this.form.time = time;
      this.timePicked = true;
    }
  }

  save(): void {
    if (!this.form) {
      return;
    }
    this.message = validateEdit(this.form);
    if (this.message) {
      return;
    }
    this.saving = true;
    this.schedules.update(this.data.scheduleId, toUpdate(this.form, this.timePicked)).subscribe({
      next: () => this.ref.close(),
      error: (e) => {
        this.saving = false;
        this.message = e?.error?.message ?? 'The schedule could not be saved.';
      },
    });
  }
}

export function openScheduleDetails(dialog: MatDialog, scheduleId: number, occurrence: string) {
  return dialog.open(ScheduleDetailsDialogComponent, {
    data: { scheduleId, occurrence } satisfies ScheduleDialogData,
    width: '460px',
    autoFocus: 'dialog',
  });
}

export function openScheduleEdit(dialog: MatDialog, scheduleId: number) {
  return dialog.open(ScheduleEditDialogComponent, {
    data: { scheduleId } satisfies ScheduleDialogData,
    width: '620px',
    maxWidth: '95vw',
    autoFocus: 'dialog',
  });
}
