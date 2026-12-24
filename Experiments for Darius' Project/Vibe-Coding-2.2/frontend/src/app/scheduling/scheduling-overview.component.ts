import { Component, computed, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerInputEvent, MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EMPTY, catchError, interval, map, merge, of, startWith, switchMap } from 'rxjs';
import { DURATION_UNITS, Occurrence, REPEAT_UNITS, SCHEDULE_MACHINES, ScheduleView } from '../core/schedule.models';
import { ScheduleService } from '../core/schedule.service';
import {
  CalendarDay, groupByDay, gridRange, isoDate, Month, monthGrid, monthOf, monthTitle, shiftMonth, VISIBLE_PER_DAY,
} from './calendar';
import { ScheduleDetailsDialogComponent } from './schedule-details-dialog.component';
import { ScheduleEditDialogComponent } from './schedule-edit-dialog.component';
import { emptyScheduleForm, plural, ScheduleForm, toScheduleBody, validateSchedule } from './schedule-form';
import { confirmedPreview, displayTime, unconfirmedPreview } from './schedule-lists';

/** SCH-1, SCH-2, SCH-7: create schedules, see all occurrences in a month calendar, export the CSV. */
@Component({
  selector: 'app-scheduling-overview',
  standalone: true,
  imports: [MatDatepickerModule, MatDialogModule],
  providers: [provideNativeDateAdapter()],
  template: `
    <h1>Scheduling overview</h1>

    <form class="form" data-testid="schedule-form" (submit)="create($event)" novalidate>
      <h2>New schedule</h2>
      <div class="grid">
        <label>Description
          <input type="text" data-testid="sch-description" [value]="form().description" (input)="patch({ description: text($event) })" />
        </label>
        <label>Machine
          <select data-testid="sch-machine" (change)="patch({ machine: text($event) })">
            <option value="" [selected]="form().machine === ''">Choose a machine</option>
            @for (m of machines; track m.key) {
              <option [value]="m.key" [selected]="form().machine === m.key">{{ m.label }}</option>
            }
          </select>
        </label>
        <label>Start date
          <span class="date">
            <input data-testid="sch-date" [matDatepicker]="picker" [value]="pickedDate()" placeholder="MM/DD/YYYY"
                   (dateInput)="pick($event)" (dateChange)="pick($event)" />
            <mat-datepicker-toggle [for]="picker" data-testid="sch-date-toggle"></mat-datepicker-toggle>
            <mat-datepicker #picker></mat-datepicker>
          </span>
        </label>
        <label>Duration
          <span class="pair">
            <input type="number" data-testid="sch-duration" [value]="show(form().duration)" (input)="patch({ duration: num($event) })" />
            <select data-testid="sch-duration-unit" (change)="patch({ durationUnit: text($event) })">
              @for (u of durationUnits; track u) {
                <option [value]="u" [selected]="form().durationUnit === u">{{ u }}</option>
              }
            </select>
          </span>
        </label>
        <label>Repeat every
          <span class="pair">
            <input type="number" data-testid="sch-every" [value]="show(form().repeatEvery)" (input)="patch({ repeatEvery: num($event) })" />
            <select data-testid="sch-every-unit" (change)="patch({ repeatUnit: text($event) })">
              @for (u of repeatUnits; track u) {
                <option [value]="u" [selected]="form().repeatUnit === u">{{ u }}</option>
              }
            </select>
          </span>
        </label>
      </div>
      @if (error()) {
        <p class="error" role="alert" data-testid="sch-error">{{ error() }}</p>
      }
      <button type="submit" class="create" data-testid="sch-create">Create schedule</button>
    </form>

    <div class="calendar-bar">
      <h2 data-testid="cal-title">{{ title() }}</h2>
      <button type="button" data-testid="cal-prev" (click)="move(-1)">Previous</button>
      <button type="button" data-testid="cal-today" (click)="goToday()">Today</button>
      <button type="button" data-testid="cal-next" (click)="move(1)">Next</button>
      <a class="export" data-testid="sch-export" href="/api/schedules/export" download="schedules.csv">Export CSV</a>
    </div>

    <div class="layout">
    <div class="calendar" data-testid="calendar">
      @for (name of weekdays; track name) {
        <div class="weekday">{{ name }}</div>
      }
      @for (day of days(); track day.date) {
        <div class="day" [class.outside]="!day.inMonth" [class.today]="day.date === today" data-testid="cal-day" [attr.data-date]="day.date">
          <span class="number">{{ day.day }}</span>
          @for (o of shownFor(day); track $index) {
            <div class="occurrence" data-testid="cal-occurrence" tabindex="0" role="button" (click)="openDetails(o.scheduleId)"
                 (keydown.enter)="openDetails(o.scheduleId)" [attr.data-schedule]="o.scheduleId" [attr.data-machine]="o.machine"
                 [attr.data-unconfirmed]="!o.exactTimeSpecified" [style.border-left-color]="color(o.machine).border"
                 [style.background]="color(o.machine).background" [title]="label(o)">
              @if (!o.exactTimeSpecified) {
                <i class="fa fa-exclamation-triangle warn" aria-label="Unconfirmed" data-testid="cal-warning"></i>
              }
              <span class="text">{{ o.startTime.slice(11) }} {{ o.description }} · {{ machineName(o.machine) }}</span>
            </div>
          }
          @if (hidden(day) > 0) {
            <button type="button" class="more" data-testid="cal-more" (click)="toggleDay(day.date)">
              {{ expanded() === day.date ? 'Show fewer' : '+' + hidden(day) + ' more' }}
            </button>
          }
        </div>
      }
    </div>

    <aside class="lists">
      <section data-testid="confirmed-list">
        <h3>Confirmed</h3>
        @for (s of confirmed(); track s.id) {
          <div class="item" data-testid="confirmed-item" [attr.data-schedule]="s.id">
            <strong>{{ machineName(s.machine) }}</strong>
            <span>{{ plural(s.duration, s.durationUnit) }}</span>
            <span class="when" data-testid="confirmed-next">{{ time(s.nextOccurrence) }}</span>
          </div>
        } @empty {
          <p class="none" data-testid="confirmed-empty">No confirmed schedules.</p>
        }
      </section>
      <section data-testid="unconfirmed-list">
        <h3>Unconfirmed</h3>
        @for (s of unconfirmed(); track s.id) {
          <div class="item" data-testid="unconfirmed-item" [attr.data-schedule]="s.id">
            <i class="fa fa-exclamation-triangle warn" aria-label="Unconfirmed" data-testid="unconfirmed-warning"></i>
            <strong>{{ machineName(s.machine) }}</strong>
            <span>{{ plural(s.duration, s.durationUnit) }}</span>
            <button type="button" data-testid="unconfirmed-edit" (click)="edit(s)">Edit</button>
          </div>
        } @empty {
          <p class="none" data-testid="unconfirmed-empty">No unconfirmed schedules.</p>
        }
      </section>
    </aside>
    </div>
  `,
  styles: [
    `
      .form { background: #fff; border: 1px solid #ccc; border-radius: 8px; padding: 8px 16px 16px; max-width: 900px; margin-bottom: 16px; }
      .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 12px 16px; }
      label { display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: #444; }
      input, select { font: inherit; padding: 6px 8px; border: 1px solid #bbb; border-radius: 4px; }
      .pair, .date { display: flex; gap: 6px; align-items: center; }
      .pair input { width: 90px; }
      .error { color: #b71c1c; background: #ffebee; border: 1px solid #ef9a9a; border-radius: 4px; padding: 8px 12px; margin: 12px 0 0; }
      .create { margin-top: 14px; font: inherit; padding: 8px 24px; border: 0; border-radius: 4px; background: #1565c0; color: #fff; cursor: pointer; }
      .calendar-bar { display: flex; align-items: center; gap: 12px; margin-top: 8px; }
      .calendar-bar h2 { margin: 0 12px 0 0; min-width: 190px; }
      .calendar-bar button, .export { font: inherit; padding: 6px 12px; cursor: pointer; }
      .export { margin-left: auto; border: 1px solid #888; border-radius: 3px; background: #efefef; color: #000; text-decoration: none; }
      .layout { display: grid; grid-template-columns: minmax(0, 1fr) 280px; gap: 16px; align-items: start; margin-top: 10px; }
      .lists h3 { margin: 0 0 6px; }
      .lists section { background: #fff; border: 1px solid #ccc; border-radius: 8px; padding: 8px 12px 12px; margin-bottom: 12px; }
      .item { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; padding: 6px 0; border-bottom: 1px solid #eee; font-size: 14px; }
      .item .when { width: 100%; color: #555; font-size: 13px; }
      .item button { margin-left: auto; font: inherit; font-size: 13px; cursor: pointer; }
      .none { color: #777; font-size: 13px; margin: 4px 0; }
      .calendar { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 1px; background: #ccc; border: 1px solid #ccc; }
      .weekday { background: #f5f5f5; padding: 6px; font-size: 13px; font-weight: 500; text-align: center; }
      .day { background: #fff; min-height: 110px; padding: 4px; display: flex; flex-direction: column; gap: 2px; }
      .day.outside { background: #fafafa; color: #888; }
      .day.today .number { background: #1565c0; color: #fff; border-radius: 10px; padding: 0 6px; }
      .number { font-size: 12px; align-self: flex-start; }
      .occurrence { border-left: 4px solid; padding: 1px 4px; font-size: 12px; border-radius: 2px; overflow-wrap: anywhere; color: #222; }
      .warn { color: #e65100; margin-right: 3px; }
      .more { font: inherit; font-size: 12px; text-align: left; border: 0; background: none; color: #1565c0; cursor: pointer; padding: 0 4px; }
    `,
  ],
})
export class SchedulingOverviewComponent {
  private readonly schedules = inject(ScheduleService);
  private readonly dialog = inject(MatDialog);

  readonly machines = SCHEDULE_MACHINES;
  readonly durationUnits = DURATION_UNITS;
  readonly repeatUnits = REPEAT_UNITS;
  readonly weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  readonly today = isoDate(new Date());

  readonly form = signal<ScheduleForm>(emptyScheduleForm());
  readonly error = signal<string | null>(null);

  readonly month = signal<Month>(monthOf(new Date()));
  readonly title = computed(() => monthTitle(this.month()));
  private readonly grid = computed(() => monthGrid(this.month()));
  readonly days = computed<CalendarDay[]>(() => this.grid().flat());
  private readonly range = computed(() => gridRange(this.grid()));

  private readonly occurrences = toSignal(
    merge(
      toObservable(this.range),
      this.schedules.changes$.pipe(map(() => this.range())),
    ).pipe(
      switchMap((r) => this.schedules.occurrences(r.from, r.to).pipe(catchError(() => of([] as Occurrence[])))),
    ),
    { initialValue: [] as Occurrence[] },
  );
  /** All schedules, fetched again every 60 s, after a `schedules` message and after a reconnect (SCH-3). */
  private readonly all = toSignal(
    merge(interval(60_000), this.schedules.changes$).pipe(
      startWith(0),
      switchMap(() => this.schedules.list().pipe(catchError(() => EMPTY))),
    ),
    { initialValue: [] as ScheduleView[] },
  );
  readonly confirmed = computed(() => confirmedPreview(this.all()));
  readonly unconfirmed = computed(() => unconfirmedPreview(this.all()));
  private readonly byDay = computed(() => groupByDay(this.occurrences()));
  /** The day whose occurrences are all shown. */
  readonly expanded = signal<string | null>(null);

  constructor() {
    this.schedules.connect();
  }

  /** The date picked or typed, as a Date for the picker. */
  pickedDate(): Date | null {
    const d = this.form().startDate;
    return d === '' ? null : new Date(Number(d.slice(0, 4)), Number(d.slice(5, 7)) - 1, Number(d.slice(8, 10)));
  }

  pick(event: MatDatepickerInputEvent<Date>): void {
    this.patch({ startDate: event.value ? isoDate(event.value) : '' });
  }

  patch(change: Partial<ScheduleForm>): void {
    this.form.update((f) => ({ ...f, ...change }));
  }

  create(event: Event): void {
    event.preventDefault();
    const problem = validateSchedule(this.form());
    this.error.set(problem);
    if (problem) {
      return;
    }
    this.schedules.create(toScheduleBody(this.form())).subscribe({
      next: () => {
        this.form.set(emptyScheduleForm());
      },
      error: (e) => this.error.set(e?.error?.message ?? 'The schedule could not be created.'),
    });
  }

  /** Details of a selected occurrence (SCH-4). */
  openDetails(scheduleId: number): void {
    const schedule = this.all().find((s) => s.id === scheduleId);
    if (schedule) {
      ScheduleDetailsDialogComponent.open(this.dialog, schedule);
    }
  }

  edit(schedule: ScheduleView): void {
    ScheduleEditDialogComponent.open(this.dialog, schedule);
  }

  plural = plural;

  time(value: string | null): string {
    return value === null ? '' : displayTime(value);
  }

  move(delta: number): void {
    this.month.update((m) => shiftMonth(m, delta));
    this.expanded.set(null);
  }

  goToday(): void {
    this.month.set(monthOf(new Date()));
    this.expanded.set(null);
  }

  private of(day: CalendarDay): Occurrence[] {
    return this.byDay().get(day.date) ?? [];
  }

  /** The first occurrences of a day, or all of them when the day is expanded. */
  shownFor(day: CalendarDay): Occurrence[] {
    const all = this.of(day);
    return this.expanded() === day.date ? all : all.slice(0, VISIBLE_PER_DAY);
  }

  hidden(day: CalendarDay): number {
    return Math.max(0, this.of(day).length - VISIBLE_PER_DAY);
  }

  toggleDay(date: string): void {
    this.expanded.update((d) => (d === date ? null : date));
  }

  color(machine: string) {
    return this.machines.find((m) => m.key === machine) ?? { border: '#777', background: '#eee' };
  }

  machineName(machine: string): string {
    return this.machines.find((m) => m.key === machine)?.label ?? machine;
  }

  label(o: Occurrence): string {
    return `${o.startTime.replace('T', ' ')} ${o.description} (${this.machineName(o.machine)})${o.exactTimeSpecified ? '' : ' - unconfirmed'}`;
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
}
