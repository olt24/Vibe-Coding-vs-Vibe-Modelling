/** The six charts of an ended run (SRS ANA-4), as data for the chart component. */
import { RunResults } from './runs.model';

export interface ResultChart {
  id: string;
  title: string;
  data: object[];
  layout: object;
  /** The values in words, for those who cannot see the chart. */
  description: string;
}

/** Up to this many hours the energy is charted per minute (SRS ANA-4). */
export const LONGEST_RUN_BY_MINUTE = 300;
/** A longer series is drawn as a line, which is one shape however long it is. */
export const MOST_BARS = 100;
/** A longer series is not read out value by value. */
const MOST_VALUES_IN_WORDS = 24;

export const CHART_CONFIG: object = { displayModeBar: false, responsive: true };

const BLUE = '#3f51b5';
const GREY = '#9e9e9e';

/**
 * A tick at every whole number, for an axis of counts or hours that goes up to a small number. Left to
 * itself, Plotly puts ticks between them there. On a longer axis its ticks are whole.
 */
function wholeTicks(largest: number, upTo: number): object {
  return largest <= upTo ? { tick0: 0, dtick: 1 } : {};
}

/** The largest count whose axis needs {@link wholeTicks}, up and across. */
const SMALL_COUNT = 5;
const FEW_HOURS = 10;

function layout(xTitle: string, yTitle: string, yExtra: object = {}, xExtra: object = {}): object {
  return {
    height: 260,
    margin: { l: 56, r: 12, t: 8, b: 48 },
    showlegend: false,
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(0,0,0,0)',
    xaxis: { title: { text: xTitle }, automargin: true, fixedrange: true, ...xExtra },
    yaxis: { title: { text: yTitle }, automargin: true, fixedrange: true, rangemode: 'tozero', ...yExtra },
  };
}

function bars(x: (string | number)[], y: number[], colours: string | string[] = BLUE): object {
  return { type: 'bar', x, y, marker: { color: colours } };
}

/** One value for each interval from the first, numbered from 0. */
function overTime(values: number[]): object {
  const x = values.map((_, index) => index);
  return values.length <= MOST_BARS
    ? bars(x, values)
    : { type: 'scatter', mode: 'lines', x, y: values, line: { color: BLUE, width: 1 } };
}

function listed(labels: readonly string[], values: readonly string[]): string {
  return labels.map((label, index) => `${label} ${values[index]}`).join(', ');
}

/** A short series value by value, a long one by its range. */
function seriesInWords(unit: string, values: number[], write: (value: number) => string): string {
  if (values.length === 0) {
    return 'No values.';
  }
  if (values.length <= MOST_VALUES_IN_WORDS) {
    return listed(values.map((_, index) => `${unit} ${index}:`), values.map(write)) + '.';
  }
  const smallest = values.reduce((a, b) => Math.min(a, b));
  const largest = values.reduce((a, b) => Math.max(a, b));
  return `${values.length} ${unit}s, each from ${write(smallest)} to ${write(largest)}. `
    + 'Every value is listed under "All values".';
}

/** @param durationMinutes T, the configured duration, also for a run ended early */
export function resultCharts(results: RunResults, durationMinutes: number): ResultChart[] {
  const machines = results.machines.map((machine) => machine.machineName);
  const events = results.machines.map((machine) => machine.overheatingEvents);
  const energies = results.machines.map((machine) => machine.energyWh);
  const byMinute = durationMinutes <= LONGEST_RUN_BY_MINUTE;
  const interval = byMinute ? 'minute' : 'hour';
  const energySeries = byMinute ? results.energyPerMinuteWh : results.energyPerHourWh;
  const compared = (estimated: number, real: number) => bars(['Estimated', 'Real'], [estimated, real], [GREY, BLUE]);
  const inWords = (estimated: number, real: number, unit: string) =>
    `Estimated ${estimated.toFixed(2)} ${unit}, real ${real.toFixed(2)} ${unit}.`;

  return [
    {
      id: 'overheating',
      title: 'Overheating events per machine',
      data: [bars(machines, events, '#c62828')],
      // Without any events, the axis still goes up to one.
      layout: layout('', 'Events', {
        ...wholeTicks(Math.max(...events), SMALL_COUNT),
        ...(events.some((n) => n > 0) ? {} : { range: [0, 1] }),
      }),
      description: listed(machines, events.map(String)) + '.',
    },
    {
      id: 'packages-per-hour',
      title: 'Packages per simulated hour',
      data: [overTime(results.packagesPerHour)],
      layout: layout(
        'Simulated hour (0 is the first)',
        'Packages created',
        wholeTicks(results.packagesPerHour.reduce((a, b) => Math.max(a, b), 0), SMALL_COUNT),
        wholeTicks(results.packagesPerHour.length - 1, FEW_HOURS),
      ),
      description: seriesInWords('hour', results.packagesPerHour, String),
    },
    {
      id: 'throughput',
      title: 'Estimated against real throughput',
      data: [compared(results.estimatedThroughput, results.realThroughput)],
      layout: layout('', 'Packages per hour'),
      description: inWords(results.estimatedThroughput, results.realThroughput, 'packages/h'),
    },
    {
      id: 'time-per-package',
      title: 'Estimated against real time per package',
      data: [compared(results.estimatedTimePerPackage, results.realTimePerPackage)],
      layout: layout('', 'Minutes per package'),
      description: inWords(results.estimatedTimePerPackage, results.realTimePerPackage, 'min'),
    },
    {
      id: 'energy-over-time',
      title: `Total energy per simulated ${interval}`,
      data: [overTime(energySeries)],
      layout: layout(
        `Simulated ${interval} (0 is the first)`,
        'Wh in that ' + interval,
        {},
        wholeTicks(energySeries.length - 1, FEW_HOURS),
      ),
      description: seriesInWords(interval, energySeries, (wh) => `${wh.toFixed(2)} Wh`),
    },
    {
      id: 'energy-per-machine',
      title: 'Energy per machine',
      data: [bars(machines, energies)],
      layout: layout('', 'Wh'),
      description: listed(machines, energies.map((wh) => `${wh.toFixed(2)} Wh`)) + '.',
    },
  ];
}

/** Which machines overheated most, in a sentence (SRS ANA-5). */
export function overheatingSentence(results: RunResults): string {
  const names = results.mostOverheated;
  if (names.length === 0) {
    return 'No machine overheated.';
  }
  const most = results.machines.find((machine) => machine.machineName === names[0])!.overheatingEvents;
  const events = most === 1 ? '1 event' : `${most} events`;
  if (names.length === 1) {
    return `${names[0]} overheated most often: ${events}.`;
  }
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]} overheated most often: ${events} each.`;
}
