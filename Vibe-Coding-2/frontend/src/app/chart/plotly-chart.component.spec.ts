import { TestBed } from '@angular/core/testing';
import Plotly from 'plotly.js-dist-min';

import { PlotlyChartComponent } from './plotly-chart.component';

/** What Plotly keeps on a drawn element. */
type Drawn = HTMLElement & { data?: { y: number[] }[] };

describe('PlotlyChartComponent', () => {
  function create(y: number[]) {
    const fixture = TestBed.createComponent(PlotlyChartComponent);
    fixture.componentRef.setInput('data', [{ type: 'bar', y }]);
    fixture.componentRef.setInput('config', { staticPlot: true });
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    const element: Drawn = fixture.nativeElement.firstElementChild;
    return { fixture, element, chart: fixture.componentInstance };
  }

  it('draws a chart with Plotly', async () => {
    const { fixture, element, chart } = create([1, 0, 1]);

    await chart.rendered;

    expect(element.classList).toContain('js-plotly-plot');
    expect(element.querySelector('svg')).not.toBeNull();
    expect(element.data?.[0].y).toEqual([1, 0, 1]);
    fixture.destroy();
  });

  it('updates the same chart when its data changes', async () => {
    const { fixture, element, chart } = create([1]);
    await chart.rendered;
    const svg = element.querySelector('svg.main-svg');
    const react = spyOn(Plotly, 'react').and.callThrough();

    fixture.componentRef.setInput('data', [{ type: 'bar', y: [0, 1] }]);
    fixture.detectChanges();
    await chart.rendered;

    expect(react).toHaveBeenCalledTimes(1);
    expect(element.data?.[0].y).toEqual([0, 1]);
    expect(element.querySelector('svg.main-svg')).withContext('not drawn anew').toBe(svg);
    fixture.destroy();
  });

  it('removes the chart with the component', async () => {
    const { fixture, element, chart } = create([1]);
    await chart.rendered;
    const purge = spyOn(Plotly, 'purge').and.callThrough();

    fixture.destroy();
    await chart.rendered;

    expect(purge).toHaveBeenCalledWith(element);
    expect(element.querySelector('svg')).toBeNull();
  });

  it('keeps the height of every chart through window resizes and new data, sharing one layout', async () => {
    const layout = { height: 72, margin: { l: 18, r: 16, t: 4, b: 18 } };
    const given = JSON.stringify(layout);
    const charts = [1, 2].map(() => {
      const fixture = TestBed.createComponent(PlotlyChartComponent);
      fixture.componentRef.setInput('data', [{ type: 'bar', y: [1, 0] }]);
      fixture.componentRef.setInput('layout', layout);
      fixture.componentRef.setInput('config', { staticPlot: true, responsive: true });
      const host: HTMLElement = fixture.nativeElement;
      host.style.width = '300px';
      return { fixture, host };
    });
    // Attached only now: creating a component removes the earlier ones from the page.
    for (const { fixture, host } of charts) {
      document.body.appendChild(host);
      fixture.detectChanges();
    }
    const heights: string[] = [];
    const look = async (when: string) => {
      await Promise.all(charts.map((c) => c.fixture.componentInstance.rendered));
      for (const { host } of charts) {
        heights.push(`${when}: ${host.getBoundingClientRect().height}`);
      }
    };
    // Plotly redraws a little after the event.
    const resize = async (width: number) => {
      charts.forEach((c) => (c.host.style.width = `${width}px`));
      window.dispatchEvent(new Event('resize'));
      await new Promise((done) => setTimeout(done, 400));
    };
    await look('drawn');

    for (const [round, width] of [250, 320, 280].entries()) {
      await resize(width);
      await look(`resize ${round}`);
      // As a card does: new samples for one chart, none for the other.
      charts[0].fixture.componentRef.setInput('data', [{ type: 'bar', y: [round, 1, 0] }]);
      charts[0].fixture.detectChanges();
      await look(`new data ${round}`);
    }

    expect(heights.filter((h) => !h.endsWith(': 72'))).toEqual([]);
    expect(JSON.stringify(layout)).withContext('the layout given is not changed').toBe(given);
    for (const { fixture, host } of charts) {
      expect(host.querySelector('.main-svg')!.getBoundingClientRect().width).withContext('resized').toBe(280);
      fixture.destroy();
      host.remove();
    }
  });
});
