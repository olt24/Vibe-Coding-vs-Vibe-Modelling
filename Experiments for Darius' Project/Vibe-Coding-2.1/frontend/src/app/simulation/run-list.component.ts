import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { BehaviorSubject, combineLatest, map } from 'rxjs';

import { LiveDataService } from '../core/live-data.service';
import { RunDetails } from './run-details.service';
import { DEFAULT_VIEW, ListView, STATES, STATUS_LABELS, shownRuns } from './run-list';

/** All runs, filtered and sorted, kept current (SRS SIM-4, DAT-2). */
@Component({
  selector: 'app-run-list',
  standalone: true,
  imports: [AsyncPipe, FormsModule, MatButtonModule, MatFormFieldModule, MatSelectModule],
  template: `
    @if (view$ | async; as view) {
      <div class="controls">
        <mat-form-field>
          <mat-label>Status</mat-label>
          <mat-select data-control="filter" [ngModel]="view.filter" (ngModelChange)="change({ filter: $event })">
            <mat-option value="ALL">all</mat-option>
            @for (state of states; track state) {
              <mat-option [value]="state">{{ labels[state] }}</mat-option>
            }
          </mat-select>
        </mat-form-field>
        <mat-form-field>
          <mat-label>Sort by</mat-label>
          <mat-select data-control="sort" [ngModel]="view.sort" (ngModelChange)="change({ sort: $event })">
            <mat-option value="start">start time</mat-option>
            <mat-option value="status">status</mat-option>
            <mat-option value="name">name</mat-option>
          </mat-select>
        </mat-form-field>
        <mat-form-field>
          <mat-label>Direction</mat-label>
          <mat-select data-control="direction" [ngModel]="view.direction"
                      (ngModelChange)="change({ direction: $event })">
            <mat-option value="ascending">ascending</mat-option>
            <mat-option value="descending">descending</mat-option>
          </mat-select>
        </mat-form-field>
      </div>
    }

    @if (rows$ | async; as rows) {
      @if (rows.total === 0) {
        <p class="empty">There are no runs yet.</p>
      } @else if (rows.shown.length === 0) {
        <p class="empty">No run has this status.</p>
      } @else {
        <div class="scroll">
          <table>
            <thead>
              <tr>
                <th class="number">ID</th>
                <th>Name</th>
                <th>Status</th>
                <th>Mode</th>
                <th>Started</th>
                <th class="number">Duration (s)</th>
                <th class="number">Machines</th>
                <th class="number">Consumption (Wh)</th>
                <th><span class="hidden">Details</span></th>
              </tr>
            </thead>
            <tbody>
              @for (run of rows.shown; track run.simulationId) {
                <tr [attr.data-run]="run.simulationId">
                  <td class="number" data-cell="id">{{ run.simulationId }}</td>
                  <td class="name" data-cell="name">{{ run.name }}</td>
                  <td><span class="status" data-cell="status" [attr.data-state]="run.state">{{ labels[run.state] }}</span></td>
                  <td data-cell="mode">{{ run.fullSimulation ? 'full' : 'partial' }}</td>
                  <td data-cell="started">{{ run.startTime.slice(0, 10) }} {{ run.startTime.slice(11, 19) }}</td>
                  <td class="number" data-cell="duration">{{ run.duration }}</td>
                  <td class="number" data-cell="machines">{{ run.countMachines }}</td>
                  <td class="number" data-cell="consumption">{{ run.totalConsumption }}</td>
                  <td>
                    <button mat-button type="button" [attr.aria-label]="'Details of run ' + run.simulationId"
                            (click)="details.open(run.simulationId)">Details</button>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    } @else {
      <p class="empty">Loading the runs …</p>
    }
  `,
  styles: [`
    .controls { display: flex; flex-wrap: wrap; gap: 0 16px; }
    .scroll { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; }
    th, td { text-align: left; padding: 8px 12px; border-bottom: 1px solid #ddd; }
    .number { text-align: right; }
    .name { overflow-wrap: anywhere; white-space: pre-wrap; min-width: 10em; }
    [data-cell='started'] { white-space: nowrap; }
    .status { font-size: 13px; padding: 2px 8px; border-radius: 10px; background: #eee; }
    .status[data-state='RUNNING'] { background: #bbdefb; }
    .status[data-state='FINISHED'] { background: #c8e6c9; }
    .status[data-state='FAILED'] { background: #ffcdd2; }
    .empty { opacity: 0.7; }
    .hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  `]
})
export class RunListComponent {
  readonly details = inject(RunDetails);
  readonly states = STATES;
  readonly labels = STATUS_LABELS;
  readonly view$ = new BehaviorSubject<ListView>(DEFAULT_VIEW);

  /** Null until the runs are loaded. */
  readonly rows$ = combineLatest([inject(LiveDataService).runs$, this.view$]).pipe(
    map(([runs, view]) => runs && { total: runs.length, shown: shownRuns(runs, view) })
  );

  change(changes: Partial<ListView>): void {
    this.view$.next({ ...this.view$.value, ...changes });
  }
}
