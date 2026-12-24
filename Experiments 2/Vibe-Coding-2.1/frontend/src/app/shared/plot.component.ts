import { AfterViewInit, Component, ElementRef, Input, OnChanges, OnDestroy, ViewChild } from '@angular/core';
import type { Data, Layout } from 'plotly.js-dist-min';

type Plotly = typeof import('plotly.js-dist-min');

let loading: Promise<Plotly> | undefined;

/** Plotly, loaded when a chart is first drawn: it is large, and most views need none. */
function loadPlotly(): Promise<Plotly> {
  loading ??= import('./plotly-library').then(({ plotlyLibrary }) => {
    // A package in the old module format arrives as the default export.
    return (plotlyLibrary as unknown as { default?: Plotly }).default ?? plotlyLibrary;
  });
  return loading;
}

/** A Plotly chart that follows its data and layout. */
@Component({
  selector: 'app-plot',
  standalone: true,
  template: '<div #area class="area"></div>',
  styles: [':host { display: block; } .area { width: 100%; }']
})
export class PlotComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input({ required: true }) data: Data[] = [];
  @Input() layout: Layout = {};

  @ViewChild('area', { static: true }) private area!: ElementRef<HTMLElement>;

  private shown = false;
  private destroyed = false;
  private plotly?: Plotly;

  ngOnChanges(): void {
    if (this.shown) {
      void this.draw();
    }
  }

  ngAfterViewInit(): void {
    this.shown = true;
    void this.draw();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.plotly?.purge(this.area.nativeElement);
  }

  private async draw(): Promise<void> {
    const plotly = await loadPlotly();
    if (!this.destroyed) {
      this.plotly = plotly;
      // Draws with what is current by now, so an older call cannot overwrite a newer one.
      await plotly.react(this.area.nativeElement, this.data, this.layout, { displayModeBar: false, responsive: true });
    }
  }
}
