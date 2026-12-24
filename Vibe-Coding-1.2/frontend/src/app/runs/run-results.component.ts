import { ChangeDetectionStrategy, Component, Input, OnChanges } from '@angular/core';
import type { PlotlyConfig } from 'plotly.js-dist-min';

import { PlotlyChartComponent } from '../chart/plotly-chart.component';
import { PACKAGE_COLOURS } from '../tracking/tracking.model';
import { RunChart, runCharts } from './run-charts';
import { MISSING, twoDecimals } from './run-text';
import { RunResults } from './runs.model';

/** Every result of an ended run (SRS Table 4.3) as text, its charts and the analysis per machine. */
@Component({
  selector: 'app-run-results',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PlotlyChartComponent],
  templateUrl: './run-results.component.html',
  styleUrl: './runs.css'
})
export class RunResultsComponent implements OnChanges {
  @Input({ required: true }) results!: RunResults;
  /** The configured duration T in minutes. */
  @Input({ required: true }) durationMinutes!: number;

  readonly colours = PACKAGE_COLOURS;
  readonly two = twoDecimals;
  readonly config: PlotlyConfig = { responsive: true, displayModeBar: false };

  /** Built once for each set of results: new values at every check would redraw the charts without end. */
  charts: RunChart[] = [];
  mostOverheated = '';

  ngOnChanges(): void {
    this.charts = runCharts(this.results, this.durationMinutes);
    this.mostOverheated = describeMostOverheated(this.results);
  }

  get leadTime(): string {
    const seconds = this.results.averageLeadTimeSeconds;
    return seconds === null ? MISSING : `${twoDecimals(seconds)} s`;
  }
}

/** The machine or all tied machines with the most overheating events (ANA-5, PLAN.md I-18). */
function describeMostOverheated({ machines, mostOverheated }: RunResults): string {
  if (mostOverheated.length === 0) {
    return 'No machine overheated.';
  }
  const events = machines.find((machine) => machine.machineName === mostOverheated[0])?.overheatingEvents ?? 0;
  const count = `${events} overheating ${events === 1 ? 'event' : 'events'}`;
  return mostOverheated.length === 1
    ? `Most overheating events: ${mostOverheated[0]}, with ${count}.`
    : `Most overheating events: ${mostOverheated.join(', ')}, tied with ${count} each.`;
}
