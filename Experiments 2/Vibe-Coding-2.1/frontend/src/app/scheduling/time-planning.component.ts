import { AsyncPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';

import { ScheduleMachine, Timeline, TimelineHour } from '../core/models';
import { PlotComponent } from '../shared/plot.component';
import { ScheduleData } from './schedule-data.service';
import { durationText, timeText } from './schedule-lists';
import { SCHEDULE_MACHINES, machineInfo } from './schedule-machines';
import { HOUR_COLOURS, dateOf, errorRateText, rangeOf, timelineChart } from './timeline-chart';

/** A suggested hour the user applied; it exists only in the open view and is no schedule (SRS SCH-9, I-22). */
interface Draft {
  machine: ScheduleMachine;
  hour: TimelineHour;
}

/**
 * Time planning at /scheduling/time-planning: a prototype that shows the simulated throughput of a machine for
 * the month, its two best hours for a maintenance and, read-only, all schedules (SRS SCH-9).
 */
@Component({
  selector: 'app-time-planning',
  standalone: true,
  imports: [AsyncPipe, FormsModule, MatButtonModule, MatFormFieldModule, MatSelectModule, PlotComponent],
  template: `
    <h1>Time planning</h1>
    <p class="note">A prototype: the throughput is simulated, and applying an hour only notes a draft here.</p>

    <mat-form-field>
      <mat-label>Machine</mat-label>
      <mat-select name="machine" [ngModel]="machine" (ngModelChange)="pick($event)">
        @for (info of machines; track info.key) {
          <mat-option [value]="info.key">{{ info.label }}</mat-option>
        }
      </mat-select>
    </mat-form-field>

    @if (problem) {
      <p class="problem" role="alert">{{ problem }}</p>
    }
    @if (timeline; as shown) {
      <section data-section="timeline" aria-label="Throughput timeline">
        <h2>{{ monthText(shown) }}</h2>
        <app-plot [data]="chart!.data" [layout]="chart!.layout" />
        <div class="hours">
          @for (suggestion of suggestions(shown); track suggestion.field) {
            <div class="hour" [attr.data-hour]="suggestion.field" [style.border-color]="suggestion.colour">
              <h3>{{ suggestion.title }}</h3>
              <dl>
                <dt>Date</dt><dd data-field="date">{{ date(suggestion.hour) }}</dd>
                <dt>Hour</dt><dd data-field="range">{{ range(suggestion.hour) }}</dd>
                <dt>Throughput</dt><dd data-field="throughput">{{ suggestion.hour.throughput }}</dd>
                <dt>Error rate</dt><dd data-field="errorRate">{{ errorRate(suggestion.hour.errorRate) }}</dd>
              </dl>
              <button mat-stroked-button type="button" data-action="apply"
                      [attr.aria-label]="'Apply ' + suggestion.title" (click)="apply(shown, suggestion.hour)">
                Apply
              </button>
            </div>
          }
        </div>
      </section>
    } @else if (!machine) {
      <p class="none">Pick a machine to see its throughput for this month.</p>
    }

    <section data-section="drafts" aria-label="Drafts">
      <h2>Drafts</h2>
      <p class="note">Drafts exist only while this view is open; no schedule is created or changed.</p>
      <ul>
        @for (draft of drafts; track $index) {
          <li data-field="draft">
            <strong>{{ label(draft.machine) }}</strong>
            {{ date(draft.hour) }}, {{ range(draft.hour) }}, throughput {{ draft.hour.throughput }},
            error rate {{ errorRate(draft.hour.errorRate) }}
          </li>
        } @empty {
          <li class="none">No drafts.</li>
        }
      </ul>
    </section>

    <section data-section="schedules" aria-label="Schedules">
      <h2>Schedules</h2>
      @if (schedules$ | async; as schedules) {
        <table>
          <thead>
            <tr><th>Machine</th><th>Description</th><th>Start</th><th>Duration</th><th>Next occurrence</th></tr>
          </thead>
          <tbody>
            @for (schedule of schedules; track schedule.id) {
              <tr [attr.data-schedule]="schedule.id">
                <td>{{ label(schedule.machine) }}</td>
                <td>{{ schedule.description }}</td>
                <td>{{ time(schedule.startTime) }}</td>
                <td>{{ duration(schedule) }}</td>
                <td>{{ schedule.nextOccurrence ? time(schedule.nextOccurrence) : '–' }}</td>
              </tr>
            } @empty {
              <tr><td colspan="5" class="none">No schedules.</td></tr>
            }
          </tbody>
        </table>
      }
    </section>
  `,
  styles: [`
    .note { opacity: 0.7; margin-top: 0; }
    .problem { color: #c62828; }
    .none { opacity: 0.7; }
    section { margin-top: 24px; }
    h2 { margin: 0 0 8px; }
    .hours { display: flex; flex-wrap: wrap; gap: 16px; margin-top: 12px; }
    .hour { background: white; border-left: 6px solid #ddd; border-radius: 4px; padding: 8px 16px; min-width: 240px; }
    .hour h3 { margin: 0 0 4px; }
    dl { display: grid; grid-template-columns: auto auto; gap: 2px 16px; margin: 0 0 8px; }
    dt { opacity: 0.7; }
    dd { margin: 0; text-align: right; }
    ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
    table { border-collapse: collapse; width: 100%; background: white; }
    th, td { text-align: left; padding: 6px 10px; border-bottom: 1px solid #eee; font-size: 13px; }
  `]
})
export class TimePlanningComponent {
  private readonly http = inject(HttpClient);

  readonly machines = SCHEDULE_MACHINES;
  readonly schedules$ = inject(ScheduleData).schedules$;
  readonly date = dateOf;
  readonly range = rangeOf;
  readonly errorRate = errorRateText;
  readonly time = timeText;
  readonly duration = durationText;

  machine: ScheduleMachine | null = null;
  timeline: Timeline | null = null;
  chart: ReturnType<typeof timelineChart> | null = null;
  problem: string | null = null;
  /** The applied hours, in memory only (I-22). */
  drafts: Draft[] = [];

  pick(machine: ScheduleMachine): void {
    this.machine = machine;
    this.timeline = null;
    this.problem = null;
    this.http.get<Timeline>('/api/schedules/timeline', { params: { machine } }).subscribe({
      next: timeline => {
        // An answer for a machine picked since is not the one on display.
        if (this.machine === machine) {
          this.timeline = timeline;
          this.chart = timelineChart(timeline);
        }
      },
      error: () => {
        if (this.machine === machine) {
          this.problem = 'The timeline could not be loaded.';
        }
      }
    });
  }

  /** Notes the hour as a draft. Nothing is sent: a draft is no schedule. */
  apply(timeline: Timeline, hour: TimelineHour): void {
    if (!this.drafts.some(draft => draft.machine === timeline.machine && draft.hour.start === hour.start)) {
      this.drafts = [...this.drafts, { machine: timeline.machine, hour }];
    }
  }

  suggestions(timeline: Timeline) {
    return [
      { field: 'best', title: 'Best hour', hour: timeline.best, colour: HOUR_COLOURS[0] },
      { field: 'secondBest', title: 'Second-best hour', hour: timeline.secondBest, colour: HOUR_COLOURS[1] }
    ];
  }

  monthText(timeline: Timeline): string {
    return `${timeline.year}-${String(timeline.month).padStart(2, '0')}`;
  }

  label(machine: ScheduleMachine): string {
    return machineInfo(machine).label;
  }
}
