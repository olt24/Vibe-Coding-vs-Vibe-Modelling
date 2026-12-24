import { ChangeDetectionStrategy, Component, Input, OnChanges, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

import { PlotlyChartComponent } from '../charts/plotly-chart.component';
import { CHART_CONFIG, LONGEST_RUN_BY_MINUTE, ResultChart, overheatingSentence, resultCharts } from './result-charts';
import { twoDecimals } from './run-format';
import { RunResults } from './runs.model';

interface Figure {
  field: string;
  label: string;
  value: string;
}

function figures(results: RunResults): Figure[] {
  const figure = (field: string, label: string, value: string): Figure => ({ field, label, value });
  const with2 = (value: number, unit: string) => `${value.toFixed(2)} ${unit}`;
  return [
    figure('expected', 'Expected packages', String(results.expectedPackages)),
    figure('generated', 'Generated packages', String(results.generatedPackages)),
    figure('completed', 'Completed packages', String(results.completedPackages)),
    figure('colour-RED', 'RED packages', String(results.packagesPerColour.RED)),
    figure('colour-BLUE', 'BLUE packages', String(results.packagesPerColour.BLUE)),
    figure('colour-WHITE', 'WHITE packages', String(results.packagesPerColour.WHITE)),
    figure('estimated-throughput', 'Estimated throughput', with2(results.estimatedThroughput, 'packages/h')),
    figure('real-throughput', 'Real throughput', with2(results.realThroughput, 'packages/h')),
    figure('estimated-time', 'Estimated time per package', with2(results.estimatedTimePerPackage, 'min')),
    figure('real-time', 'Real time per package', with2(results.realTimePerPackage, 'min')),
    figure(
      'lead-time',
      'Average lead time (simulated)',
      results.averageLeadTimeSeconds === null ? '—' : with2(results.averageLeadTimeSeconds, 's'),
    ),
    figure('total-energy', 'Total energy', with2(results.totalEnergyWh, 'Wh')),
    figure('energy-per-package', 'Energy per generated package', with2(results.energyPerPackageWh, 'Wh')),
  ];
}

/** The results of an ended run: its figures, charts and machines (SRS ANA-3 to ANA-5). */
@Component({
  selector: 'app-run-results',
  standalone: true,
  imports: [MatCardModule, PlotlyChartComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <mat-card class="figures">
      <mat-card-content>
        <h2>Results</h2>
        <dl>
          @for (figure of figures; track figure.field) {
            <div>
              <dt>{{ figure.label }}</dt>
              <dd [attr.data-field]="figure.field">{{ figure.value }}</dd>
            </div>
          }
        </dl>
      </mat-card-content>
    </mat-card>

    <div class="charts">
      @for (chart of charts; track chart.id) {
        <mat-card [attr.data-chart]="chart.id">
          <mat-card-content>
            <h3>{{ chart.title }}</h3>
            <figure>
              <div role="img" [attr.aria-label]="chart.title + '. ' + chart.description">
                <app-plotly-chart [data]="chart.data" [layout]="chart.layout" [config]="config" />
              </div>
              <figcaption>{{ chart.description }}</figcaption>
            </figure>
          </mat-card-content>
        </mat-card>
      }
    </div>

    <mat-card class="machines">
      <mat-card-content>
        <h2>Machines</h2>
        <p class="most-overheated">{{ sentence }}</p>
        <div class="scroll">
          <table class="runs-table">
            <thead>
              <tr>
                <th scope="col">Machine</th>
                <th scope="col">Energy (Wh)</th>
                <th scope="col">Share of total (%)</th>
                <th scope="col">Energy per generated package (Wh)</th>
                <th scope="col">Overheating events</th>
                <th scope="col">Processed packages</th>
              </tr>
            </thead>
            <tbody>
              @for (machine of results.machines; track machine.machineName) {
                <tr [attr.data-machine]="machine.machineName">
                  <th scope="row">{{ machine.machineName }}</th>
                  <td>{{ two(machine.energyWh) }}</td>
                  <td>{{ two(machine.energySharePercent) }}</td>
                  <td>{{ two(machine.energyPerPackageWh) }}</td>
                  <td>{{ machine.overheatingEvents }}</td>
                  <td>{{ machine.processedPackages }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </mat-card-content>
    </mat-card>

    <!-- Built only when opened: a year has 8,760 hours. -->
    <details class="values" (toggle)="toggled($event)">
      <summary>All values: packages and energy over simulated time</summary>
      @if (open()) {
        <div class="tables">
          <table class="runs-table" data-values="packages-per-hour">
            <caption>Packages created in each simulated hour</caption>
            <thead><tr><th scope="col">Hour</th><th scope="col">Packages</th></tr></thead>
            <tbody>
              @for (count of results.packagesPerHour; track $index) {
                <tr><th scope="row">{{ $index }}</th><td>{{ count }}</td></tr>
              }
            </tbody>
          </table>
          <table class="runs-table" data-values="energy-per-hour">
            <caption>Energy in each simulated hour of the run</caption>
            <thead><tr><th scope="col">Hour</th><th scope="col">Wh</th></tr></thead>
            <tbody>
              @for (wh of results.energyPerHourWh; track $index) {
                <tr><th scope="row">{{ $index }}</th><td>{{ two(wh) }}</td></tr>
              }
            </tbody>
          </table>
          <table class="runs-table" data-values="energy-per-minute">
            <caption>{{ minuteCaption }}</caption>
            <thead><tr><th scope="col">{{ minuteHeading }}</th><th scope="col">Wh</th></tr></thead>
            <tbody>
              @for (wh of results.energyPerMinuteWh; track $index) {
                <tr><th scope="row">{{ $index + firstMinute }}</th><td>{{ two(wh) }}</td></tr>
              }
            </tbody>
          </table>
        </div>
      }
    </details>
  `,
  styles: `
    :host { display: block; max-width: 1200px; }
    mat-card { margin-top: 16px; }
    h2 { margin: 0 0 8px; font-size: 16px; font-weight: 500; }
    h3 { margin: 0 0 4px; font-size: 14px; font-weight: 500; }
    dl { margin: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px 24px; }
    dt { color: rgba(0, 0, 0, 0.6); font-size: 13px; }
    dd { margin: 2px 0 0; font-size: 20px; font-variant-numeric: tabular-nums; }
    /* Two charts side by side where there is room, else one. */
    .charts { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 420px), 1fr)); gap: 0 16px; }
    .charts mat-card { min-width: 0; }
    figure { margin: 0; }
    app-plotly-chart { min-height: 260px; }
    figcaption { font-size: 12px; color: rgba(0, 0, 0, 0.6); }
    .most-overheated { margin: 0 0 8px; font-weight: 500; }
    .machines td, .machines thead th:not(:first-child) { text-align: right; }
    .machines thead th { white-space: normal; vertical-align: bottom; }
    .values { margin-top: 16px; }
    .values summary { cursor: pointer; padding: 8px 0; }
    .tables { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 24px; }
    .tables table { width: auto; min-width: 200px; }
    .tables caption { text-align: left; padding-bottom: 4px; font-weight: 500; max-width: 240px; }
  `,
})
export class RunResultsComponent implements OnChanges {
  @Input({ required: true }) results!: RunResults;
  /** T, the configured duration. */
  @Input({ required: true }) durationMinutes!: number;

  readonly config = CHART_CONFIG;
  readonly two = twoDecimals;
  readonly open = signal(false);

  figures: Figure[] = [];
  charts: ResultChart[] = [];
  sentence = '';
  minuteCaption = '';
  minuteHeading = '';
  firstMinute = 0;

  /** The charts are made here only, so that they are drawn again only for new results. */
  ngOnChanges(): void {
    this.figures = figures(this.results);
    this.charts = resultCharts(this.results, this.durationMinutes);
    this.sentence = overheatingSentence(this.results);
    // A run of at most 300 minutes has all its minutes. Of a longer one only the latest are stored, and
    // not which minute the first of them was, if it was ended early.
    const whole = this.durationMinutes <= LONGEST_RUN_BY_MINUTE;
    this.minuteCaption = whole
      ? 'Energy in each simulated minute of the run'
      : `Energy in each of the latest ${this.results.energyPerMinuteWh.length} simulated minutes, oldest first`;
    this.minuteHeading = whole ? 'Minute' : 'No.';
    this.firstMinute = whole ? 0 : 1;
  }

  toggled(event: Event): void {
    this.open.set((event.target as HTMLDetailsElement).open);
  }
}
