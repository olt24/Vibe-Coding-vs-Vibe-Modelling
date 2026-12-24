import { SlotView, SuggestionsView } from '../core/schedule.models';

const DAY = 1440;

/** `23:00-01:00`. */
export function slotRange(slot: SlotView): string {
  return `${slot.start}-${slot.end}`;
}

/** The depletion in whole percent, e.g. `6 %`. */
export function depletionLabel(slot: SlotView): string {
  return `${Math.round(slot.depletionPercent)} %`;
}

export function minuteOf(time: string): number {
  return Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));
}

/** The hour ranges `[from, to]` an area from `startMinute` for `length` minutes covers on a 0 to 24 axis; two if it wraps. */
export function hourRanges(startMinute: number, length: number): [number, number][] {
  const clamped = Math.min(length, DAY);
  if (clamped >= DAY) {
    return [[0, 24]];
  }
  const end = startMinute + clamped;
  return end <= DAY
    ? [[startMinute / 60, end / 60]]
    : [
        [startMinute / 60, 24],
        [0, (end - DAY) / 60],
      ];
}

function rect(range: [number, number], color: string): Record<string, unknown> {
  return {
    type: 'rect', xref: 'x', yref: 'paper', x0: range[0], x1: range[1], y0: 0, y1: 1,
    fillcolor: color, opacity: 0.35, line: { width: 0 }, layer: 'below',
  };
}

/** The throughput profile as one line, with the peak window and the suggested slots as shaded areas. */
export function chartOf(view: SuggestionsView): { data: unknown[]; layout: Record<string, unknown> } {
  const windowLength = ((minuteOf(view.windowEnd) - minuteOf(view.windowStart) + DAY) % DAY) || DAY;
  const shapes: Record<string, unknown>[] = [];
  hourRanges(minuteOf(view.windowStart), windowLength).forEach((r) => shapes.push(rect(r, '#ffb74d')));
  hourRanges(minuteOf(view.best.start), view.durationMinutes).forEach((r) => shapes.push(rect(r, '#66bb6a')));
  if (view.alternative) {
    hourRanges(minuteOf(view.alternative.start), view.durationMinutes).forEach((r) => shapes.push(rect(r, '#42a5f5')));
  }
  const data = [
    {
      type: 'scatter', mode: 'lines', x: view.profile.map((_, i) => i / 60), y: view.profile, name: 'Throughput',
      line: { color: '#1565c0', width: 2 }, hovertemplate: '%{y:.0f} %<extra></extra>',
    },
  ];
  const layout = {
    height: 230,
    margin: { l: 48, r: 12, t: 8, b: 36 },
    showlegend: false,
    xaxis: {
      range: [0, 24], tickvals: [0, 3, 6, 9, 12, 15, 18, 21, 24], ticktext: ['00', '03', '06', '09', '12', '15', '18', '21', '24'],
      title: { text: 'Hour of the day' },
    },
    yaxis: { range: [0, 105], title: { text: 'Throughput (%)' } },
    shapes,
  };
  return { data, layout };
}
