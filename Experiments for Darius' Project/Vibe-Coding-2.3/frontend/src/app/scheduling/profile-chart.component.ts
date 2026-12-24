import { Component, ElementRef, Input, OnChanges, OnDestroy, ViewChild, inject } from '@angular/core';
import { SuggestedSlot, Suggestions } from '../core/models';
import { PLOTLY, PlotlyLib } from '../shared/plotly';

const WINDOW_COLOUR = 'rgba(198, 40, 40, 0.12)';
const SLOT_COLOURS = ['rgba(46, 125, 50, 0.35)', 'rgba(21, 101, 192, 0.30)'];

const hours = (time: string) => Number(time.slice(0, 2)) + Number(time.slice(3, 5)) / 60;

/** The parts of the day a range covers, in hours; a range that wraps past midnight has two. */
export function dayRanges(start: string, end: string): [number, number][] {
  const from = hours(start);
  const to = hours(end);
  if (from === to) {
    return [[0, 24]];
  }
  if (from < to) {
    return [[from, to]];
  }
  return to === 0 ? [[from, 24]] : [[from, 24], [0, to]];
}

/** The throughput profile as a line, with the peak window and the suggested slots shaded. */
export function profileFigure(suggestions: Suggestions) {
  const shade = (colour: string) => (range: [number, number]) => ({
    type: 'rect', xref: 'x', yref: 'paper', x0: range[0], x1: range[1], y0: 0, y1: 1,
    fillcolor: colour, line: { width: 0 }, layer: 'below',
  });
  const slotShapes = suggestions.slots.flatMap((slot: SuggestedSlot, i) => dayRanges(slot.start, slot.end).map(shade(SLOT_COLOURS[i])));
  return {
    data: [
      {
        type: 'scatter', mode: 'lines', name: 'Throughput',
        x: suggestions.profile.map((_, minute) => minute / 60),
        y: suggestions.profile,
        hovertemplate: '%{y:.0f} %<extra></extra>',
      },
    ],
    layout: {
      height: 200,
      margin: { l: 48, r: 8, t: 8, b: 36 },
      showlegend: false,
      xaxis: { range: [0, 24], dtick: 3, title: { text: 'Hour of day' } },
      yaxis: { range: [0, 105], title: { text: 'Throughput %' } },
      shapes: [...dayRanges(suggestions.windowStart, suggestions.windowEnd).map(shade(WINDOW_COLOUR)), ...slotShapes],
    },
  };
}

/** Draws {@link profileFigure} with Plotly. */
@Component({
  selector: 'app-profile-chart',
  standalone: true,
  template: '<div #plot data-testid="profile-chart"></div>',
})
export class ProfileChartComponent implements OnChanges, OnDestroy {
  private readonly load = inject(PLOTLY);
  private library?: PlotlyLib;
  private destroyed = false;

  @Input({ required: true }) suggestions!: Suggestions;
  @ViewChild('plot', { static: true }) private plot!: ElementRef<HTMLElement>;

  ngOnChanges(): void {
    this.load().then(
      (library) => {
        if (!this.destroyed) {
          this.library = library;
          // the latest input is drawn, whichever load call finishes
          const figure = profileFigure(this.suggestions);
          library.react(this.plot.nativeElement, figure.data, figure.layout, { displayModeBar: false, responsive: true });
        }
      },
      () => undefined, // without the library the slot buttons still work
    );
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.library?.purge(this.plot.nativeElement);
  }
}
