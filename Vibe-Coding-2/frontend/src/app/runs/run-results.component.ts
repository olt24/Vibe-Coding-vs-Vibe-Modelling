import { Component, Input, OnChanges } from '@angular/core';

import { PlotlyChartComponent } from '../chart/plotly-chart.component';
import { MachineName } from '../live/twin.model';
import { CHART_CONFIG, ResultChart, resultCharts } from './result-charts';
import { RunResults } from './run-history.model';
import { MISSING, twoDecimals } from './run-format';

/** One result with its unit. */
interface Fact {
  readonly key: string;
  readonly label: string;
  readonly value: string;
}

/** The results of SRS Table 4.3 that belong to the run as a whole. */
function facts(results: RunResults): Fact[] {
  const fact = (key: string, label: string, value: string | number) => ({ key, label, value: String(value) });
  const measured = (value: number, unit: string) => `${twoDecimals(value)} ${unit}`;
  const leadTime = results.averageLeadTimeSeconds;
  return [
    fact('expected', 'Expected packages', results.expectedPackages),
    fact('generated', 'Generated packages', results.generatedPackages),
    fact('completed', 'Completed packages', results.completedPackages),
    fact('red', 'Generated RED packages', results.packagesPerColour.RED),
    fact('blue', 'Generated BLUE packages', results.packagesPerColour.BLUE),
    fact('white', 'Generated WHITE packages', results.packagesPerColour.WHITE),
    fact('estimated-throughput', 'Estimated throughput', measured(results.estimatedThroughput, 'packages/h')),
    fact('real-throughput', 'Real throughput', measured(results.realThroughput, 'packages/h')),
    fact('estimated-time', 'Estimated time per package', measured(results.estimatedTimePerPackage, 'min')),
    fact('real-time', 'Real time per package', measured(results.realTimePerPackage, 'min')),
    fact('lead-time', 'Average lead time, simulated', leadTime === null ? MISSING : measured(leadTime, 's')),
    fact('total-energy', 'Total energy', measured(results.totalEnergyWh, 'Wh')),
    fact('energy-per-package', 'Energy per generated package', measured(results.energyPerPackageWh, 'Wh')),
  ];
}

/** @return which machine, or which tied machines, overheated most (SRS ANA-5, PLAN.md I-18) */
export function mostOverheatedText(results: RunResults): string {
  const names: readonly MachineName[] = results.mostOverheated;
  if (names.length === 0) {
    return 'No machine overheated.';
  }
  const most = results.machines.find((machine) => machine.machineName === names[0])!.overheatingCounter;
  const events = most === 1 ? 'overheating event' : 'overheating events';
  if (names.length === 1) {
    return `${names[0]} overheated most, with ${most} ${events}.`;
  }
  const listed = `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
  return `${listed} overheated most, with ${most} ${events} each.`;
}

/** The results of an ended run: its values, its machines and its charts (SRS ANA-3 to ANA-5). */
@Component({
  selector: 'app-run-results',
  standalone: true,
  imports: [PlotlyChartComponent],
  templateUrl: './run-results.component.html',
  styleUrls: ['./runs.css', './run-results.component.css'],
})
export class RunResultsComponent implements OnChanges {
  @Input({ required: true }) results!: RunResults;
  /** T, the configured duration in minutes. */
  @Input({ required: true }) minutes!: number;

  readonly chartConfig = CHART_CONFIG;
  readonly two = twoDecimals;

  // Built once for the results given, so that the charts are drawn only when they change.
  facts: Fact[] = [];
  charts: ResultChart[] = [];
  mostOverheated = '';

  ngOnChanges(): void {
    this.facts = facts(this.results);
    this.charts = resultCharts(this.results, this.minutes);
    this.mostOverheated = mostOverheatedText(this.results);
  }
}
