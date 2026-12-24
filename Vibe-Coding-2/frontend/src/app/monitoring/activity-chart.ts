import { PlotConfig, PlotData, PlotLayout } from 'plotly.js-dist-min';

import { ACTIVITY_LENGTH } from '../live/twin.model';

/** One bar for each second in which the machine was RUNNING; the newest is at the right. */
export function activityData(samples: readonly boolean[]): PlotData[] {
  return [
    {
      type: 'bar',
      x: samples.map((_, index) => index - samples.length + 1),
      y: samples.map((running) => (running ? 1 : 0)),
      marker: { color: '#2e7d32' },
      width: 1,
    },
  ];
}

export const ACTIVITY_LAYOUT: PlotLayout = {
  height: 72,
  // Wide enough at the sides for the labels under both ends of the axis.
  margin: { l: 18, r: 16, t: 4, b: 18 },
  showlegend: false,
  paper_bgcolor: 'rgba(0,0,0,0)',
  plot_bgcolor: '#f2f2f2',
  // Fixed, so that few samples are not stretched over the whole width.
  xaxis: { range: [-ACTIVITY_LENGTH + 0.5, 0.5], tickvals: [-59, -30, 0], ticktext: ['-59 s', '-30 s', 'now'],
    tickfont: { size: 10 }, fixedrange: true },
  yaxis: { range: [0, 1], visible: false, fixedrange: true },
};

export const ACTIVITY_CONFIG: PlotConfig = { staticPlot: true, responsive: true };
