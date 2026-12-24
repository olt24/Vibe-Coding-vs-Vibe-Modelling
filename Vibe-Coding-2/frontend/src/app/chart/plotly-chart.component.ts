import { AfterViewInit, Component, ElementRef, inject, Input, NgZone, OnChanges, OnDestroy, ViewChild } from '@angular/core';
import Plotly, { PlotConfig, PlotData, PlotLayout } from 'plotly.js-dist-min';

/** The one wrapper around Plotly, used for every chart. */
@Component({
  selector: 'app-plotly-chart',
  standalone: true,
  // Plotly may size its content as 100 % of this element, as after a window resize,
  // so a height asked for in the layout belongs to the element too.
  template: `<div #plot [style.height.px]="layout['height']"></div>`,
  styles: ':host { display: block; }',
})
export class PlotlyChartComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input({ required: true }) data: PlotData[] = [];
  @Input() layout: PlotLayout = {};
  @Input() config: PlotConfig = {};

  @ViewChild('plot', { static: true }) private plot!: ElementRef<HTMLElement>;

  private readonly zone = inject(NgZone);
  private drawable = false;
  private destroyed = false;
  private queue: Promise<unknown> = Promise.resolve();

  /** Settles when everything asked for so far is drawn. */
  get rendered(): Promise<unknown> {
    return this.queue;
  }

  ngAfterViewInit(): void {
    this.drawable = true;
    this.draw();
  }

  ngOnChanges(): void {
    if (this.drawable) {
      this.draw();
    }
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.then(() => Plotly.purge(this.plot.nativeElement));
  }

  private draw(): void {
    const { data, layout, config } = this;
    // Plotly writes into the layout it is given, and removes its height on a resize.
    // It gets a copy, so that a layout shared by several charts stays as it is.
    this.then(() =>
      this.destroyed ? undefined : Plotly.react(this.plot.nativeElement, data, structuredClone(layout), config),
    );
  }

  /** Runs calls of Plotly one after another, outside Angular: drawing needs no change detection. */
  private then(call: () => unknown): void {
    this.zone.runOutsideAngular(() => {
      this.queue = this.queue.then(call).catch((error) => console.error('A chart could not be drawn', error));
    });
  }
}
