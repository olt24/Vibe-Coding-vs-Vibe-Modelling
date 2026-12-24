import type { Data, Layout } from 'plotly.js-dist-min';

import { Timeline, TimelineHour } from '../core/models';

/** Colours of the best and second-best hour. */
export const HOUR_COLOURS = ['#2e7d32', '#f9a825'];

/** The date of an hour, `yyyy-MM-dd`. */
export const dateOf = (hour: TimelineHour) => hour.start.slice(0, 10);

/** The one-hour range of an hour, `HH:mm–HH:mm`. */
export const rangeOf = (hour: TimelineHour) => `${hour.start.slice(11)}–${hour.end.slice(11)}`;

/** The error rate as shown, in percent with two decimals. */
export const errorRateText = (errorRate: number) => `${errorRate.toFixed(2)} %`;

/** The hourly throughput of the month with the two suggested hours marked (SRS SCH-9). */
export function timelineChart(timeline: Timeline): { data: Data[]; layout: Layout } {
  const hours = [timeline.best, timeline.secondBest];
  return {
    data: [
      {
        type: 'scatter',
        mode: 'lines',
        name: 'Throughput',
        x: timeline.points.map(point => point.time),
        y: timeline.points.map(point => point.throughput),
        customdata: timeline.points.map(point => errorRateText(point.errorRate)),
        hovertemplate: '%{x}: %{y} units, error rate %{customdata}<extra></extra>',
        line: { color: '#3f51b5', width: 1 }
      },
      {
        type: 'scatter',
        mode: 'markers',
        name: 'Suggested hours',
        x: hours.map(hour => hour.start),
        y: hours.map(hour => hour.throughput),
        text: ['Best hour', 'Second-best hour'],
        hovertemplate: '%{text}: %{x}<extra></extra>',
        marker: { size: 11, color: HOUR_COLOURS, line: { color: 'white', width: 1 } }
      }
    ],
    layout: {
      height: 320,
      margin: { l: 56, r: 8, t: 8, b: 40 },
      showlegend: false,
      xaxis: { range: [timeline.points[0].time, timeline.points[timeline.points.length - 1].time] },
      yaxis: { title: { text: 'Throughput' }, rangemode: 'tozero' }
    }
  };
}
