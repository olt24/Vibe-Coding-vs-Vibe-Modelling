import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { PlotlyStatic } from 'plotly.js-dist-min';

import { activityChart } from '../monitoring/activity-chart';
import { PlotlyChartComponent } from './plotly-chart.component';
import { PLOTLY_LOADER } from './plotly-loader';

@Component({
  standalone: true,
  imports: [PlotlyChartComponent],
  template: '@if (shown) { <app-plotly-chart [data]="data" [layout]="layout" [config]="config" /> }',
})
class HostComponent {
  shown = true;
  data: object[] = [{ type: 'bar', y: [1, 0, 1] }];
  layout: object = { width: 200, height: 100 };
  config: object = { staticPlot: true };
}

/** Lets resolved promises run. */
const settle = () => new Promise((resolve) => setTimeout(resolve));

describe('PlotlyChartComponent', () => {
  describe('with a recording library', () => {
    let plotly: jasmine.SpyObj<PlotlyStatic>;
    let release: () => void;

    beforeEach(() => {
      plotly = jasmine.createSpyObj<PlotlyStatic>('plotly', ['react', 'purge']);
      plotly.react.and.resolveTo(undefined);
      const loaded = new Promise<PlotlyStatic>((resolve) => (release = () => resolve(plotly)));
      TestBed.configureTestingModule({ providers: [{ provide: PLOTLY_LOADER, useValue: () => loaded }] });
    });

    it('draws with react, and again for every changed input', async () => {
      const fixture = TestBed.createComponent(HostComponent);
      fixture.detectChanges();
      release();
      await settle();
      expect(plotly.react).toHaveBeenCalledTimes(1);

      const host = fixture.componentInstance;
      for (const change of [() => (host.data = []), () => (host.layout = {}), () => (host.config = {})]) {
        change();
        fixture.detectChanges();
        await settle();
      }
      fixture.detectChanges();
      await settle();

      expect(plotly.react).toHaveBeenCalledTimes(4);
      const element = plotly.react.calls.first().args[0];
      expect(plotly.react.calls.allArgs().every((args) => args[0] === element)).toBeTrue();
      expect(plotly.react.calls.mostRecent().args.slice(1)).toEqual([[], {}, {}]);
    });

    it('purges the chart when destroyed', async () => {
      const fixture = TestBed.createComponent(HostComponent);
      fixture.detectChanges();
      release();
      await settle();

      fixture.componentInstance.shown = false;
      fixture.detectChanges();

      expect(plotly.purge).toHaveBeenCalledOnceWith(plotly.react.calls.first().args[0]);
    });

    it('draws nothing if destroyed before the library has loaded', async () => {
      const fixture = TestBed.createComponent(HostComponent);
      fixture.detectChanges();

      fixture.componentInstance.shown = false;
      fixture.detectChanges();
      release();
      await settle();

      expect(plotly.react).not.toHaveBeenCalled();
      expect(plotly.purge).not.toHaveBeenCalled();
    });
  });

  it('draws with the real library', async () => {
    const fixture = TestBed.createComponent(HostComponent);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();

    await TestBed.inject(PLOTLY_LOADER)();
    await settle();

    expect(fixture.nativeElement.querySelectorAll('.plot-container .point').length).toBe(3);
    fixture.nativeElement.remove();
  });

  // Plotly hides a tick label that would stick out of the chart, while its text stays in the page.
  it('shows both ends of the time axis of an activity chart on a narrow card', async () => {
    const fixture = TestBed.createComponent(HostComponent);
    const chart = activityChart([true, false, true]);
    Object.assign(fixture.componentInstance, chart);
    fixture.nativeElement.style.cssText = 'display: block; width: 248px';
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();

    await TestBed.inject(PLOTLY_LOADER)();
    await settle();

    const labels = Array.from<SVGTextElement>(fixture.nativeElement.querySelectorAll('.xtick text'));
    expect(labels.map((label) => label.textContent)).toEqual(['59 s ago', 'now']);
    expect(labels.map((label) => getComputedStyle(label).opacity)).toEqual(['1', '1']);
    fixture.nativeElement.remove();
  });
});
