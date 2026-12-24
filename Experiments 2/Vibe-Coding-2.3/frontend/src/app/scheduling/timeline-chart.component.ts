import { Component, ElementRef, Input, OnChanges, OnDestroy, ViewChild, inject } from '@angular/core';
import { TimelineData, TimelinePoint } from '../core/models';
import { PLOTLY, PlotlyLib } from '../shared/plotly';

/** "2027-06-01 03:00": Plotly reads it as a plain local time, so no clock change shifts a point. */
const x = (p: TimelinePoint) => p.time.replace('T', ' ');
const hover = (p: TimelinePoint) => `error rate ${p.errorRate.toFixed(2)} %`;

/** Throughput over the month as a line, the suggested hours as markers. */
export function timelineFigure(data: TimelineData) {
  return {
    data: [
      {
        type: 'scatter', mode: 'lines', name: 'Throughput', line: { width: 1 },
        x: data.points.map(x), y: data.points.map((p) => p.throughput), text: data.points.map(hover),
      },
      {
        type: 'scatter', mode: 'markers', name: 'Suggested hours', marker: { size: 11, color: '#2e7d32' },
        x: data.suggestions.map(x), y: data.suggestions.map((p) => p.throughput), text: data.suggestions.map(hover),
      },
    ],
    layout: {
      height: 320,
      margin: { l: 56, r: 8, t: 8, b: 52 },
      legend: { orientation: 'h' },
      yaxis: { title: { text: 'Throughput' }, rangemode: 'tozero' },
    },
  };
}

/** Draws {@link timelineFigure} with Plotly. */
@Component({
  selector: 'app-timeline-chart',
  standalone: true,
  template: '<div #plot data-testid="timeline-chart"></div>',
})
export class TimelineChartComponent implements OnChanges, OnDestroy {
  private readonly load = inject(PLOTLY);
  private library?: PlotlyLib;
  private destroyed = false;

  @Input({ required: true }) data!: TimelineData;
  @ViewChild('plot', { static: true }) private plot!: ElementRef<HTMLElement>;

  ngOnChanges(): void {
    this.load().then(
      (library) => {
        if (!this.destroyed) {
          this.library = library;
          const figure = timelineFigure(this.data);
          library.react(this.plot.nativeElement, figure.data, figure.layout, { responsive: true });
        }
      },
      () => undefined, // without the library the suggested hours are still listed
    );
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.library?.purge(this.plot.nativeElement);
  }
}
