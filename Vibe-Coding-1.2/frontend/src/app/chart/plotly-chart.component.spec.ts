import { TestBed } from '@angular/core/testing';
import type { Plotly } from 'plotly.js-dist-min';

import { PLOTLY_LOADER, PlotlyChartComponent } from './plotly-chart.component';

function fakePlotly() {
  return {
    react: jasmine.createSpy('react').and.resolveTo(undefined),
    purge: jasmine.createSpy('purge')
  };
}

describe('PlotlyChartComponent', () => {
  let plotly: ReturnType<typeof fakePlotly>;
  let arrive: () => void;

  beforeEach(() => {
    plotly = fakePlotly();
    const loading = new Promise<Plotly>((resolve) => {
      arrive = () => resolve(plotly);
    });
    TestBed.configureTestingModule({ providers: [{ provide: PLOTLY_LOADER, useValue: () => loading }] });
  });

  async function loaded(): Promise<void> {
    arrive();
    await Promise.resolve();
    await Promise.resolve();
  }

  function create(y: number[]) {
    const fixture = TestBed.createComponent(PlotlyChartComponent);
    fixture.componentRef.setInput('data', [{ y }]);
    fixture.componentRef.setInput('layout', { height: 60 });
    fixture.detectChanges();
    const element = (fixture.nativeElement as HTMLElement).querySelector('.plot') as HTMLElement;
    return { fixture, element };
  }

  it('draws with the latest data once the library has loaded', async () => {
    const { fixture, element } = create([1]);
    fixture.componentRef.setInput('data', [{ y: [2] }]);
    fixture.detectChanges();
    expect(plotly.react).not.toHaveBeenCalled();

    await loaded();

    expect(plotly.react).toHaveBeenCalledOnceWith(element, [{ y: [2] }], { height: 60 }, {});
  });

  it('redraws the same element when the data changes', async () => {
    const { fixture, element } = create([1]);
    await loaded();

    fixture.componentRef.setInput('data', [{ y: [3] }]);
    fixture.detectChanges();

    expect(plotly.react).toHaveBeenCalledTimes(2);
    expect(plotly.react.calls.mostRecent().args[0]).toBe(element);
    expect(plotly.react.calls.mostRecent().args[1]).toEqual([{ y: [3] }]);
  });

  it('frees the chart when destroyed', async () => {
    const { fixture, element } = create([1]);
    await loaded();

    fixture.destroy();

    expect(plotly.purge).toHaveBeenCalledOnceWith(element);
  });

  it('draws nothing when destroyed before the library has loaded', async () => {
    const { fixture } = create([1]);

    fixture.destroy();
    await loaded();

    expect(plotly.react).not.toHaveBeenCalled();
    expect(plotly.purge).not.toHaveBeenCalled();
  });
});
