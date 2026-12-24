import { TestBed } from '@angular/core/testing';

import { MACHINES } from '../live/live.model';
import { runCharts } from './run-charts';
import { RunResultsComponent } from './run-results.component';
import { fakePlotly } from './run-views.testing';
import { RunResults } from './runs.model';
import { machineAnalyses, runResults } from './runs.testing';

describe('RunResultsComponent', () => {
  let plotly: ReturnType<typeof fakePlotly>;

  beforeEach(() => {
    plotly = fakePlotly();
    TestBed.configureTestingModule({ providers: [plotly.provider] });
  });

  function view(results: RunResults = runResults(), durationMinutes = 60) {
    const fixture = TestBed.createComponent(RunResultsComponent);
    fixture.componentRef.setInput('results', results);
    fixture.componentRef.setInput('durationMinutes', durationMinutes);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const clean = (node: Element | null) => node?.textContent?.replace(/\s+/g, ' ').trim();
    const text = (selector: string) => clean(element.querySelector(selector));
    const texts = (selector: string) => Array.from(element.querySelectorAll(selector)).map(clean);
    return { fixture, element, text, texts };
  }

  // ---- Every result as text -----------------------------------------------------

  it('shows every figure, with two decimals for energies, throughput and times', () => {
    const { text, texts } = view();

    expect(texts('.figures dt')).toEqual(['Expected packages', 'Generated packages', 'Completed packages',
      'Packages per colour', 'Estimated throughput', 'Real throughput', 'Estimated time per package',
      'Real time per package', 'Average lead time (simulated)', 'Total energy', 'Energy per generated package']);
    expect([text('.expected'), text('.generated'), text('.completed')]).toEqual(['40', '36', '33']);
    expect(texts('.colour-count')).toEqual(['RED 11', 'BLUE 12', 'WHITE 13']);
    expect(text('.estimated-throughput')).toBe('40.00 packages/h');
    expect(text('.real-throughput')).toBe('36.00 packages/h');
    expect(text('.estimated-time')).toBe('1.00 min');
    expect(text('.real-time')).toBe('1.67 min');
    expect(text('.lead-time')).toBe('205.26 s');
    expect(text('.total-energy')).toBe('293.40 Wh');
    expect(text('.energy-per-package')).toBe('8.15 Wh');
  });

  it('shows "—" for the lead time without a completed package, and a lead time of 0 as a number', () => {
    expect(view(runResults({ averageLeadTimeSeconds: null })).text('.lead-time')).toBe('—');
    expect(view(runResults({ averageLeadTimeSeconds: 0 })).text('.lead-time')).toBe('0.00 s');
  });

  it('lists the packages of every hour, counted from hour 0', () => {
    const { texts, element } = view(runResults({ packagesPerHour: [36, 34, 0, 16] }), 600);

    expect(texts('.hours li')).toEqual(['Hour 0: 36', 'Hour 1: 34', 'Hour 2: 0', 'Hour 3: 16']);
    expect(element.querySelector('.hours')!.getAttribute('tabindex')).toBe('0');
  });

  // ---- Per machine ------------------------------------------------------------

  it('lists per machine in process order energy, share, energy per package, overheatings and packages', () => {
    const { texts, element } = view();

    expect(texts('.machines thead th')).toEqual(['Machine', 'Energy (Wh)', 'Share of total (%)',
      'Per generated package (Wh)', 'Overheating events', 'Processed packages']);
    expect(texts('.machines tbody th')).toEqual([...MACHINES]);
    expect(Array.from(element.querySelectorAll('.machines tbody tr')).map((row) =>
      Array.from(row.querySelectorAll('td')).map((cell) => cell.textContent!.trim()))[3])
      .toEqual(['40.00', '19.05', '1.33', '2', '33']);
  });

  const cases: [string, number[], RunResults['mostOverheated'], string][] = [
    ['one machine', [0, 0, 0, 2, 0, 0], ['VacuumGripper01'],
      'Most overheating events: VacuumGripper01, with 2 overheating events.'],
    ['one event', [0, 0, 1, 0, 0, 0], ['ConveyorBelt01'],
      'Most overheating events: ConveyorBelt01, with 1 overheating event.'],
    ['a tie', [1, 4, 0, 0, 4, 4], ['VacuumGripper02', 'MultiProcessing01', 'HighBay01'],
      'Most overheating events: VacuumGripper02, MultiProcessing01, HighBay01, tied with 4 overheating events each.'],
    ['no overheating', [0, 0, 0, 0, 0, 0], [], 'No machine overheated.']
  ];

  for (const [what, overheatings, mostOverheated, sentence] of cases) {
    it(`names who overheated most: ${what}`, () => {
      const { text } = view(runResults({ machines: machineAnalyses(overheatings), mostOverheated }));

      expect(text('.most-overheated')).toBe(sentence);
    });
  }

  // ---- Charts -------------------------------------------------------------------

  const chart = (key: string, results = runResults(), durationMinutes = 60) =>
    runCharts(results, durationMinutes).find((candidate) => candidate.key === key)!;
  const xy = (key: string, results = runResults(), durationMinutes = 60) => {
    const trace = chart(key, results, durationMinutes).data[0];
    return [trace['x'], trace['y'], trace['type']];
  };
  const axes = (key: string, results = runResults(), durationMinutes = 60) => {
    const layout = chart(key, results, durationMinutes).layout as Record<string, { title: { text: string } }>;
    return [layout['xaxis'].title.text, layout['yaxis'].title.text];
  };

  it('draws six charts, each headed and named, and hands each its data', async () => {
    const { texts, element } = view();
    await new Promise((resolve) => setTimeout(resolve));

    const titles = ['Overheating events per machine', 'Packages per simulated hour',
      'Estimated against real throughput', 'Estimated against real time per package',
      'Total energy in each simulated minute', 'Energy per machine'];
    expect(texts('.charts figcaption')).toEqual(titles);
    expect(Array.from(element.querySelectorAll('app-plotly-chart')).map((each) => each.getAttribute('aria-label')))
      .toEqual(titles);
    expect(plotly.drawn).toHaveBeenCalledTimes(6);
    expect(plotly.drawn.calls.allArgs().map((args) => args[1][0].y.length)).toEqual([6, 1, 2, 2, 3, 6]);
  });

  it('charts the overheatings and the energy of each machine in process order', () => {
    expect(xy('overheating')).toEqual([[...MACHINES], [0, 0, 0, 2, 0, 0], 'bar']);
    expect(xy('energy-machines')).toEqual([[...MACHINES], [10, 20, 30, 40, 50, 60], 'bar']);
    expect(axes('overheating')[1]).toBe('Events');
    expect(axes('energy-machines')[1]).toBe('Wh');
  });

  it('charts the packages of each hour, and estimated against real throughput and time per package', () => {
    expect(xy('per-hour', runResults({ packagesPerHour: [36, 34, 16] }))).toEqual([[0, 1, 2], [36, 34, 16], 'bar']);
    expect(xy('throughput')).toEqual([['Estimated', 'Real'], [40, 36], 'bar']);
    expect(xy('time')).toEqual([['Estimated', 'Real'], [1, 1.6666666666666667], 'bar']);
    expect(axes('throughput')[1]).toBe('Packages/h');
    expect(axes('time')[1]).toBe('min');
  });

  const series = runResults({ minuteEnergy: [2.4, 3.6, 4.8], hourlyEnergy: [100, 7] });

  it('charts the energy of each minute when T is 300 min, and says so', () => {
    expect(xy('energy-series', series, 300)).toEqual([[0, 1, 2], [2.4, 3.6, 4.8], 'bar']);
    expect(chart('energy-series', series, 300).title).toBe('Total energy in each simulated minute');
    expect(axes('energy-series', series, 300)).toEqual(['Simulated minute', 'Wh']);
  });

  it('charts the energy of each hour when T is 301 min, and says so', () => {
    expect(xy('energy-series', series, 301)).toEqual([[0, 1], [100, 7], 'bar']);
    expect(chart('energy-series', series, 301).title).toBe('Total energy in each simulated hour');
    expect(axes('energy-series', series, 301)).toEqual(['Simulated hour', 'Wh']);
  });

  it('decides by the configured T also for a run that was stopped early, whose values are not summed up', () => {
    // T = 600 min, stopped after 90.5 min: two hours, the second partial and smaller, although 91 minutes exist.
    const stopped = runResults({ hourlyEnergy: [300, 150], minuteEnergy: Array.from({ length: 91 }, () => 5) });

    expect(xy('energy-series', stopped, 600)).toEqual([[0, 1], [300, 150], 'bar']);
  });

  const dtick = (key: string, axis: 'xaxis' | 'yaxis', results: RunResults, durationMinutes = 60) =>
    (chart(key, results, durationMinutes).layout as Record<string, { dtick?: number }>)[axis].dtick;

  it('steps by whole numbers where there are so few that the library would divide them', () => {
    const none = runResults({ machines: machineAnalyses([0, 0, 0, 0, 0, 0]), packagesPerHour: [1], hourlyEnergy: [9] });
    expect(dtick('overheating', 'yaxis', none)).toBe(1);
    expect(dtick('per-hour', 'yaxis', none)).toBe(1);
    expect(dtick('per-hour', 'xaxis', none)).toBe(1);
    expect(dtick('energy-series', 'xaxis', none, 600)).toBe(1);
    const ten = runResults({ machines: machineAnalyses([0, 5, 0, 0, 0, 0]),
      minuteEnergy: Array.from({ length: 10 }, () => 5) });
    expect(dtick('overheating', 'yaxis', ten)).toBe(1);
    expect(dtick('energy-series', 'xaxis', ten)).toBe(1);
  });

  it('leaves the steps of longer series and higher counts to the library', () => {
    const many = runResults({ machines: machineAnalyses([0, 6, 0, 900, 0, 0]),
      packagesPerHour: Array.from({ length: 11 }, () => 40), minuteEnergy: Array.from({ length: 8760 }, () => 5) });
    expect(dtick('overheating', 'yaxis', many)).toBeUndefined();
    expect(dtick('per-hour', 'yaxis', many)).toBeUndefined();
    expect(dtick('per-hour', 'xaxis', many)).toBeUndefined();
    expect(dtick('energy-series', 'xaxis', many)).toBeUndefined();
    // Energy, throughput and time are no counts.
    expect(dtick('throughput', 'yaxis', runResults({ estimatedThroughput: 1, realThroughput: 1 }))).toBeUndefined();
  });

  it('makes room for the labels of every axis, so that none is cut off', () => {
    for (const each of runCharts(runResults(), 60)) {
      const layout = each.layout as Record<string, { automargin?: boolean }>;
      expect([layout['xaxis'].automargin, layout['yaxis'].automargin]).withContext(each.key).toEqual([true, true]);
    }
  });

  it('gives each chart a layout of its own, which the chart library may write into', () => {
    const layouts = runCharts(runResults(), 60).map((each) => each.layout);

    expect(new Set(layouts).size).toBe(6);
    expect(runCharts(runResults(), 60)[0].layout).not.toBe(layouts[0]);
  });

  it('builds its charts once for the results it is given, not at every check', async () => {
    const { fixture } = view();
    await new Promise((resolve) => setTimeout(resolve));
    const charts = fixture.componentInstance.charts;
    plotly.drawn.calls.reset();

    fixture.detectChanges();
    fixture.detectChanges();

    expect(fixture.componentInstance.charts).toBe(charts);
    expect(plotly.drawn).not.toHaveBeenCalled();
  });
});
