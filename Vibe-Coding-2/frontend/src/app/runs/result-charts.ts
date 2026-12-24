import { PlotConfig, PlotData, PlotLayout } from 'plotly.js-dist-min';

import { RunResults } from './run-history.model';

/** Up to a duration of this many minutes the energy is charted per minute, beyond it per hour (SRS ANA-4). */
export const LONGEST_PER_MINUTE = 300;

/** Up to this many bars, each bears its value, so that it can be read without pointing at it. */
const MOST_LABELLED_BARS = 24;

export const CHART_CONFIG: PlotConfig = { responsive: true, displayModeBar: false };

export interface ResultChart {
  readonly key: string;
  readonly title: string;
  readonly data: PlotData[];
  readonly layout: PlotLayout;
}

const COLOUR = '#3f51b5';
/** The estimate is paler than what really happened. */
const ESTIMATE_AND_REAL = ['#9fa8da', COLOUR];
const OVERHEATING = '#c62828';

interface Bars {
  readonly key: string;
  readonly title: string;
  readonly x: readonly (string | number)[];
  readonly y: readonly number[];
  readonly xTitle: string;
  readonly yTitle: string;
  /** The decimals of a value: none for a count. */
  readonly decimals: 0 | 2;
  readonly colour?: string | readonly string[];
}

/** Up to this count, Plotly would step in fractions, so the axis is told to step by 1. */
const LARGEST_STEPPED_BY_ONE = 10;

/** @return what an axis of counts needs to step in whole numbers, for the largest count */
function wholeSteps(largest: number): Record<string, unknown> {
  if (largest > LARGEST_STEPPED_BY_ONE) {
    return {};
  }
  // With nothing to count, the axis still goes up to 1.
  return { dtick: 1, ...(largest === 0 ? { range: [0, 1] } : {}) };
}

function barChart({ key, title, x, y, xTitle, yTitle, decimals, colour = COLOUR }: Bars): ResultChart {
  // Numbered intervals can be thousands, so their axis is a number line; names are categories.
  const numbered = typeof x[0] !== 'string';
  const labelled = x.length <= MOST_LABELLED_BARS;
  return {
    key,
    title,
    data: [
      {
        type: 'bar',
        x,
        y,
        marker: { color: colour },
        ...(labelled ? { text: y.map((value) => value.toFixed(decimals)), textposition: 'auto' } : {}),
        // The labels are text, not to be repeated beside the value pointed at.
        hovertemplate: `%{x}: %{y:.${decimals}f}<extra></extra>`,
      },
    ],
    layout: {
      height: 260,
      margin: { l: 56, r: 12, t: 8, b: 48 },
      showlegend: false,
      xaxis: {
        title: { text: xTitle },
        automargin: true,
        fixedrange: true,
        ...(numbered
          ? { range: [0.5, Math.max(x.length, 1) + 0.5], tickformat: 'd', ...(labelled ? { dtick: 1 } : {}) }
          : { type: 'category' }),
      },
      yaxis: {
        title: { text: yTitle },
        rangemode: 'tozero',
        automargin: true,
        fixedrange: true,
        ...(decimals === 0 ? wholeSteps(Math.max(0, ...y)) : {}),
      },
    },
  };
}

/** The six charts of SRS ANA-4, for a run with a configured duration of so many minutes. */
export function resultCharts(results: RunResults, minutes: number): ResultChart[] {
  const machines = results.machines.map((machine) => machine.machineName);
  // By the configured duration, also for a run that was stopped early.
  const perMinute = minutes <= LONGEST_PER_MINUTE;
  const energy = perMinute ? results.energyPerMinuteWh : results.energyPerHourWh;
  const interval = perMinute ? 'minute' : 'hour';
  /** 1 for the first interval. */
  const numbers = (values: readonly number[]) => values.map((_, index) => index + 1);
  return [
    barChart({
      key: 'overheating',
      title: 'Overheating events per machine',
      x: machines,
      y: results.machines.map((machine) => machine.overheatingCounter),
      xTitle: 'Machine',
      yTitle: 'Overheating events',
      decimals: 0,
      colour: OVERHEATING,
    }),
    barChart({
      key: 'packages-per-hour',
      title: 'Packages created in each simulated hour',
      x: numbers(results.packagesPerHour),
      y: results.packagesPerHour,
      xTitle: 'Simulated hour (1 is the first)',
      yTitle: 'Packages',
      decimals: 0,
    }),
    barChart({
      key: 'throughput',
      title: 'Estimated against real throughput',
      x: ['Estimated', 'Real'],
      y: [results.estimatedThroughput, results.realThroughput],
      xTitle: '',
      yTitle: 'Packages per hour',
      decimals: 2,
      colour: ESTIMATE_AND_REAL,
    }),
    barChart({
      key: 'time-per-package',
      title: 'Estimated against real time per package',
      x: ['Estimated', 'Real'],
      y: [results.estimatedTimePerPackage, results.realTimePerPackage],
      xTitle: '',
      yTitle: 'Minutes',
      decimals: 2,
      colour: ESTIMATE_AND_REAL,
    }),
    barChart({
      key: 'energy-over-time',
      title: `Total energy used in each simulated ${interval}`,
      x: numbers(energy),
      y: energy,
      xTitle: `Simulated ${interval} (1 is the first)`,
      yTitle: 'Energy (Wh)',
      decimals: 2,
    }),
    barChart({
      key: 'energy-per-machine',
      title: 'Energy per machine',
      x: machines,
      y: results.machines.map((machine) => machine.energyWh),
      xTitle: 'Machine',
      yTitle: 'Energy (Wh)',
      decimals: 2,
    }),
  ];
}
