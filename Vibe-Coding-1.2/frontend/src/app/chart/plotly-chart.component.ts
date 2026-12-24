import {
  AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, InjectionToken, Input, OnChanges, OnDestroy,
  ViewChild, inject
} from '@angular/core';
import type { Plotly, PlotlyConfig, PlotlyLayout, PlotlyTrace } from 'plotly.js-dist-min';

export type PlotlyLoader = () => Promise<Plotly>;

let plotly: Promise<Plotly> | null = null;

/**
 * Loads Plotly when the first chart needs it. The library is several megabytes: imported this way it
 * becomes a file of its own that the start of the application does not wait for.
 */
export const PLOTLY_LOADER = new InjectionToken<PlotlyLoader>('PLOTLY_LOADER', {
  providedIn: 'root',
  factory: () => () => {
    plotly ??= import('plotly.js-dist-min').then((module) => module.default ?? (module as unknown as Plotly));
    return plotly;
  }
});

/** The one chart component: shows traces with a layout and redraws them when they change. */
@Component({
  selector: 'app-plotly-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div #plot class="plot"></div>',
  styles: [':host { display: block; } .plot { width: 100%; height: 100%; }']
})
export class PlotlyChartComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input({ required: true }) data: PlotlyTrace[] = [];
  @Input() layout: PlotlyLayout = {};
  @Input() config: PlotlyConfig = {};

  @ViewChild('plot', { static: true }) private plot!: ElementRef<HTMLDivElement>;

  private readonly loadPlotly = inject(PLOTLY_LOADER);
  private library: Plotly | null = null;
  private destroyed = false;

  ngAfterViewInit(): void {
    this.loadPlotly().then(
      (library) => {
        // The component may be gone by the time the library has arrived.
        if (!this.destroyed) {
          this.library = library;
          this.draw();
        }
      },
      (error: unknown) => console.error('Cannot load the chart library', error)
    );
  }

  ngOnChanges(): void {
    // Until the library is there, the draw after loading takes the latest inputs.
    this.draw();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.library?.purge(this.plot.nativeElement);
  }

  private draw(): void {
    this.library?.react(this.plot.nativeElement, this.data, this.layout, this.config)
      .catch((error: unknown) => console.error('Cannot draw a chart', error));
  }
}
