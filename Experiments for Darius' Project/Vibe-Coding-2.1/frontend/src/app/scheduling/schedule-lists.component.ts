import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { map } from 'rxjs';

import { ScheduleData } from './schedule-data.service';
import { ScheduleDialogs } from './schedule-dialogs.service';
import { durationText, timeText, unconfirmed, upcoming } from './schedule-lists';
import { machineInfo } from './schedule-machines';

/** What is due next and what still needs a time, beside the calendar (SRS SCH-3). */
@Component({
  selector: 'app-schedule-lists',
  standalone: true,
  imports: [AsyncPipe, MatButtonModule],
  template: `
    @if (view$ | async; as view) {
      <section data-list="confirmed" aria-label="Next confirmed schedules">
        <h3>Next confirmed</h3>
        <ul>
          @for (schedule of view.confirmed; track schedule.id) {
            <li [attr.data-schedule]="schedule.id" [style.border-color]="machine(schedule.machine).colour">
              <strong data-field="machine">{{ machine(schedule.machine).label }}</strong>
              <span data-field="description">{{ schedule.description }}</span>
              <span data-field="duration">{{ duration(schedule) }}</span>
              <span data-field="next">{{ time(schedule.nextOccurrence!) }}</span>
            </li>
          } @empty {
            <li class="none">No confirmed schedules.</li>
          }
        </ul>
      </section>
      <section data-list="unconfirmed" aria-label="Unconfirmed schedules">
        <h3>Unconfirmed</h3>
        <ul>
          @for (schedule of view.unconfirmed; track schedule.id) {
            <li [attr.data-schedule]="schedule.id" [style.border-color]="machine(schedule.machine).colour">
              <strong data-field="machine">
                <i class="fa fa-exclamation-triangle warning" role="img" aria-label="Time not confirmed"></i>
                {{ machine(schedule.machine).label }}
              </strong>
              <span data-field="description">{{ schedule.description }}</span>
              <span data-field="duration">{{ duration(schedule) }}</span>
              <button mat-stroked-button type="button" [attr.aria-label]="'Edit ' + schedule.description"
                      (click)="dialogs.openEdit(schedule.id)">Edit</button>
            </li>
          } @empty {
            <li class="none">No unconfirmed schedules.</li>
          }
        </ul>
      </section>
    }
  `,
  styles: [`
    h3 { margin: 0 0 8px; }
    section + section { margin-top: 20px; }
    ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
    li { display: flex; flex-direction: column; gap: 2px; background: white; border-left: 5px solid #ddd;
      border-radius: 4px; padding: 8px 12px; font-size: 13px; overflow-wrap: anywhere; }
    li button { align-self: flex-start; margin-top: 6px; }
    .warning { color: #f9a825; }
    .none { opacity: 0.7; }
  `]
})
export class ScheduleListsComponent {
  readonly dialogs = inject(ScheduleDialogs);
  readonly machine = machineInfo;
  readonly duration = durationText;
  readonly time = timeText;

  readonly view$ = inject(ScheduleData).schedules$.pipe(
    map(schedules => ({ confirmed: upcoming(schedules), unconfirmed: unconfirmed(schedules) }))
  );
}
