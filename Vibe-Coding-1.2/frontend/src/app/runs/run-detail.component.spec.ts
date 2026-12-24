import { TestBed } from '@angular/core/testing';

import { PLOTLY_LOADER } from '../chart/plotly-chart.component';
import { FakeSockets } from '../live/fake-socket.testing';
import { MACHINES } from '../live/live.model';
import { activeRun, idleRun } from '../simulation/run.testing';
import { configureRunViews, fakePlotly, openView } from './run-views.testing';
import { runDetails, runResults, suggestions } from './runs.testing';

describe('RunDetailComponent', () => {
  let sockets: FakeSockets;
  let plotly: ReturnType<typeof fakePlotly>;

  beforeEach(() => {
    plotly = fakePlotly();
    sockets = configureRunViews(plotly);
  });

  /** Lets the fake chart library arrive. */
  const charted = () => new Promise((resolve) => setTimeout(resolve));

  /** A run with a distinct value for every parameter. */
  function distinct(id: number) {
    const run = runDetails(id);
    return {
      ...run,
      parameters: {
        simulationDays: 1, simulationHours: 2, simulationMinutes: 3, speedMultiplier: 37,
        packageGenerationInterval: 2,
        machinePowerMultipliers: {
          SortingLine01: 0.5, VacuumGripper02: 0.6, ConveyorBelt01: 0.7, VacuumGripper01: 0.8,
          MultiProcessing01: 1, HighBay01: 2
        }
      }
    };
  }

  it('shows the run with its name and parameters, the machines in process order', async () => {
    const { element, answer, text, texts } = await openView('/runs/5');
    expect(text('h1')).toBe('Run');
    expect(text('.loading')).toBe('Loading…');

    answer('/api/runs/5', distinct(5));

    expect(text('h1')).toBe('Run 5');
    expect(text('.simulated-duration')).toBe('1 d 2 h 3 min (1563 min)');
    expect(text('.speed')).toBe('37');
    expect(text('.interval')).toBe('2.0 min');
    expect(texts('.multipliers dt')).toEqual([...MACHINES]);
    expect(texts('.multipliers dd')).toEqual(['0.5', '0.6', '0.7', '0.8', '1.0', '2.0']);
    expect(text('.duration')).toBe('1:15:00');
    expect(element().querySelector('.state, .loading')).toBeNull();
    expect(element().querySelector('a[href="/runs"]')).not.toBeNull();
  });

  for (const [state, mark, sentence] of [
    ['ACTIVE', 'Active', 'This run is going on. Its results appear here when it ends.'],
    ['INTERRUPTED', 'Interrupted', 'This run was interrupted and has no results.']
  ] as const) {
    it(`marks a run that is ${state.toLowerCase()}, shows its parameters and no results`, async () => {
      const { element, answer, text } = await openView('/runs/5');

      answer('/api/runs/5', runDetails(5, { state, durationMillis: null, timeEnded: null }));

      expect(text('.state')).toBe(`${mark} ${sentence}`);
      expect(text('.duration')).toBe('—');
      expect(text('.speed')).toBe('2');
      expect(element().querySelector('app-run-results, .figures, .charts, table')).toBeNull();
      // Any stored run can be the basis of suggestions.
      expect(element().querySelector('app-optimization-panel button.suggest')).not.toBeNull();
      await charted();
      expect(plotly.drawn).not.toHaveBeenCalled();
    });
  }

  it('fetches the chart library while the run is loading, so that the charts need not wait for it', async () => {
    const load = jasmine.createSpy('load').and.resolveTo({ react: plotly.drawn, purge: () => {} });
    TestBed.overrideProvider(PLOTLY_LOADER, { useValue: load });

    const { backend } = await openView('/runs/5');

    // The run itself has not been answered yet.
    expect(backend.match('/api/runs/5').length).toBe(1);
    expect(load).toHaveBeenCalled();
    expect(plotly.drawn).not.toHaveBeenCalled();
  });

  it('shows the run also when the chart library cannot be fetched', async () => {
    TestBed.overrideProvider(PLOTLY_LOADER, { useValue: () => Promise.reject(new Error('offline')) });
    const logged = spyOn(console, 'error');
    const { answer, text } = await openView('/runs/5');

    answer('/api/runs/5', runDetails(5));
    await charted();

    expect(text('h1')).toBe('Run 5');
    expect(text('.real-throughput')).toBe('36.00 packages/h');
    // The charts themselves say that they cannot be drawn.
    expect(logged).toHaveBeenCalled();
  });

  it('shows the results of an ended run, charted by its own duration', async () => {
    const { element, answer, text } = await openView('/runs/5');

    // The default T is 150 min: the energy is charted per minute.
    answer('/api/runs/5', runDetails(5));
    await charted();

    expect(text('.real-throughput')).toBe('36.00 packages/h');
    expect(element().querySelectorAll('.charts figure').length).toBe(6);
    expect(plotly.drawn).toHaveBeenCalledTimes(6);
    expect(text('[data-chart="energy-series"] figcaption')).toBe('Total energy in each simulated minute');
  });

  // T is stored as days, hours and minutes: each of them counts towards the 300 minutes.
  for (const [days, hours, minutes, interval] of [
    [0, 5, 0, 'minute'], [0, 5, 1, 'hour'], [1, 0, 0, 'hour']
  ] as const) {
    it(`charts the energy per ${interval} for T = ${days} d ${hours} h ${minutes} min`, async () => {
      const { answer, text } = await openView('/runs/5');
      const run = runDetails(5);

      answer('/api/runs/5', { ...run, parameters: { ...run.parameters, simulationDays: days,
        simulationHours: hours, simulationMinutes: minutes } });

      expect(text('[data-chart="energy-series"] figcaption')).toBe(`Total energy in each simulated ${interval}`);
    });
  }

  it('shows the results by itself once the active run has ended', async () => {
    const { element, answer, render, text } = await openView('/runs/5');
    sockets.latest.send('run', activeRun({ runId: 5 }));
    render();
    answer('/api/runs/5', runDetails(5, { state: 'ACTIVE', durationMillis: null, timeEnded: null }));
    const page = element();

    sockets.latest.send('run', idleRun());
    render();
    answer('/api/runs/5', runDetails(5));

    expect(element()).toBe(page);
    expect(text('.completed')).toBe('33');
    expect(element().querySelector('.state')).toBeNull();
    expect(element().querySelectorAll('app-plotly-chart').length).toBe(6);
  });

  it('does not draw the charts again when the results are loaded again unchanged', async () => {
    const { element, answer, render, text } = await openView('/runs/5');
    answer('/api/runs/5', runDetails(5));
    await charted();
    const charts = Array.from(element().querySelectorAll('app-plotly-chart'));
    plotly.drawn.calls.reset();

    // Another run ends somewhere.
    sockets.latest.send('run', idleRun());
    render();
    answer('/api/runs/5', runDetails(5));
    await charted();

    expect(plotly.drawn).not.toHaveBeenCalled();
    Array.from(element().querySelectorAll('app-plotly-chart'))
      .forEach((chart, index) => expect(chart).toBe(charts[index]));

    // And changed results are drawn.
    sockets.latest.send('run', idleRun());
    render();
    answer('/api/runs/5', runDetails(5, { results: runResults({ completedPackages: 34 }) }));
    await charted();
    expect(text('.completed')).toBe('34');
    expect(plotly.drawn).toHaveBeenCalledTimes(6);
  });

  // ---- Parameter suggestions ----------------------------------------------------

  /** Ticks g and asks for suggestions in the panel of the run that is shown. */
  async function suggestKeepingG(view: Awaited<ReturnType<typeof openView>>, id: number) {
    const click = (selector: string) => {
      view.element().querySelector<HTMLElement>(selector)!.click();
      view.render();
    };
    click('[data-keep="g"] input');
    click('button.suggest');
    view.answer(`/api/runs/${id}/optimize`, suggestions(id));
  }

  const ticked = (element: Element) =>
    Array.from(element.querySelectorAll<HTMLInputElement>('.keep input')).filter((box) => box.checked).length;

  it('offers suggestions after the parameters and before the results, asking for none by itself', async () => {
    const { element, answer, backend } = await openView('/runs/5');

    answer('/api/runs/5', runDetails(5));

    const sections = Array.from(element().querySelectorAll('.multipliers, app-optimization-panel, app-run-results'));
    expect(sections.map((section) => section.tagName)).toEqual(['DL', 'APP-OPTIMIZATION-PANEL', 'APP-RUN-RESULTS']);
    backend.expectNone('/api/runs/5/optimize');
  });

  it('keeps the ticks and suggestions when the run is loaded again, also as it ends', async () => {
    const view = await openView('/runs/5');
    const { element, answer, render, backend } = view;
    sockets.latest.send('run', activeRun({ runId: 5 }));
    render();
    answer('/api/runs/5', runDetails(5, { state: 'ACTIVE', durationMillis: null, timeEnded: null }));
    await suggestKeepingG(view, 5);
    const panel = element().querySelector('app-optimization-panel')!;

    sockets.latest.send('run', idleRun());
    render();
    answer('/api/runs/5', runDetails(5));

    expect(element().querySelector('app-run-results')).not.toBeNull();
    expect(element().querySelector('app-optimization-panel')).toBe(panel);
    expect(ticked(panel)).toBe(1);
    expect(panel.querySelector('.suggested-values')).not.toBeNull();
    backend.expectNone('/api/runs/5/optimize');
  });

  it('keeps the suggestions when loading the run again fails', async () => {
    const view = await openView('/runs/5');
    view.answer('/api/runs/5', runDetails(5));
    await suggestKeepingG(view, 5);

    sockets.latest.send('run', idleRun());
    view.render();
    view.answer('/api/runs/5', { message: 'The runs could not be read.' }, 500);

    expect(view.element().querySelector('.suggested-values')).not.toBeNull();
  });

  it('starts anew for another run, with nothing of the one before', async () => {
    const view = await openView('/runs/5');
    view.answer('/api/runs/5', runDetails(5));
    await suggestKeepingG(view, 5);

    await view.harness.navigateByUrl('/runs/6');
    view.render();
    expect(view.element().querySelector('app-optimization-panel')).toBeNull();
    view.answer('/api/runs/6', runDetails(6));

    const panel = view.element().querySelector('app-optimization-panel')!;
    expect(ticked(panel)).toBe(0);
    expect(panel.querySelector('.suggested-values, .goals')).toBeNull();
  });

  it('opens the filled form when a suggestion is used, and starts nothing', async () => {
    const view = await openView('/runs/5');
    view.answer('/api/runs/5', runDetails(5));
    await suggestKeepingG(view, 5);

    view.element().querySelector<HTMLElement>('button.use')!.click();
    await view.harness.fixture.whenStable();
    view.render();

    expect(view.router.url).toBe('/simulation');
    expect((view.element().querySelector('[formcontrolname="packageGenerationInterval"]') as HTMLInputElement).value)
      .toBe('1.1');
    const highBay = Array.from(view.element().querySelectorAll('mat-form-field'))
      .find((field) => field.querySelector('mat-label')!.textContent!.trim() === 'HighBay01')!;
    expect(highBay.querySelector('input')!.value).toBe('1.7');
    expect(view.element().querySelector<HTMLButtonElement>('button.start')!.disabled).toBeFalse();
    view.backend.expectNone('/api/simulation/start');
  });

  for (const id of ['999999', 'abc']) {
    it(`says "Run not found" at /runs/${id}`, async () => {
      const { element, answer, text } = await openView(`/runs/${id}`);

      answer(`/api/runs/${id}`, { message: 'Run not found' }, 404);

      expect(text('h1')).toBe('Run not found');
      expect(element().querySelector('.failure, .loading, .parameters, app-optimization-panel')).toBeNull();
      expect(element().querySelector('a[href="/runs"]')).not.toBeNull();
    });
  }

  it('says why it could not load, which is not the same as not found', async () => {
    const { answer, text } = await openView('/runs/5');

    answer('/api/runs/5', { message: 'The runs could not be read.' }, 500);

    expect(text('h1')).toBe('Run');
    expect(text('.failure')).toContain('The runs could not be read.');
  });

  it('shows nothing of one run while another is loading', async () => {
    const { element, answer, text, harness, render } = await openView('/runs/5');
    answer('/api/runs/5', runDetails(5));

    await harness.navigateByUrl('/runs/6');
    render();

    expect(text('h1')).toBe('Run');
    expect(element().querySelector('.parameters')).toBeNull();
    answer('/api/runs/6', runDetails(6));
    expect(text('h1')).toBe('Run 6');
  });

});
