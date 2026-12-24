import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Input,
  NgZone,
  OnChanges,
  OnDestroy,
  ViewChild,
  inject,
} from '@angular/core';
import type { PlotlyStatic } from 'plotly.js-dist-min';

import { PLOTLY_LOADER } from './plotly-loader';

/**
 * The one chart component of the application. A new value of any input redraws with `Plotly.react`,
 * which updates the chart in place. Pass new objects to change a chart; Plotly may modify them.
 */
@Component({
  selector: 'app-plotly-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div #plot></div>',
  styles: ':host { display: block; }',
})
export class PlotlyChartComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() data: object[] = [];
  @Input() layout: object = {};
  @Input() config: object = {};

  @ViewChild('plot', { static: true }) private plot!: ElementRef<HTMLDivElement>;

  private readonly load = inject(PLOTLY_LOADER);
  private readonly zone = inject(NgZone);
  private plotly: PlotlyStatic | null = null;
  private viewReady = false;
  private destroyed = false;

  ngAfterViewInit(): void {
    this.viewReady = true;
    this.draw();
  }

  ngOnChanges(): void {
    if (this.viewReady) {
      this.draw();
    }
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.plotly?.purge(this.plot.nativeElement);
  }

  private draw(): void {
    // Plotly's own timers and listeners must not trigger change detection.
    this.zone.runOutsideAngular(() => {
      this.load()
        .then((plotly) => {
          if (!this.destroyed) {
            this.plotly = plotly;
            return plotly.react(this.plot.nativeElement, this.data, this.layout, this.config);
          }
          return undefined;
        })
        .catch((error) => console.error('Cannot draw a chart', error));
    });
  }
}
