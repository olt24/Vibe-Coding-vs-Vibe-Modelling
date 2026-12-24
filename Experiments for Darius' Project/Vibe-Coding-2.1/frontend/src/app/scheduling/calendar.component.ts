import { HttpClient, HttpParams } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { BehaviorSubject, EMPTY, catchError, combineLatest, merge, startWith, switchMap } from 'rxjs';

import { LiveDataService } from '../core/live-data.service';
import { Occurrence, OccurrenceRange } from '../core/models';
import { Month, WEEKDAYS, addMonths, gridDays, monthOf, monthTitle } from './calendar';
import { ScheduleDialogs } from './schedule-dialogs.service';
import { machineInfo } from './schedule-machines';

/** How many occurrences a day shows before the rest is asked for. */
export const SHOWN_PER_DAY = 3;

/**
 * The month calendar of all occurrences (SRS SCH-2). It opens on the month of the backend's today (I-17) and
 * loads again when schedules change and after a reconnect.
 */
@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [MatButtonModule],
  template: `
    @if (month; as month) {
      <div class="bar">
        <button mat-stroked-button type="button" data-action="previous" aria-label="Previous month"
                (click)="move(-1)"><i class="fa fa-chevron-left" aria-hidden="true"></i></button>
        <button mat-stroked-button type="button" data-action="today" (click)="showToday()">Today</button>
        <button mat-stroked-button type="button" data-action="next" aria-label="Next month"
                (click)="move(1)"><i class="fa fa-chevron-right" aria-hidden="true"></i></button>
        <h3 data-field="month">{{ title }}</h3>
      </div>
      <div class="scroll">
        <div class="grid">
          @for (weekday of weekdays; track weekday) {
            <div class="weekday">{{ weekday }}</div>
          }
          @for (day of days; track day) {
            <div class="day" [attr.data-day]="day" [class.outside]="!inMonth(day)" [class.today]="day === today"
                 [class.expanded]="expanded.has(day)">
              <span class="number">{{ number(day) }}</span>
              @for (occurrence of shown(day); track occurrence.scheduleId + occurrence.start) {
                <button type="button" class="occurrence" [attr.data-schedule]="occurrence.scheduleId"
                        [attr.data-machine]="occurrence.machine" (click)="select(occurrence)"
                        [style.background]="machine(occurrence).colour" [title]="describe(occurrence)">
                  <span class="what">
                    @if (!occurrence.exactTimeSpecified) {
                      <i class="fa fa-exclamation-triangle warning" role="img" aria-label="Time not confirmed"></i>
                    }
                    {{ occurrence.start.slice(11) }} {{ occurrence.description }}
                  </span>
                  <span class="who">{{ machine(occurrence).label }}</span>
                </button>
              }
              @if (count(day) > limit) {
                <button type="button" class="more" [attr.aria-expanded]="expanded.has(day)" (click)="toggle(day)">
                  {{ expanded.has(day) ? 'Show fewer' : count(day) - limit + ' more' }}
                </button>
              }
            </div>
          }
        </div>
      </div>
    } @else {
      <p class="note">Loading the calendar …</p>
    }
  `,
  styles: [`
    .bar { display: flex; align-items: center; gap: 8px; }
    .bar h3 { margin: 0 0 0 8px; }
    .scroll { overflow-x: auto; margin-top: 12px; }
    .grid { display: grid; grid-template-columns: repeat(7, minmax(110px, 1fr)); gap: 1px; background: #ddd;
      border: 1px solid #ddd; }
    .weekday { background: #f5f5f5; padding: 4px 8px; font-size: 13px; text-align: center; }
    .day { background: white; min-height: 96px; padding: 4px; display: flex; flex-direction: column; gap: 3px; }
    .day.expanded { max-height: 320px; overflow-y: auto; }
    .outside { background: #fafafa; }
    .outside .number { opacity: 0.4; }
    .today .number { background: #3f51b5; color: white; opacity: 1; }
    .number { align-self: flex-start; font-size: 12px; padding: 0 6px; border-radius: 8px; }
    .occurrence { flex: none; display: flex; flex-direction: column; align-items: stretch; min-width: 0; color: white;
      border: 0; border-radius: 3px; padding: 2px 4px; font: inherit; font-size: 11px; line-height: 1.3;
      text-align: left; cursor: pointer; }
    .what, .who { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .who { opacity: 0.85; }
    .warning { color: #ffeb3b; }
    .more { flex: none; border: 0; background: none; color: #3f51b5; cursor: pointer; font: inherit; font-size: 12px;
      text-align: left; padding: 2px 4px; }
    .note { opacity: 0.7; }
  `]
})
export class CalendarComponent {
  private readonly http = inject(HttpClient);
  private readonly dialogs = inject(ScheduleDialogs);
  private readonly month$ = new BehaviorSubject<Month | null>(null);

  readonly weekdays = WEEKDAYS;
  readonly limit = SHOWN_PER_DAY;

  /** Null until the backend has said what day it is. */
  month: Month | null = null;
  today: string | null = null;
  title = '';
  days: string[] = [];
  readonly expanded = new Set<string>();
  private byDay = new Map<string, Occurrence[]>();

  constructor() {
    const live = inject(LiveDataService);
    const changes$ = merge(live.loaded$, live.schedulesChanged$).pipe(startWith(undefined));
    combineLatest([changes$, this.month$])
      .pipe(
        switchMap(([, month]) => this.load(month)),
        takeUntilDestroyed()
      )
      .subscribe(range => this.take(range));
  }

  move(months: number): void {
    this.show(addMonths(this.month!, months));
  }

  showToday(): void {
    this.show(monthOf(this.today!));
  }

  inMonth(day: string): boolean {
    return monthOf(day).month === this.month?.month;
  }

  number(day: string): number {
    return Number(day.slice(8));
  }

  count(day: string): number {
    return this.byDay.get(day)?.length ?? 0;
  }

  shown(day: string): Occurrence[] {
    const all = this.byDay.get(day) ?? [];
    return this.expanded.has(day) ? all : all.slice(0, SHOWN_PER_DAY);
  }

  select(occurrence: Occurrence): void {
    this.dialogs.openDetails(occurrence.scheduleId, occurrence.start);
  }

  toggle(day: string): void {
    if (!this.expanded.delete(day)) {
      this.expanded.add(day);
    }
  }

  machine(occurrence: Occurrence) {
    return machineInfo(occurrence.machine);
  }

  describe(occurrence: Occurrence): string {
    const confirmed = occurrence.exactTimeSpecified ? '' : ' (time not confirmed)';
    return `${occurrence.start.slice(11)} ${occurrence.description}, ${this.machine(occurrence).label}${confirmed}`;
  }

  private show(month: Month): void {
    this.month = month;
    this.title = monthTitle(month);
    this.days = gridDays(month);
    this.expanded.clear();
    this.month$.next(month);
  }

  private load(month: Month | null) {
    let params = new HttpParams();
    if (month) {
      const days = gridDays(month);
      params = params.set('from', days[0]).set('to', days[days.length - 1]);
    }
    // A failed load is made good by the next change or reconnect.
    return this.http.get<OccurrenceRange>('/api/schedules/occurrences', { params }).pipe(catchError(() => EMPTY));
  }

  private take(range: OccurrenceRange): void {
    this.today = range.today;
    if (!this.month) {
      this.show(monthOf(range.today));
      return;
    }
    const byDay = new Map<string, Occurrence[]>();
    for (const occurrence of range.occurrences) {
      const day = occurrence.start.slice(0, 10);
      byDay.set(day, [...(byDay.get(day) ?? []), occurrence]);
    }
    this.byDay = byDay;
  }
}
