import { Component, EventEmitter, NgZone, OnDestroy, OnInit, Output, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Subscription, catchError, interval, merge, of, startWith, switchMap } from 'rxjs';
import { LiveDataService } from '../core/live-data.service';
import { Schedule } from '../core/models';
import { machineOf } from './schedule-config';
import { amountText, dateTimeText, unconfirmed, upcoming } from './schedule-lists';
import { ScheduleService } from './schedule.service';

/** How often the lists are loaded again as time passes. */
export const LIST_REFRESH_MS = 60_000;

/** The upcoming confirmed and the unconfirmed schedules beside the calendar (SCH-3). */
@Component({
  selector: 'app-schedule-lists',
  standalone: true,
  imports: [MatButtonModule],
  template: `
    <h2>Upcoming</h2>
    <ul data-testid="upcoming-list">
      @for (s of confirmed; track s.scheduleId) {
        <li data-testid="upcoming-entry">
          <strong>{{ machine(s) }}</strong>
          <span>{{ s.description }}</span>
          <span>{{ duration(s) }} · {{ when(s) }}</span>
        </li>
      } @empty {
        <li class="none">No confirmed schedule.</li>
      }
    </ul>
    <h2>Unconfirmed</h2>
    <ul data-testid="unconfirmed-list">
      @for (s of open; track s.scheduleId) {
        <li data-testid="unconfirmed-entry">
          <strong>
            <i class="fa fa-exclamation-triangle" data-testid="warning-mark" role="img" aria-label="unconfirmed"></i>
            {{ machine(s) }}
          </strong>
          <span>{{ s.description }}</span>
          <span>{{ duration(s) }}</span>
          <button mat-button type="button" data-testid="unconfirmed-edit" (click)="edit.emit(s.scheduleId)">Fix time</button>
        </li>
      } @empty {
        <li class="none">Nothing to confirm.</li>
      }
    </ul>
  `,
  styles: [
    `
      ul { list-style: none; margin: 0 0 16px; padding: 0; }
      li { display: flex; flex-direction: column; border-bottom: 1px solid #ddd; padding: 6px 0; font-size: 0.9rem; }
      li button { align-self: flex-start; }
      .fa { color: #b45309; }
      .none { color: #777; }
    `,
  ],
})
export class ScheduleListsComponent implements OnInit, OnDestroy {
  private readonly schedules = inject(ScheduleService);
  private readonly live = inject(LiveDataService);
  private readonly zone = inject(NgZone);
  private subscription?: Subscription;

  @Output() readonly edit = new EventEmitter<number>();

  confirmed: Schedule[] = [];
  open: Schedule[] = [];

  ngOnInit(): void {
    // outside Angular's zone: a repeating timer inside it would keep the application from ever being stable
    this.zone.runOutsideAngular(() => {
      this.subscription = merge(interval(LIST_REFRESH_MS), this.live.schedulesChanged$, this.schedules.changed$)
        .pipe(
          startWith(null),
          switchMap(() => this.schedules.list().pipe(catchError(() => of(null)))),
        )
        .subscribe((all) => all && this.zone.run(() => this.show(all)));
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  machine(s: Schedule): string {
    return machineOf(s.machine).label;
  }

  duration(s: Schedule): string {
    return amountText(s.duration, s.durationUnit);
  }

  when(s: Schedule): string {
    return dateTimeText(s.nextOccurrence ?? '');
  }

  private show(all: Schedule[]): void {
    this.confirmed = upcoming(all);
    this.open = unconfirmed(all);
  }
}
