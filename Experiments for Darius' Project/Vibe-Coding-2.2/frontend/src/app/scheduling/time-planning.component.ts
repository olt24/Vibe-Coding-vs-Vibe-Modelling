import { Component, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { EMPTY, Observable, catchError, merge, startWith, switchMap } from 'rxjs';
import { HourView, SCHEDULE_MACHINES, ScheduleView, TimelineView } from '../core/schedule.models';
import { ScheduleService } from '../core/schedule.service';
import { PLOTLY_LOADER } from '../shared/plotly';
import { plural } from './schedule-form';
import { displayTime } from './schedule-lists';
import { Draft, draftOf, errorRateLabel, sameDraft, timelineChart } from './time-planning';

/**
 * SCH-9, a prototype: pick a machine, see its simulated hourly throughput timeline for the current month, the best and
 * second-best maintenance hour, all schedules read-only, and try a suggested hour as a draft. The draft exists only in
 * this view's memory; the view makes only GET requests and changes no schedule.
 */
@Component({
  selector: 'app-time-planning',
  standalone: true,
  template: `
    <h1>Time planning</h1>
    <p class="note">Prototype: simulated data. Applying an hour only records a draft here; no schedule is created or changed.</p>

    <label class="pick">Machine
      <select data-testid="tp-machine" (change)="machine.set(text($event))">
        @for (m of machines; track m.key) {
          <option [value]="m.key" [selected]="machine() === m.key">{{ m.label }}</option>
        }
      </select>
    </label>

    <div #chart class="chart" data-testid="tp-chart"></div>

    @if (timeline(); as t) {
      <section class="hours" data-testid="tp-hours">
        @for (h of [{ key: 'best', title: 'Best hour', hour: t.best }, { key: 'second', title: 'Second-best hour', hour: t.secondBest }]; track h.key) {
          <div class="hour" [attr.data-testid]="'tp-' + h.key">
            <h3>{{ h.title }}</h3>
            <dl>
              <div><dt>Date</dt><dd data-testid="tp-hour-date">{{ h.hour.date }}</dd></div>
              <div><dt>Hour</dt><dd data-testid="tp-hour-range">{{ h.hour.from }}-{{ h.hour.to }}</dd></div>
              <div><dt>Throughput</dt><dd data-testid="tp-hour-throughput">{{ h.hour.throughput }}</dd></div>
              <div><dt>Error rate</dt><dd data-testid="tp-hour-error">{{ rate(h.hour.errorRate) }}</dd></div>
            </dl>
            <button type="button" [attr.data-testid]="'tp-apply-' + h.key" (click)="apply(h.hour)">Apply</button>
          </div>
        }
      </section>
    } @else {
      <p class="none">Loading the timeline...</p>
    }

    <h2>Draft</h2>
    <ul class="drafts" data-testid="tp-drafts">
      @for (d of drafts(); track $index) {
        <li data-testid="tp-draft">{{ d.machine }}: {{ d.date }} {{ d.from }}-{{ d.to }} (throughput {{ d.throughput }}, error rate {{ rate(d.errorRate) }})</li>
      } @empty {
        <li class="none" data-testid="tp-no-draft">No draft. Applied hours are shown here only until you leave this view.</li>
      }
    </ul>

    <h2>Schedules</h2>
    <table class="schedules" data-testid="tp-schedules">
      <thead>
        <tr><th>Description</th><th>Machine</th><th>Start</th><th>Duration</th><th>Repeats</th><th>Confirmed</th><th>Applied</th></tr>
      </thead>
      <tbody>
        @for (s of schedules(); track s.id) {
          <tr data-testid="tp-schedule-row" [attr.data-schedule]="s.id">
            <td>{{ s.description }}</td><td>{{ machineName(s.machine) }}</td><td>{{ time(s.startTime) }}</td>
            <td>{{ plural(s.duration, s.durationUnit) }}</td><td>every {{ plural(s.repeatEvery, s.repeatUnit) }}</td>
            <td>{{ s.exactTimeSpecified ? 'yes' : 'no' }}</td><td>{{ s.applyToMonitoring ? 'yes' : 'no' }}</td>
          </tr>
        } @empty {
          <tr><td colspan="7" class="none" data-testid="tp-no-schedules">No schedules.</td></tr>
        }
      </tbody>
    </table>
  `,
  styles: [
    `
      .note { color: #555; }
      .pick { display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: #444; max-width: 280px; }
      select { font: inherit; padding: 6px 8px; }
      .chart { min-height: 320px; margin: 12px 0; background: #fff; border: 1px solid #ddd; border-radius: 8px; }
      .hours { display: flex; gap: 16px; flex-wrap: wrap; }
      .hour { background: #fff; border: 1px solid #ccc; border-radius: 8px; padding: 4px 16px 12px; min-width: 260px; }
      .hour h3 { margin: 8px 0; }
      dl { margin: 0 0 8px; }
      dl div { display: flex; justify-content: space-between; gap: 24px; padding: 3px 0; border-bottom: 1px solid #eee; }
      dt { color: #555; }
      dd { margin: 0; font-weight: 500; }
      .hour button { font: inherit; padding: 6px 16px; cursor: pointer; }
      .drafts { padding-left: 20px; }
      .none { color: #777; }
      .schedules { border-collapse: collapse; background: #fff; min-width: 720px; }
      .schedules th, .schedules td { border: 1px solid #ddd; padding: 5px 10px; text-align: left; }
      .schedules th { background: #f5f5f5; font-size: 13px; }
    `,
  ],
})
export class TimePlanningComponent {
  private readonly service = inject(ScheduleService);
  private readonly plotly = inject(PLOTLY_LOADER);
  private readonly chart = viewChild<ElementRef<HTMLElement>>('chart');

  readonly machines = SCHEDULE_MACHINES;
  readonly machine = signal(SCHEDULE_MACHINES[0].key);
  readonly timeline = toSignal(
    toObservable(this.machine).pipe(
      switchMap((m) => this.service.timeline(m).pipe(catchError(() => EMPTY))),
    ) as Observable<TimelineView | null>,
    { initialValue: null as TimelineView | null },
  );
  /** All schedules, read-only; fetched again after every change elsewhere. */
  readonly schedules = toSignal(
    merge(this.service.changes$).pipe(
      startWith(undefined),
      switchMap(() => this.service.list().pipe(catchError(() => EMPTY))),
    ),
    { initialValue: [] as ScheduleView[] },
  );
  /** The draft of applied hours; only in this component's memory (SCH-9, I-22). */
  readonly drafts = signal<Draft[]>([]);
  readonly machineLabel = computed(() => SCHEDULE_MACHINES.find((m) => m.key === this.machine())?.label ?? this.machine());

  constructor() {
    this.service.connect();
    effect(() => {
      const view = this.timeline();
      const host = this.chart()?.nativeElement;
      if (view && host) {
        const { data, layout } = timelineChart(view);
        void this.plotly().then((p) => p.react(host, data, layout, { displayModeBar: false, responsive: true }));
      }
    });
  }

  /** Records the hour as a draft; nothing is sent to the backend. */
  apply(hour: HourView): void {
    const draft = draftOf(this.machineLabel(), hour);
    this.drafts.update((list) => (list.some((d) => sameDraft(d, draft)) ? list : [...list, draft]));
  }

  rate = errorRateLabel;
  plural = plural;

  machineName(key: string): string {
    return SCHEDULE_MACHINES.find((m) => m.key === key)?.label ?? key;
  }

  time(value: string): string {
    return displayTime(value);
  }

  text(event: Event): string {
    return (event.target as HTMLSelectElement).value;
  }
}
