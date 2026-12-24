import type { Data, Layout } from 'plotly.js-dist-min';

import { Suggestions } from '../core/models';

const DAY = 1440;

export const WINDOW_COLOUR = 'rgba(63, 81, 181, 0.12)';

/** Colours of the best slot and of the alternative. */
export const SLOT_COLOURS = ['rgba(46, 125, 50, 0.40)', 'rgba(249, 168, 37, 0.40)'];

const minuteOf = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));

const timeOf = (minute: number) =>
  `${String(Math.floor(minute / 60) % 24).padStart(2, '0')}:${String(minute % 60).padStart(2, '0')}`;

/**
 * The parts of the day that a span from one time of day to another covers: two if it runs past midnight, the
 * whole day if it ends where it starts.
 */
export function partsOfDay(from: string, to: string): [number, number][] {
  const start = minuteOf(from);
  const end = minuteOf(to);
  if (start === end) {
    return [[0, DAY]];
  }
  const parts: [number, number][] = start < end ? [[start, end]] : [[start, DAY], [0, end]];
  return parts.filter(([a, b]) => a < b);
}

function shade(from: string, to: string, colour: string, height: number) {
  return partsOfDay(from, to).map(([x0, x1]) => ({
    type: 'rect',
    xref: 'x',
    yref: 'paper',
    x0,
    x1,
    y0: 0,
    y1: height,
    fillcolor: colour,
    line: { width: 0 },
    layer: 'below'
  }));
}

/** The daily throughput profile with the peak window and the suggested slots (SRS SCH-6). */
export function profileChart(suggestions: Suggestions): { data: Data[]; layout: Layout } {
  const minutes = suggestions.profile.map((_, minute) => minute);
  const hours = [0, 3, 6, 9, 12, 15, 18, 21, 24].map(hour => hour * 60);
  return {
    data: [
      {
        type: 'scatter',
        mode: 'lines',
        name: 'Throughput',
        x: minutes,
        y: suggestions.profile,
        text: minutes.map(timeOf),
        hovertemplate: '%{text}: %{y:.0f} %<extra></extra>',
        line: { color: '#3f51b5' }
      }
    ],
    layout: {
      height: 220,
      margin: { l: 48, r: 8, t: 8, b: 32 },
      showlegend: false,
      xaxis: { range: [0, DAY], tickvals: hours, ticktext: hours.map(hour => (hour === DAY ? '24:00' : timeOf(hour))),
        fixedrange: true },
      yaxis: { range: [0, 105], title: { text: 'Throughput %' }, fixedrange: true },
      shapes: [
        ...shade(suggestions.windowStart, suggestions.windowEnd, WINDOW_COLOUR, 1),
        ...suggestions.slots.flatMap((slot, index) => shade(slot.start, slot.end, SLOT_COLOURS[index], 0.5))
      ]
    }
  };
}
