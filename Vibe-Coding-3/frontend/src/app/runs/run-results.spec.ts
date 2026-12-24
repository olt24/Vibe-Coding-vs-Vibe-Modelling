import { ComponentFixture, TestBed } from '@angular/core/testing';
import type { PlotlyStatic } from 'plotly.js-dist-min';

import { PLOTLY_LOADER } from '../charts/plotly-loader';
import { MACHINES } from '../live/live.model';
import { ResultChart, overheatingSentence, resultCharts } from './result-charts';
import { RunResultsComponent } from './run-results.component';
import { machineFigures, results } from './runs-fixtures.spec';
import { RunResults } from './runs.model';

const minutes = (count: number) => Array.from({ length: count }, (_, i) => i + 1);

describe('the charts of a run', () => {
  const chart = (id: string, values: Partial<RunResults> = {}, duration = 60): ResultChart =>
    resultCharts(results(values), duration).find((one) => one.id === id)!;
  const trace = (one: ResultChart) => one.data[0] as { type: string; mode?: string; x: unknown[]; y: number[] };
  const axis = (one: ResultChart, name: 'xaxis' | 'yaxis') => (one.layout as any)[name];

  it('are the six of SRS ANA-4, each described in words', () => {
    const charts = resultCharts(results(), 60);

    expect(charts.map((one) => one.id)).toEqual([
      'overheating', 'packages-per-hour', 'throughput', 'time-per-package', 'energy-over-time', 'energy-per-machine',
    ]);
    expect(charts.every((one) => one.title !== '' && one.description !== '')).toBeTrue();
  });

  it('chart the overheating events and the energy of each machine in process order', () => {
    expect(trace(chart('overheating')).x).toEqual([...MACHINES]);
    expect(trace(chart('overheating')).y).toEqual([0, 0, 0, 2, 0, 0]);
    expect(chart('overheating').description).toContain('VacuumGripper01 2, MultiProcessing01 0');
    expect(trace(chart('energy-per-machine')).x).toEqual([...MACHINES]);
    expect(trace(chart('energy-per-machine')).y).toEqual(machineFigures().map((machine) => machine.energyWh));
    expect(chart('energy-per-machine').description).toContain('SortingLine01 30.00 Wh, VacuumGripper02 38.46 Wh');
  });

  it('keep the axis of the events up to one when nothing overheated', () => {
    expect(axis(chart('overheating', { machines: machineFigures(Array(6).fill(0)) }), 'yaxis').range).toEqual([0, 1]);
    expect(axis(chart('overheating'), 'yaxis').range).toBeUndefined();
  });

  it('give axes of few events, packages and hours a tick at every whole number only', () => {
    const step = (one: ResultChart, name: 'xaxis' | 'yaxis') => axis(one, name).dtick;

    expect(step(chart('overheating'), 'yaxis')).toBe(1);
    expect(step(chart('overheating', { machines: machineFigures([0, 0, 0, 32, 0, 0]) }), 'yaxis')).toBeUndefined();
    expect(step(chart('packages-per-hour'), 'xaxis')).toBe(1);
    expect(step(chart('packages-per-hour'), 'yaxis')).withContext('36 packages').toBeUndefined();
    expect(step(chart('packages-per-hour', { packagesPerHour: [3, 2] }), 'yaxis')).toBe(1);
    expect(step(chart('packages-per-hour', { packagesPerHour: minutes(11) }), 'xaxis')).toBe(1);
    expect(step(chart('packages-per-hour', { packagesPerHour: minutes(12) }), 'xaxis')).toBeUndefined();
    expect(step(chart('energy-over-time', { energyPerMinuteWh: [5] }), 'xaxis')).toBe(1);
    expect(step(chart('energy-over-time', { energyPerMinuteWh: minutes(60) }), 'xaxis')).toBeUndefined();
    // Energy is no count.
    expect(step(chart('energy-over-time'), 'yaxis')).toBeUndefined();
  });

  it('put the estimate beside the real value for throughput and time per package', () => {
    expect(trace(chart('throughput')).x).toEqual(['Estimated', 'Real']);
    expect(trace(chart('throughput')).y).toEqual([40, 36]);
    expect(chart('throughput').description).toBe('Estimated 40.00 packages/h, real 36.00 packages/h.');
    expect(trace(chart('time-per-package')).y).toEqual([1, 60 / 36]);
    expect(chart('time-per-package').description).toBe('Estimated 1.00 min, real 1.67 min.');
  });

  it('chart the packages of each hour from hour 0', () => {
    expect(trace(chart('packages-per-hour')).x).toEqual([0]);
    expect(trace(chart('packages-per-hour')).y).toEqual([36]);
    expect(chart('packages-per-hour').description).toBe('hour 0: 36.');
    expect(chart('packages-per-hour', { packagesPerHour: [36, 34, 16] }).description)
      .toBe('hour 0: 36, hour 1: 34, hour 2: 16.');
  });

  it('chart the energy per minute up to T = 300 minutes', () => {
    const one = chart('energy-over-time', { energyPerMinuteWh: minutes(300), energyPerHourWh: minutes(5) }, 300);

    expect(one.title).toBe('Total energy per simulated minute');
    expect(trace(one).y).toEqual(minutes(300));
    expect(axis(one, 'xaxis').title.text).toBe('Simulated minute (0 is the first)');
    expect(one.description).toContain('300 minutes, each from 1.00 Wh to 300.00 Wh.');
  });

  it('chart the energy per hour from T = 301 minutes on', () => {
    const one = chart('energy-over-time', { energyPerMinuteWh: minutes(300), energyPerHourWh: minutes(6) }, 301);

    expect(one.title).toBe('Total energy per simulated hour');
    expect(trace(one).y).toEqual(minutes(6));
    expect(axis(one, 'xaxis').title.text).toBe('Simulated hour (0 is the first)');
    expect(one.description).toContain('hour 5: 6.00 Wh.');
  });

  it('end the series of a run ended early where it was ended, and does not add it up', () => {
    // T = 60, ended after two and a half minutes: three entries, the last for half a minute.
    const one = chart('energy-over-time', { energyPerMinuteWh: [5, 5, 2.5] }, 60);

    expect(trace(one).x).toEqual([0, 1, 2]);
    expect(trace(one).y).toEqual([5, 5, 2.5]);
  });

  it('draw up to 100 values as bars and more as a line', () => {
    expect(trace(chart('energy-over-time', { energyPerMinuteWh: minutes(100) })).type).toBe('bar');
    const long = trace(chart('energy-over-time', { energyPerHourWh: minutes(8760) }, 525_600));
    expect([long.type, long.mode, long.y.length]).toEqual(['scatter', 'lines', 8760]);
    expect(trace(chart('packages-per-hour', { packagesPerHour: minutes(101) })).type).toBe('scatter');
  });

  it('name the machine that overheated most, all that tie, or say that none did', () => {
    expect(overheatingSentence(results())).toBe('VacuumGripper01 overheated most often: 2 events.');
    expect(overheatingSentence(results({
      machines: machineFigures([0, 4, 0, 4, 0, 4]),
      mostOverheated: ['VacuumGripper02', 'VacuumGripper01', 'HighBay01'],
    }))).toBe('VacuumGripper02, VacuumGripper01 and HighBay01 overheated most often: 4 events each.');
    expect(overheatingSentence(results({
      machines: machineFigures([1, 1, 0, 0, 0, 0]),
      mostOverheated: ['SortingLine01', 'VacuumGripper02'],
    }))).toBe('SortingLine01 and VacuumGripper02 overheated most often: 1 event each.');
    expect(overheatingSentence(results({ machines: machineFigures(Array(6).fill(0)), mostOverheated: [] })))
      .toBe('No machine overheated.');
  });
});

describe('RunResultsComponent', () => {
  let plotly: jasmine.SpyObj<PlotlyStatic>;
  let fixture: ComponentFixture<RunResultsComponent>;
  let element: HTMLElement;

  beforeEach(() => {
    plotly = jasmine.createSpyObj<PlotlyStatic>('plotly', ['react', 'purge']);
    plotly.react.and.resolveTo(undefined);
    TestBed.configureTestingModule({ providers: [{ provide: PLOTLY_LOADER, useValue: () => Promise.resolve(plotly) }] });
  });

  async function show(values: Partial<RunResults> = {}, duration = 60): Promise<void> {
    fixture = TestBed.createComponent(RunResultsComponent);
    element = fixture.nativeElement;
    fixture.componentRef.setInput('results', results(values));
    fixture.componentRef.setInput('durationMinutes', duration);
    fixture.detectChanges();
    await fixture.whenStable();
  }

  const clean = (node: Element | null) => node?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  const figure = (field: string) => clean(element.querySelector(`dd[data-field="${field}"]`));

  it('shows every figure, with two decimals for energies, throughputs and times', async () => {
    await show();

    const shown = Array.from(element.querySelectorAll('.figures dl div')).map(
      (one) => `${clean(one.querySelector('dt'))}: ${clean(one.querySelector('dd'))}`,
    );
    expect(shown).toEqual([
      'Expected packages: 40',
      'Generated packages: 36',
      'Completed packages: 33',
      'RED packages: 11',
      'BLUE packages: 12',
      'WHITE packages: 13',
      'Estimated throughput: 40.00 packages/h',
      'Real throughput: 36.00 packages/h',
      'Estimated time per package: 1.00 min',
      'Real time per package: 1.67 min',
      'Average lead time (simulated): 245.68 s',
      'Total energy: 293.40 Wh',
      'Energy per generated package: 8.15 Wh',
    ]);
  });

  it('shows a dash as lead time with nothing completed', async () => {
    await show({ completedPackages: 0, averageLeadTimeSeconds: null });

    expect(figure('lead-time')).toBe('—');
  });

  it('draws the six charts, each described under it and to screen readers', async () => {
    await show();

    expect(element.querySelectorAll('[data-chart] app-plotly-chart').length).toBe(6);
    expect(plotly.react).toHaveBeenCalledTimes(6);
    for (const card of Array.from(element.querySelectorAll('[data-chart]'))) {
      const label = card.querySelector('[role="img"]')!.getAttribute('aria-label')!;
      expect(label).toContain(clean(card.querySelector('h3')));
      expect(label).toContain(clean(card.querySelector('figcaption')));
    }
  });

  it('lists the machines in process order and names the one that overheated most', async () => {
    await show();

    const rows = Array.from(element.querySelectorAll('.machines tbody tr')).map((row) =>
      Array.from(row.children).map(clean));
    expect(rows.map((row) => row[0])).toEqual([...MACHINES]);
    expect(rows[3]).toEqual(['VacuumGripper01', '55.37', '18.90', '1.50', '2', '69']);
    expect(Array.from(element.querySelectorAll('.machines thead th')).map(clean)).toEqual([
      'Machine', 'Energy (Wh)', 'Share of total (%)', 'Energy per generated package (Wh)', 'Overheating events',
      'Processed packages',
    ]);
    expect(clean(element.querySelector('.most-overheated'))).toBe('VacuumGripper01 overheated most often: 2 events.');
  });

  it('says that no machine overheated', async () => {
    await show({ machines: machineFigures(Array(6).fill(0)), mostOverheated: [] });

    expect(clean(element.querySelector('.most-overheated'))).toBe('No machine overheated.');
  });

  function openValues(): void {
    const disclosure = element.querySelector('details')!;
    disclosure.open = true;
    disclosure.dispatchEvent(new Event('toggle'));
    fixture.detectChanges();
  }

  const table = (name: string) =>
    Array.from(element.querySelectorAll(`[data-values="${name}"] tbody tr`)).map((row) =>
      Array.from(row.children).map(clean).join(' '));

  it('builds the tables of all values only when they are asked for', async () => {
    await show({ packagesPerHour: [36, 34], energyPerHourWh: [293.4041, 12.5], energyPerMinuteWh: [4, 4.005] }, 120);
    expect(element.querySelector('details table')).toBeNull();

    openValues();

    expect(table('packages-per-hour')).toEqual(['0 36', '1 34']);
    expect(table('energy-per-hour')).toEqual(['0 293.40', '1 12.50']);
    expect(table('energy-per-minute')).toEqual(['0 4.00', '1 4.00']);
    expect(clean(element.querySelector('[data-values="energy-per-minute"] caption')))
      .toBe('Energy in each simulated minute of the run');
  });

  it('numbers the latest minutes of a long run from the oldest kept, as its first minute is not known', async () => {
    await show({ energyPerMinuteWh: minutes(300), energyPerHourWh: minutes(6) }, 600);

    openValues();

    expect(table('energy-per-minute').length).toBe(300);
    expect(table('energy-per-minute')[0]).toBe('1 1.00');
    expect(table('energy-per-hour').length).toBe(6);
    expect(clean(element.querySelector('[data-values="energy-per-minute"] caption')))
      .toBe('Energy in each of the latest 300 simulated minutes, oldest first');
    expect(clean(element.querySelector('[data-values="energy-per-minute"] thead th'))).toBe('No.');
  });
});
