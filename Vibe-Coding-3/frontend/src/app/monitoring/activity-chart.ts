/** How many one-second samples the backend keeps and the chart has room for. */
export const ACTIVITY_SAMPLES = 60;

export interface ActivityChart {
  data: object[];
  layout: object;
  config: object;
}

/**
 * One bar per sample, full height when the machine was RUNNING. The newest sample is at the right; a
 * short history leaves the left side empty. New objects on every call, as Plotly may modify them.
 */
export function activityChart(samples: readonly boolean[]): ActivityChart {
  return {
    data: [
      {
        type: 'bar',
        x: samples.map((_, index) => index - samples.length + 1),
        y: samples.map((running) => (running ? 1 : 0)),
        marker: { color: '#2e7d32' },
        hoverinfo: 'skip',
      },
    ],
    layout: {
      height: 72,
      // Wide enough at the sides for the axis labels: Plotly hides one that would stick out.
      margin: { l: 28, r: 16, t: 2, b: 18 },
      bargap: 0.1,
      showlegend: false,
      paper_bgcolor: 'rgba(0,0,0,0)',
      plot_bgcolor: '#eeeeee',
      xaxis: {
        range: [0.5 - ACTIVITY_SAMPLES, 0.5],
        tickvals: [1 - ACTIVITY_SAMPLES, 0],
        ticktext: [`${ACTIVITY_SAMPLES - 1} s ago`, 'now'],
        tickfont: { size: 10 },
        fixedrange: true,
        showgrid: false,
        zeroline: false,
      },
      yaxis: { range: [0, 1], visible: false, fixedrange: true },
    },
    config: { staticPlot: true, responsive: true, displayModeBar: false },
  };
}

export function describeActivity(samples: readonly boolean[]): string {
  if (samples.length === 0) {
    return 'No activity samples yet';
  }
  const running = samples.filter(Boolean).length;
  return `Running in ${running} of the last ${samples.length} samples`;
}
