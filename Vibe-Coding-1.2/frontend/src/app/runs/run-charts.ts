/** The six charts of a run (ANA-4), as the traces and layouts that Plotly draws. */

import type { PlotlyLayout, PlotlyTrace } from 'plotly.js-dist-min';

import { RunResults } from './runs.model';

/** Up to this duration T in minutes the energy is charted per minute, above it per hour. */
export const MINUTE_SERIES_UP_TO = 300;

export interface RunChart {
  key: 'overheating' | 'per-hour' | 'throughput' | 'time' | 'energy-series' | 'energy-machines';
  title: string;
  data: PlotlyTrace[];
  layout: PlotlyLayout;
}

const COLOUR = '#3f51b5';

/**
 * The library divides the steps of an axis that spans only a few values, into hours such as 0.4 or half an
 * event. Up to these spans a whole-number axis is therefore told to step by 1.
 */
const FEW_NUMBERED = 10;
const FEW_COUNTED = 5;

const WHOLE_STEPS = { dtick: 1 };

/** Steps for an axis of counts, such as events or packages. */
function counting(values: readonly number[]): object {
  return values.every((value) => value <= FEW_COUNTED) ? WHOLE_STEPS : {};
}

/** Steps for an axis that numbers the hours or minutes of a series. */
function numbering(values: readonly number[]): object {
  return values.length <= FEW_NUMBERED ? WHOLE_STEPS : {};
}

/**
 * A bar chart with these axis titles; `room` is the space below for the labels of the x-axis. The library
 * widens the margins further where a label would otherwise be cut off.
 */
function bars(key: RunChart['key'], title: string, x: readonly (string | number)[], y: readonly number[],
  xTitle: string, yTitle: string, { room = 48, xSteps = {}, ySteps = {} } = {}): RunChart {
  return {
    key,
    title,
    data: [{ type: 'bar', x: [...x], y: [...y], marker: { color: COLOUR } }],
    // Plotly writes into the layout it is given, so each chart has its own.
    layout: {
      height: 260,
      margin: { l: 56, r: 8, t: 8, b: room },
      xaxis: { title: { text: xTitle }, fixedrange: true, automargin: true, ...xSteps },
      yaxis: { title: { text: yTitle }, rangemode: 'tozero', fixedrange: true, automargin: true, ...ySteps },
      showlegend: false,
      bargap: x.length > 60 ? 0 : 0.2
    }
  };
}

/** Numbered from 0, so that an hour or minute has the number it has in the results. */
function numbers(count: number): number[] {
  return Array.from({ length: count }, (_, index) => index);
}

/** @param durationMinutes the configured T, which decides how the energy over time is charted */
export function runCharts(results: RunResults, durationMinutes: number): RunChart[] {
  const machines = results.machines.map((machine) => machine.machineName);
  const perMinute = durationMinutes <= MINUTE_SERIES_UP_TO;
  const series = perMinute ? results.minuteEnergy : results.hourlyEnergy;
  const interval = perMinute ? 'minute' : 'hour';
  const pair = ['Estimated', 'Real'];
  const overheatings = results.machines.map((machine) => machine.overheatingEvents);
  return [
    bars('overheating', 'Overheating events per machine', machines, overheatings, '', 'Events',
      { room: 96, ySteps: counting(overheatings) }),
    bars('per-hour', 'Packages per simulated hour', numbers(results.packagesPerHour.length), results.packagesPerHour,
      'Simulated hour', 'Packages created',
      { xSteps: numbering(results.packagesPerHour), ySteps: counting(results.packagesPerHour) }),
    bars('throughput', 'Estimated against real throughput', pair,
      [results.estimatedThroughput, results.realThroughput], '', 'Packages/h'),
    bars('time', 'Estimated against real time per package', pair,
      [results.estimatedTimePerPackage, results.realTimePerPackage], '', 'min'),
    bars('energy-series', `Total energy in each simulated ${interval}`, numbers(series.length), series,
      `Simulated ${interval}`, 'Wh', { xSteps: numbering(series) }),
    bars('energy-machines', 'Energy per machine', machines, results.machines.map((machine) => machine.energy), '',
      'Wh', { room: 96 })
  ];
}
