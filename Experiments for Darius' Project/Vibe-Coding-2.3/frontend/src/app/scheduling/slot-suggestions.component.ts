import { Component, EventEmitter, Input, OnChanges, OnDestroy, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { Subject, catchError, of, switchMap } from 'rxjs';
import { Suggestions } from '../core/models';
import { ProfileChartComponent } from './profile-chart.component';
import { ScheduleService } from './schedule.service';

/** A peak window, the daily profile and the slots suggested for a duration (SCH-6). */
@Component({
  selector: 'app-slot-suggestions',
  standalone: true,
  imports: [FormsModule, MatButtonModule, ProfileChartComponent],
  template: `
    <h3>Suggested slots</h3>
    <div class="window">
      <label>Peak from
        <input type="time" data-testid="window-start" [(ngModel)]="windowStart" (ngModelChange)="update()" />
      </label>
      <label>to
        <input type="time" data-testid="window-end" [(ngModel)]="windowEnd" (ngModelChange)="update()" />
      </label>
    </div>
    @if (result) {
      <div class="slots">
        @for (slot of result.slots; track slot.start; let i = $index) {
          <button mat-stroked-button type="button" data-testid="slot-suggestion" (click)="picked.emit(slot.start)">
            {{ i === 0 ? 'Best' : 'Alternative' }}: {{ slot.start }}–{{ slot.end }} · {{ slot.depletionPercent }} % depletion
          </button>
        }
      </div>
      <app-profile-chart [suggestions]="result" />
    } @else if (!windowStart || !windowEnd) {
      <p data-testid="window-missing">Enter both times of the peak window.</p>
    }
  `,
  styles: [
    `
      h3 { margin: 16px 0 8px; }
      .window { display: flex; gap: 16px; }
      label { display: flex; align-items: center; gap: 6px; font-size: 0.9rem; }
      input { padding: 4px 8px; font: inherit; }
      .slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0; }
    `,
  ],
})
export class SlotSuggestionsComponent implements OnChanges, OnDestroy {
  private readonly schedules = inject(ScheduleService);
  private readonly requests = new Subject<void>();

  @Input() duration: number | null = null;
  @Input() unit = 'minutes';
  /** The start (HH:mm) of the slot the user chose. */
  @Output() readonly picked = new EventEmitter<string>();

  /** The peak window belongs to this view only; it is not stored with the schedule. */
  windowStart = '08:00';
  windowEnd = '16:00';
  result: Suggestions | null = null;

  private readonly subscription = this.requests
    .pipe(
      switchMap(() =>
        this.windowStart && this.windowEnd
          ? this.schedules
              .suggestions(this.duration, this.unit, this.windowStart, this.windowEnd)
              .pipe(catchError(() => of(null)))
          : of(null),
      ),
    )
    .subscribe((result) => (this.result = result));

  ngOnChanges(): void {
    this.update();
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  update(): void {
    this.requests.next();
  }
}
