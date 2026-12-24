import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

import { CalendarComponent } from './calendar.component';
import { ScheduleFormComponent } from './schedule-form.component';
import { ScheduleListsComponent } from './schedule-lists.component';

/** Scheduling overview at /scheduling: a new schedule, the calendar and the export. */
@Component({
  selector: 'app-scheduling-overview',
  standalone: true,
  imports: [CalendarComponent, MatButtonModule, ScheduleFormComponent, ScheduleListsComponent],
  template: `
    <h1>Scheduling overview</h1>
    <h2>New schedule</h2>
    <app-schedule-form />
    <div class="heading">
      <h2>Calendar</h2>
      <!-- A plain download: the backend writes and names the file (SRS SCH-7). -->
      <a mat-stroked-button download href="/api/schedules/export">
        <i class="fa fa-download" aria-hidden="true"></i> Export schedules (CSV)
      </a>
    </div>
    <div class="body">
      <app-calendar />
      <app-schedule-lists />
    </div>
  `,
  styles: [`
    h2 { margin-top: 28px; }
    .heading { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 12px; }
    .body { display: grid; grid-template-columns: minmax(0, 1fr) 270px; gap: 24px; align-items: start; }
    @media (max-width: 1000px) { .body { grid-template-columns: minmax(0, 1fr); } }
  `]
})
export class SchedulingOverviewComponent {}
