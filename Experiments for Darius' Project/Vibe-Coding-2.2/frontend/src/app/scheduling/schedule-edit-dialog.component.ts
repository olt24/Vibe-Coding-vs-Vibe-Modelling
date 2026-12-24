import { Component, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerInputEvent, MatDatepickerModule } from '@angular/material/datepicker';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { EMPTY, Observable, catchError, debounceTime, filter, switchMap } from 'rxjs';
import { DURATION_UNITS, REPEAT_UNITS, SCHEDULE_MACHINES, ScheduleView, SlotView, SuggestionsView } from '../core/schedule.models';
import { ScheduleService } from '../core/schedule.service';
import { PLOTLY_LOADER } from '../shared/plotly';
import { isoDate } from './calendar';
import { editFormOf, ScheduleEditForm, toUpdateBody, validateEdit } from './schedule-form';
import { chartOf, depletionLabel, slotRange } from './suggestions';

export interface ScheduleEditData {
  schedule: ScheduleView;
}

/** SCH-5: changes all fields of a schedule, its start date and time, and whether it is applied to monitoring. */
@Component({
  selector: 'app-schedule-edit-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, MatDatepickerModule],
  providers: [provideNativeDateAdapter()],
  template: `
    <h2 mat-dialog-title>Edit schedule</h2>
    <mat-dialog-content data-testid="schedule-edit">
      <div class="grid">
        <label>Description
          <input type="text" data-testid="se-description" [value]="form().description" (input)="patch({ description: text($event) })" />
        </label>
        <label>Machine
          <select data-testid="se-machine" (change)="patch({ machine: text($event) })">
            @for (m of machines; track m.key) {
              <option [value]="m.key" [selected]="form().machine === m.key">{{ m.label }}</option>
            }
          </select>
        </label>
        <label>Start date
          <span class="date">
            <input data-testid="se-date" [matDatepicker]="picker" [value]="pickedDate()" placeholder="MM/DD/YYYY"
                   (dateInput)="pick($event)" (dateChange)="pick($event)" />
            <mat-datepicker-toggle [for]="picker"></mat-datepicker-toggle>
            <mat-datepicker #picker></mat-datepicker>
          </span>
        </label>
        <label>Start time
          <input type="time" data-testid="se-time" [value]="form().startTimeOfDay" (input)="patch({ startTimeOfDay: text($event) })" />
        </label>
        <label>Duration
          <span class="pair">
            <input type="number" data-testid="se-duration" [value]="show(form().duration)" (input)="patch({ duration: num($event) })" />
            <select data-testid="se-duration-unit" (change)="patch({ durationUnit: text($event) })">
              @for (u of durationUnits; track u) {
                <option [value]="u" [selected]="form().durationUnit === u">{{ u }}</option>
              }
            </select>
          </span>
        </label>
        <label>Repeat every
          <span class="pair">
            <input type="number" data-testid="se-every" [value]="show(form().repeatEvery)" (input)="patch({ repeatEvery: num($event) })" />
            <select data-testid="se-every-unit" (change)="patch({ repeatUnit: text($event) })">
              @for (u of repeatUnits; track u) {
                <option [value]="u" [selected]="form().repeatUnit === u">{{ u }}</option>
              }
            </select>
          </span>
        </label>
      </div>
      <label class="check">
        <input type="checkbox" data-testid="se-applied" [checked]="form().applyToMonitoring"
               (change)="patch({ applyToMonitoring: checked($event) })" /> Apply to monitoring
      </label>
      <section class="planner" data-testid="se-planner">
        <h3>Maintenance window</h3>
        <div class="window">
          <label>Peak window from
            <input type="time" data-testid="se-window-start" [value]="windowStart()" (input)="windowStart.set(text($event))" />
          </label>
          <label>to
            <input type="time" data-testid="se-window-end" [value]="windowEnd()" (input)="windowEnd.set(text($event))" />
          </label>
        </div>
        <div #chart class="chart" data-testid="se-chart"></div>
        <div class="slots" data-testid="se-slots">
          @if (suggestions(); as s) {
            <button type="button" class="slot best" data-testid="se-slot-best" (click)="pickSlot(s.best)">
              Best <strong data-testid="se-slot-best-range">{{ range(s.best) }}</strong>
              <span data-testid="se-slot-best-depletion">{{ depletion(s.best) }}</span> depletion
            </button>
            @if (s.alternative; as alt) {
              <button type="button" class="slot alt" data-testid="se-slot-alt" (click)="pickSlot(alt)">
                Alternative <strong data-testid="se-slot-alt-range">{{ range(alt) }}</strong>
                <span data-testid="se-slot-alt-depletion">{{ depletion(alt) }}</span> depletion
              </button>
            }
          } @else {
            <span class="none">Suggestions are loading...</span>
          }
        </div>
      </section>
      @if (error()) {
        <p class="error" role="alert" data-testid="se-error">{{ error() }}</p>
      }
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-flat-button color="primary" data-testid="se-save" (click)="save()">Save</button>
      <button mat-button data-testid="se-cancel" (click)="ref.close()">Cancel</button>
    </mat-dialog-actions>
  `,
  styles: [
    `
      .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px 16px; padding-top: 4px; }
      label { display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: #444; }
      label.check { flex-direction: row; align-items: center; gap: 8px; margin-top: 14px; font-size: 14px; color: #222; }
      input, select { font: inherit; padding: 6px 8px; border: 1px solid #bbb; border-radius: 4px; }
      input[type=checkbox] { padding: 0; }
      .pair, .date { display: flex; gap: 6px; align-items: center; }
      .pair input { width: 90px; }
      .planner { margin-top: 16px; border-top: 1px solid #ddd; padding-top: 8px; }
      .planner h3 { margin: 0 0 8px; }
      .window { display: flex; gap: 16px; }
      .chart { min-height: 230px; }
      .slots { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 6px; }
      .slot { font: inherit; cursor: pointer; padding: 6px 12px; border-radius: 4px; border: 1px solid #888; background: #fff; display: flex; gap: 8px; align-items: baseline; }
      .slot.best { border-color: #2e7d32; background: #e8f5e9; }
      .slot.alt { border-color: #1565c0; background: #e3f2fd; }
      .none { color: #777; }
      .error { color: #b71c1c; background: #ffebee; border: 1px solid #ef9a9a; border-radius: 4px; padding: 8px 12px; }
    `,
  ],
})
export class ScheduleEditDialogComponent {
  private readonly data = inject<ScheduleEditData>(MAT_DIALOG_DATA);
  private readonly service = inject(ScheduleService);
  readonly ref = inject(MatDialogRef<ScheduleEditDialogComponent, boolean>);

  readonly machines = SCHEDULE_MACHINES;
  readonly durationUnits = DURATION_UNITS;
  readonly repeatUnits = REPEAT_UNITS;
  readonly form = signal<ScheduleEditForm>(editFormOf(this.data.schedule));
  readonly error = signal<string | null>(null);

  /** The peak window of SCH-6; not stored with the schedule. */
  readonly windowStart = signal('08:00');
  readonly windowEnd = signal('16:00');
  /** A suggested slot was picked in this edit; it confirms the schedule on save even if the time is edited later (I-19). */
  private readonly picked = signal(false);

  private readonly plotly = inject(PLOTLY_LOADER);
  private readonly chart = viewChild<ElementRef<HTMLElement>>('chart');
  private readonly query = computed(() => {
    const f = this.form();
    return { duration: f.duration === null ? '' : String(f.duration), unit: f.durationUnit, windowStart: this.windowStart(), windowEnd: this.windowEnd() };
  });

  /** The suggestions for the duration and window currently in the form, fetched after a short pause (SCH-6). */
  readonly suggestions = toSignal(
    toObservable(this.query).pipe(
      filter((q) => /^\d{2}:\d{2}$/.test(q.windowStart) && /^\d{2}:\d{2}$/.test(q.windowEnd)),
      debounceTime(250),
      switchMap((q) => this.service.suggestions(q.duration, q.unit, q.windowStart, q.windowEnd).pipe(catchError(() => EMPTY))),
    ) as Observable<SuggestionsView | null>,
    { initialValue: null as SuggestionsView | null },
  );

  constructor() {
    effect(() => {
      const view = this.suggestions();
      const host = this.chart()?.nativeElement;
      if (view && host) {
        const { data, layout } = chartOf(view);
        void this.plotly().then((p) => p.react(host, data, layout, { displayModeBar: false, responsive: true }));
      }
    });
  }

  range = slotRange;
  depletion = depletionLabel;

  /** Picking a slot sets only the time of day of the start; the date stays (SCH-5). */
  pickSlot(slot: SlotView): void {
    this.patch({ startTimeOfDay: slot.start });
    this.picked.set(true);
  }

  pickedDate(): Date | null {
    const d = this.form().startDate;
    return d === '' ? null : new Date(Number(d.slice(0, 4)), Number(d.slice(5, 7)) - 1, Number(d.slice(8, 10)));
  }

  pick(event: MatDatepickerInputEvent<Date>): void {
    this.patch({ startDate: event.value ? isoDate(event.value) : '' });
  }

  patch(change: Partial<ScheduleEditForm>): void {
    this.form.update((f) => ({ ...f, ...change }));
  }

  save(): void {
    const problem = validateEdit(this.form());
    this.error.set(problem);
    if (problem) {
      return;
    }
    this.service.update(this.data.schedule.id, toUpdateBody(this.form(), this.picked())).subscribe({
      next: () => this.ref.close(true),
      error: (e) => this.error.set(e?.error?.message ?? 'The schedule could not be saved.'),
    });
  }

  show(value: number | null): string {
    return value === null ? '' : String(value);
  }

  text(event: Event): string {
    return (event.target as HTMLInputElement | HTMLSelectElement).value;
  }

  num(event: Event): number | null {
    const raw = this.text(event).trim();
    const value = raw === '' ? NaN : Number(raw);
    return Number.isNaN(value) ? null : value;
  }

  checked(event: Event): boolean {
    return (event.target as HTMLInputElement).checked;
  }

  static open(dialog: MatDialog, schedule: ScheduleView) {
    return dialog.open(ScheduleEditDialogComponent, {
      data: { schedule } satisfies ScheduleEditData,
      width: '760px',
      maxWidth: '95vw',
      autoFocus: false,
    });
  }
}
