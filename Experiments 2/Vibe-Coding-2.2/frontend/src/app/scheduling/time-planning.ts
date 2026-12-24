import { HourView, TimelineView } from '../core/schedule.models';

/** `2026-12-06 00:00-01:00`. */
export function hourLabel(h: HourView): string {
  return `${h.date} ${h.from}-${h.to}`;
}

/** `2.35 %`. */
export function errorRateLabel(rate: number): string {
  return `${rate.toFixed(2)} %`;
}

/** A draft: a suggested hour the user tried on this view only (SCH-9); never sent to the backend. */
export interface Draft {
  machine: string;
  date: string;
  from: string;
  to: string;
  throughput: number;
  errorRate: number;
}

export function draftOf(machineLabel: string, h: HourView): Draft {
  return { machine: machineLabel, date: h.date, from: h.from, to: h.to, throughput: h.throughput, errorRate: h.errorRate };
}

export function sameDraft(a: Draft, b: Draft): boolean {
  return a.machine === b.machine && a.date === b.date && a.from === b.from;
}

/** The throughput line of the month with the best and second-best hour as marked points. */
export function timelineChart(view: TimelineView): { data: unknown[]; layout: Record<string, unknown> } {
  const at = (h: { date: string; from: string }) => `${h.date}T${h.from}`;
  const mark = (h: HourView, name: string, color: string) => ({
    type: 'scatter', mode: 'markers', name, x: [at(h)], y: [h.throughput],
    marker: { size: 12, color, line: { width: 2, color: '#fff' } },
  });
  const data = [
    {
      type: 'scatter', mode: 'lines', name: 'Throughput', x: view.points.map((p) => p.time), y: view.points.map((p) => p.throughput),
      line: { color: '#1565c0', width: 1.5 },
    },
    mark(view.best, 'Best hour', '#2e7d32'),
    mark(view.secondBest, 'Second-best hour', '#ef6c00'),
  ];
  const layout = {
    height: 320,
    margin: { l: 56, r: 16, t: 8, b: 48 },
    showlegend: true,
    legend: { orientation: 'h', y: -0.2 },
    xaxis: { title: { text: 'Hour of the month' } },
    yaxis: { title: { text: 'Throughput' }, rangemode: 'tozero' },
  };
  return { data, layout };
}
