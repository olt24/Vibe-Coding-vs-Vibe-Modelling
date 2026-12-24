import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { Subject, Subscription, catchError, of, startWith, switchMap } from 'rxjs';
import { LiveDataService } from '../core/live-data.service';
import { Schedule, TimelineData, TimelinePoint } from '../core/models';
import { SCHEDULE_MACHINES, machineOf } from './schedule-config';
import { amountText, dateTimeText } from './schedule-lists';
import { ScheduleService } from './schedule.service';
import { TimelineChartComponent } from './timeline-chart.component';

/** A suggested hour the user marked; it lives only as long as this view (I-22). */
export interface Draft {
  machine: string;
  time: string;
}

/** "2027-06-03, 02:00–03:00" for the hour that starts at the given time. */
export function hourRange(time: string): string {
  const hour = Number(time.slice(11, 13));
  const two = (n: number) => String(n).padStart(2, '0');
  return `${time.slice(0, 10)}, ${two(hour)}:00–${two((hour + 1) % 24)}:00`;
}

/** The time-planning prototype (SCH-9): a machine's month hour by hour, two suggested hours and drafts. */
@Component({
  selector: 'app-time-planning',
  standalone: true,
  imports: [FormsModule, MatButtonModule, TimelineChartComponent],
  template: `
    <h1 data-testid="view-title">Time Planning</h1>
    <p class="note">Prototype: the throughput and error values are generated, not measured. Nothing here is saved.</p>

    <label>Machine
      <select data-testid="planning-machine" [ngModel]="machine" (ngModelChange)="choose($event)">
        <option value="">choose a machine</option>
        @for (m of machines; track m.key) {
          <option [value]="m.key">{{ m.label }}</option>
        }
      </select>
    </label>

    @if (data) {
      <h2>Throughput in {{ data.month }}</h2>
      <app-timeline-chart [data]="data" />
      <h2>Suggested hours</h2>
      <div class="suggestions">
        @for (p of data.suggestions; track p.time; let i = $index) {
          <section class="suggestion" data-testid="planning-suggestion">
            <strong>{{ i === 0 ? 'Best' : 'Second best' }}</strong>
            <span data-testid="suggestion-range">{{ range(p.time) }}</span>
            <span>Throughput {{ p.throughput }}</span>
            <span>Error rate {{ p.errorRate.toFixed(2) }} %</span>
            <button mat-stroked-button type="button" data-testid="suggestion-apply" (click)="apply(p)">Apply as draft</button>
          </section>
        }
      </div>
    }

    <h2>Drafts</h2>
    <ul data-testid="draft-list">
      @for (d of drafts; track d.machine + d.time) {
        <li data-testid="draft">{{ label(d.machine) }}: {{ range(d.time) }} (draft, not saved)</li>
      } @empty {
        <li class="none">No draft.</li>
      }
    </ul>

    <h2>Schedules</h2>
    <table data-testid="planning-schedules">
      <thead>
        <tr><th>Description</th><th>Machine</th><th>Start</th><th>Duration</th><th>Repeats every</th><th>Time</th></tr>
      </thead>
      <tbody>
        @for (s of schedules; track s.scheduleId) {
          <tr data-testid="planning-schedule">
            <td>{{ s.description }}</td>
            <td>{{ label(s.machine) }}</td>
            <td>{{ dateTime(s.startTime) }}</td>
            <td>{{ amount(s.duration, s.durationUnit) }}</td>
            <td>{{ amount(s.repeatEvery, s.repeatUnit) }}</td>
            <td>{{ s.exactTimeSpecified ? 'confirmed' : 'unconfirmed' }}</td>
          </tr>
        } @empty {
          <tr><td colspan="6" class="none">No schedule.</td></tr>
        }
      </tbody>
    </table>
  `,
  styles: [
    `
      .note { color: #666; }
      label { display: inline-flex; align-items: center; gap: 8px; }
      select { padding: 6px 8px; font: inherit; }
      .suggestions { display: flex; flex-wrap: wrap; gap: 16px; }
      .suggestion { display: flex; flex-direction: column; gap: 4px; border: 1px solid #ddd; border-radius: 6px; padding: 12px; }
      table { border-collapse: collapse; width: 100%; }
      th, td { text-align: left; padding: 6px 10px; border-bottom: 1px solid #ddd; }
      .none { color: #777; }
    `,
  ],
})
export class TimePlanningComponent implements OnInit, OnDestroy {
  private readonly service = inject(ScheduleService);
  private readonly live = inject(LiveDataService);
  private readonly subscriptions = new Subscription();
  private readonly chosen = new Subject<string>();

  readonly machines = SCHEDULE_MACHINES;
  machine = '';
  data: TimelineData | null = null;
  drafts: Draft[] = [];
  schedules: Schedule[] = [];

  ngOnInit(): void {
    this.subscriptions.add(
      this.chosen
        .pipe(switchMap((machine) => (machine ? this.service.timeline(machine).pipe(catchError(() => of(null))) : of(null))))
        .subscribe((data) => (this.data = data)),
    );
    this.subscriptions.add(
      this.live.schedulesChanged$
        .pipe(
          startWith(undefined),
          switchMap(() => this.service.list().pipe(catchError(() => of(null)))),
        )
        .subscribe((schedules) => (this.schedules = schedules ?? this.schedules)),
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  choose(machine: string): void {
    this.machine = machine;
    this.data = null;
    this.chosen.next(machine);
  }

  /** Only remembers the hour in this view; no schedule is created or changed. */
  apply(point: TimelinePoint): void {
    if (!this.drafts.some((d) => d.machine === this.machine && d.time === point.time)) {
      this.drafts = [...this.drafts, { machine: this.machine, time: point.time }];
    }
  }

  range(time: string): string {
    return hourRange(time);
  }

  label(machine: string): string {
    return machineOf(machine).label;
  }

  dateTime(value: string): string {
    return dateTimeText(value);
  }

  amount(amount: number, unit: string): string {
    return amountText(amount, unit);
  }
}
