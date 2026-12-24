import { AsyncPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, EventEmitter, Input, OnChanges, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { BehaviorSubject, Observable, catchError, map, of, switchMap } from 'rxjs';

import { DurationUnit, Suggestions } from '../core/models';
import { PlotComponent } from '../shared/plot.component';
import { SLOT_COLOURS, WINDOW_COLOUR, profileChart } from './profile-chart';

interface View {
  suggestions?: Suggestions;
  chart?: ReturnType<typeof profileChart>;
  problem?: string;
}

/**
 * Suggested times of day for a maintenance of the duration now in the form, for a peak window that is not
 * stored with the schedule (SRS SCH-6). Picking a slot gives its start.
 */
@Component({
  selector: 'app-slot-suggestions',
  standalone: true,
  imports: [AsyncPipe, FormsModule, MatButtonModule, MatFormFieldModule, MatInputModule, PlotComponent],
  template: `
    <h3>Suggested slots</h3>
    <div class="window">
      <mat-form-field>
        <mat-label>Peak from</mat-label>
        <input matInput type="time" name="windowStart" [(ngModel)]="windowStart" (ngModelChange)="ask()">
      </mat-form-field>
      <mat-form-field>
        <mat-label>Peak to</mat-label>
        <input matInput type="time" name="windowEnd" [(ngModel)]="windowEnd" (ngModelChange)="ask()">
      </mat-form-field>
    </div>

    @if (view$ | async; as view) {
      @if (view.problem) {
        <p class="problem" data-field="suggestion-problem">{{ view.problem }}</p>
      }
      @if (view.suggestions; as suggestions) {
        <app-plot [data]="view.chart!.data" [layout]="view.chart!.layout" />
        <p class="legend">
          <span class="swatch" [style.background]="windowColour"></span> peak window · slots of
          <span data-field="length">{{ suggestions.durationMinutes }}</span> minutes
        </p>
        <ul>
          @for (slot of suggestions.slots; track $index) {
            <li data-field="slot">
              <span class="swatch" [style.background]="colours[$index]"></span>
              <span class="kind">{{ $index === 0 ? 'Best' : 'Alternative' }}</span>
              <strong data-field="range">{{ slot.start }}–{{ slot.end }}</strong>
              <span data-field="depletion">{{ slot.depletion }} % throughput depletion</span>
              <button mat-stroked-button type="button" [attr.aria-label]="'Pick ' + slot.start + '–' + slot.end"
                      (click)="picked.emit(slot.start)">Pick</button>
            </li>
          }
        </ul>
      }
    }
  `,
  styles: [`
    :host { display: block; }
    h3 { margin: 8px 0; }
    .window { display: flex; flex-wrap: wrap; gap: 0 16px; }
    ul { list-style: none; margin: 0; padding: 0; }
    li { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; padding: 4px 0; }
    .kind { min-width: 6em; opacity: 0.7; }
    .swatch { display: inline-block; width: 14px; height: 14px; border-radius: 3px; vertical-align: middle; }
    .legend { font-size: 13px; margin: 4px 0 8px; }
    .problem { color: #c62828; }
  `]
})
export class SlotSuggestionsComponent implements OnChanges {
  private readonly http = inject(HttpClient);
  /** The first value is taken when the template subscribes, after the inputs have been set. */
  private readonly asked$ = new BehaviorSubject<void>(undefined);

  /** The duration as the form holds it; the backend takes an invalid one as 60 minutes. */
  @Input() duration: number | null = null;
  @Input({ required: true }) unit!: DurationUnit;
  /** The start of a picked slot, as `HH:mm`. */
  @Output() readonly picked = new EventEmitter<string>();

  readonly colours = SLOT_COLOURS;
  readonly windowColour = WINDOW_COLOUR;

  windowStart = '08:00';
  windowEnd = '16:00';

  readonly view$: Observable<View> = this.asked$.pipe(switchMap(() => this.load()));

  ngOnChanges(): void {
    this.ask();
  }

  ask(): void {
    this.asked$.next();
  }

  private load(): Observable<View> {
    if (![this.windowStart, this.windowEnd].every(time => /^\d{2}:\d{2}$/.test(time))) {
      return of({ problem: 'Enter the peak window as two times.' });
    }
    const params = {
      duration: String(this.duration ?? ''),
      unit: this.unit,
      windowStart: this.windowStart,
      windowEnd: this.windowEnd
    };
    return this.http.get<Suggestions>('/api/schedules/suggestions', { params }).pipe(
      map(suggestions => ({ suggestions, chart: profileChart(suggestions) })),
      catchError(() => of({ problem: 'The suggestions could not be loaded.' }))
    );
  }
}
