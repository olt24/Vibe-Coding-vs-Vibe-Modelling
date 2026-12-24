import { AsyncPipe } from '@angular/common';
import { Component, Input, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { BehaviorSubject, combineLatest, filter, map } from 'rxjs';

import { LiveDataService } from '../core/live-data.service';
import { Simulation } from '../core/models';
import { comparedValues, machineResults } from './comparison';
import { ComparisonSelection, Side } from './comparison-selection';
import { STATUS_LABELS } from './run-list';

/** One side of the comparison: a chosen run with its totals and, if expanded, its machines (SRS SIM-10). */
@Component({
  selector: 'app-comparison-side',
  standalone: true,
  imports: [AsyncPipe, MatButtonModule, MatCardModule, MatFormFieldModule, MatSelectModule],
  template: `
    <mat-card>
      <h2>{{ heading }}</h2>
      @if (view$ | async; as view) {
        <mat-form-field class="chooser">
          <mat-label>Run</mat-label>
          <mat-select [value]="view.run?.simulationId ?? null" (selectionChange)="choose(view.runs, $event.value)">
            @for (run of view.runs; track run.simulationId) {
              <mat-option [value]="run.simulationId">
                #{{ run.simulationId }} · {{ run.name }} · {{ labels[run.state] }}
              </mat-option>
            }
          </mat-select>
        </mat-form-field>

        @if (view.runs.length === 0) {
          <p class="note">There are no runs yet.</p>
        }
        @if (view.gone) {
          <p class="note" data-field="gone">The backend no longer holds the chosen run.</p>
        }
        @if (view.run; as run) {
          <h3 data-field="name">{{ run.name }}</h3>
          <dl>
            @for (value of view.values; track value.key) {
              <dt>{{ value.label }}</dt>
              <dd [attr.data-value]="value.key">{{ value.value }}</dd>
            }
          </dl>
          <button mat-stroked-button type="button" [attr.aria-expanded]="selection.expanded[side]"
                  (click)="selection.expanded[side] = !selection.expanded[side]">
            {{ selection.expanded[side] ? 'Hide machine results' : 'Show machine results' }}
          </button>
          @if (selection.expanded[side]) {
            <ul>
              @for (machine of view.machines; track machine.slotKey) {
                <li [attr.data-slot]="machine.slotKey">
                  <h4>{{ machine.name }} ({{ machine.slotKey }})</h4>
                  @if (machine.results) {
                    <dl>
                      @for (value of machine.results; track value.key) {
                        <dt>{{ value.label }}</dt>
                        <dd [attr.data-value]="value.key">{{ value.value }}</dd>
                      }
                    </dl>
                  } @else {
                    <p class="note">Not started.</p>
                  }
                </li>
              }
            </ul>
          }
        }
      } @else {
        <p class="note">Loading the runs …</p>
      }
    </mat-card>
  `,
  styles: [`
    mat-card { padding: 16px; }
    h2 { margin-top: 0; }
    .chooser { width: 100%; }
    h3 { margin: 0 0 8px; overflow-wrap: anywhere; }
    dl { display: grid; grid-template-columns: 1fr auto; gap: 6px 24px; margin: 0 0 16px; }
    dt { opacity: 0.7; }
    dd { margin: 0; text-align: right; }
    ul { list-style: none; margin: 16px 0 0; padding: 0; }
    li { border-top: 1px solid #ddd; }
    li dl { font-size: 13px; }
    .note { opacity: 0.7; }
  `]
})
export class ComparisonSideComponent {
  @Input({ required: true }) side!: Side;
  @Input({ required: true }) heading!: string;

  readonly selection = inject(ComparisonSelection);
  readonly labels = STATUS_LABELS;

  private readonly choices$ = new BehaviorSubject<void>(undefined);

  /** Null until the runs are loaded. */
  readonly view$ = combineLatest([
    inject(LiveDataService).runs$.pipe(filter((runs): runs is Simulation[] => runs !== null)),
    this.choices$
  ]).pipe(
    map(([runs]) => {
      const choice = this.selection.chosen[this.side];
      const run = runs.find(
        each => each.simulationId === choice?.simulationId && each.startTime === choice.startTime
      );
      return {
        // The newest first.
        runs: [...runs].reverse(),
        run: run ?? null,
        gone: !!choice && !run,
        values: run ? comparedValues(run) : [],
        machines: run ? machineResults(run) : []
      };
    })
  );

  choose(runs: Simulation[], simulationId: number): void {
    const run = runs.find(each => each.simulationId === simulationId);
    this.selection.chosen[this.side] = run ? { simulationId, startTime: run.startTime } : null;
    this.choices$.next();
  }
}
