import { Component, EventEmitter, OnDestroy, OnInit, Output, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Subject, Subscription, catchError, merge, of, switchMap } from 'rxjs';
import { LiveDataService } from '../core/live-data.service';
import { CalendarData, Occurrence } from '../core/models';
import { Month, WEEKDAYS, monthGrid, monthOf, monthTitle, shiftMonth } from './calendar';
import { dateKey, machineOf } from './schedule-config';
import { ScheduleService } from './schedule.service';

/** A month of occurrences, coloured per machine, with a warning mark on unconfirmed ones (SCH-2). */
@Component({
  selector: 'app-month-calendar',
  standalone: true,
  imports: [MatButtonModule],
  template: `
    <div class="bar">
      <button mat-stroked-button type="button" data-testid="calendar-previous" (click)="move(-1)">Previous</button>
      <button mat-stroked-button type="button" data-testid="calendar-today" (click)="goToday()">Today</button>
      <button mat-stroked-button type="button" data-testid="calendar-next" (click)="move(1)">Next</button>
      <h2 data-testid="calendar-title">{{ title() }}</h2>
    </div>
    <div class="grid" data-testid="calendar">
      @for (name of weekdays; track name) {
        <div class="weekday">{{ name }}</div>
      }
      @for (week of weeks; track week[0]) {
        @for (day of week; track day) {
          <div class="day" data-testid="calendar-day" [attr.data-date]="day" [class.outside]="outside(day)"
               [class.today]="day === today">
            <span class="number">{{ number(day) }}</span>
            @for (o of on(day); track o.scheduleId + o.start) {
              <button type="button" class="occurrence" data-testid="occurrence" [style.background-color]="colour(o)" [title]="label(o)"
                      (click)="selected.emit(o)">
                @if (!o.exactTimeSpecified) {
                  <i class="fa fa-exclamation-triangle" data-testid="warning-mark" role="img" aria-label="unconfirmed"></i>
                }
                {{ label(o) }}
              </button>
            }
          </div>
        }
      }
    </div>
  `,
  styles: [
    `
      .bar { display: flex; align-items: center; gap: 8px; }
      .bar h2 { margin: 0 0 0 8px; }
      .grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 1px; background: #ddd; border: 1px solid #ddd; margin-top: 8px; }
      .weekday { background: #f6f6f6; padding: 4px 6px; font-weight: 500; }
      .day { background: #fff; padding: 4px; min-height: 5rem; max-height: 9rem; overflow-y: auto; }
      .day.outside { background: #fafafa; color: #888; }
      .day.today .number { background: #1a56db; color: #fff; border-radius: 10px; padding: 0 6px; }
      .occurrence { color: #fff; border-radius: 3px; padding: 1px 4px; margin-top: 2px; font-size: 0.75rem; overflow-wrap: anywhere; display: block; width: 100%; border: none; text-align: left; cursor: pointer; font-family: inherit; }
      .occurrence .fa { color: #ffe082; margin-right: 2px; }
    `,
  ],
})
export class MonthCalendarComponent implements OnInit, OnDestroy {
  private readonly schedules = inject(ScheduleService);
  private readonly live = inject(LiveDataService);
  private readonly subscriptions = new Subscription();
  /** Each emission loads the shown month; a newer request replaces an unanswered one. */
  private readonly requests = new Subject<void>();
  private byDay = new Map<string, Occurrence[]>();
  private navigated = false;

  @Output() readonly selected = new EventEmitter<Occurrence>();

  readonly weekdays = WEEKDAYS;
  /** The backend's date; the browser's until the first answer. */
  today = dateKey(new Date());
  shown: Month = monthOf(this.today);
  weeks = monthGrid(this.shown);

  ngOnInit(): void {
    this.subscriptions.add(
      this.requests
        .pipe(
          switchMap(() =>
            this.schedules
              .occurrences(this.weeks[0][0], this.weeks[this.weeks.length - 1][6])
              .pipe(catchError(() => of(null))), // the next change or reconnect loads again
          ),
        )
        .subscribe((data) => data && this.show(data)),
    );
    this.subscriptions.add(merge(this.live.schedulesChanged$, this.schedules.changed$).subscribe(() => this.reload()));
    this.reload();
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  reload(): void {
    this.requests.next();
  }

  move(by: number): void {
    this.navigated = true;
    this.open(shiftMonth(this.shown, by));
  }

  goToday(): void {
    this.navigated = true;
    this.open(monthOf(this.today));
  }

  title(): string {
    return monthTitle(this.shown);
  }

  outside(day: string): boolean {
    return monthOf(day).month !== this.shown.month;
  }

  number(day: string): number {
    return Number(day.slice(8));
  }

  on(day: string): Occurrence[] {
    return this.byDay.get(day) ?? [];
  }

  colour(o: Occurrence): string {
    return machineOf(o.machine).colour;
  }

  label(o: Occurrence): string {
    return `${o.start.slice(11)} ${o.description} - ${machineOf(o.machine).label}`;
  }

  private open(month: Month): void {
    this.shown = month;
    this.weeks = monthGrid(month);
    this.byDay = new Map();
    this.reload();
  }

  private show(data: CalendarData): void {
    this.today = data.today;
    const current = monthOf(data.today);
    // "today" is the backend's (I-17): follow it unless the user has already moved
    if (!this.navigated && (current.year !== this.shown.year || current.month !== this.shown.month)) {
      this.open(current);
      return;
    }
    const byDay = new Map<string, Occurrence[]>();
    for (const o of data.occurrences) {
      const day = o.start.slice(0, 10);
      const list = byDay.get(day);
      if (list) {
        list.push(o);
      } else {
        byDay.set(day, [o]);
      }
    }
    this.byDay = byDay;
  }
}
