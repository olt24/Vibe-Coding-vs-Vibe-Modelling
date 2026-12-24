import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { PlotlyChartComponent } from '../chart/plotly-chart.component';
import { MACHINE_NAMES } from '../live/twin.model';
import { resultCharts } from './result-charts';
import { RunResults } from './run-history.model';
import { RunResultsComponent } from './run-results.component';
import { overheating, runResults } from './run-results.testing';

describe('Results of a run', () => {
  let fixture: ComponentFixture<RunResultsComponent>;
  let page: HTMLElement;

  function show(results: RunResults, minutes = 60): void {
    fixture = TestBed.createComponent(RunResultsComponent);
    fixture.componentRef.setInput('results', results);
    fixture.componentRef.setInput('minutes', minutes);
    fixture.detectChanges();
    page = fixture.nativeElement;
  }

  const words = (element: Element | null) => element?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  const result = (key: string) => words(page.querySelector(`[data-result="${key}"]`));
  const verdict = () => words(page.querySelector('.most-overheated'));

  it('shows every result of the run, energies, throughput and times with two decimals', () => {
    show(runResults());

    const expected: Record<string, string> = {
      expected: '40',
      generated: '36',
      completed: '33',
      red: '13',
      blue: '11',
      white: '12',
      'estimated-throughput': '40.00 packages/h',
      'real-throughput': '36.00 packages/h',
      'estimated-time': '1.00 min',
      'real-time': '1.67 min',
      'lead-time': '245.46 s',
      'total-energy': '293.40 Wh',
      'energy-per-package': '8.15 Wh',
    };
    expect(page.querySelectorAll('[data-result]').length).toBe(Object.keys(expected).length);
    for (const [key, value] of Object.entries(expected)) {
      expect(result(key)).withContext(key).toBe(value);
    }
  });

  it('shows "—" for the lead time without a completed package', () => {
    show(runResults({ completedPackages: 0, averageLeadTimeSeconds: null }));

    expect(result('lead-time')).toBe('—');
  });

  it('lists the machines in process order with their energy, shares, events and packages', () => {
    show(runResults());

    expect(Array.from(page.querySelectorAll('table.machines thead th'), words)).toEqual(['Machine', 'Energy (Wh)',
      'Share of total energy (%)', 'Energy per generated package (Wh)', 'Overheating events', 'Processed packages']);
    const rows = Array.from(page.querySelectorAll('table.machines tbody tr'), (row) =>
      Array.from(row.children, words));
    expect(rows.map((row) => row[0])).toEqual([...MACHINE_NAMES]);
    expect(rows[3]).toEqual(['VacuumGripper01', '90.10', '30.71', '2.50', '2', '33']);
    expect(rows[0]).toEqual(['SortingLine01', '20.50', '6.99', '0.57', '0', '36']);
  });

  it('names the one machine with the most overheating events', () => {
    show(overheating({ VacuumGripper01: 2, HighBay01: 1 }));
    expect(verdict()).toBe('VacuumGripper01 overheated most, with 2 overheating events.');

    show(overheating({ ConveyorBelt01: 1 }));
    expect(verdict()).toBe('ConveyorBelt01 overheated most, with 1 overheating event.');
  });

  it('names all machines that tie for the most', () => {
    show(overheating({ VacuumGripper02: 3, VacuumGripper01: 3, HighBay01: 1 }));
    expect(verdict()).toBe('VacuumGripper02 and VacuumGripper01 overheated most, with 3 overheating events each.');

    show(overheating({ SortingLine01: 1, ConveyorBelt01: 1, HighBay01: 1 }));
    expect(verdict())
      .toBe('SortingLine01, ConveyorBelt01 and HighBay01 overheated most, with 1 overheating event each.');
  });

  it('says that no machine overheated', () => {
    show(overheating({}));

    expect(verdict()).toBe('No machine overheated.');
  });

  describe('charts', () => {
    const chart = (key: string, results = runResults(), minutes = 60) =>
      resultCharts(results, minutes).find((each) => each.key === key)!;
    const data = (key: string, results?: RunResults, minutes?: number) => chart(key, results, minutes).data[0];
    const axis = (key: string, name: 'xaxis' | 'yaxis') =>
      (chart(key).layout[name] as { title: { text: string } }).title.text;

    it('are the six of SRS ANA-4, each titled and with named axes', () => {
      expect(resultCharts(runResults(), 60).map((each) => [each.key, each.title])).toEqual([
        ['overheating', 'Overheating events per machine'],
        ['packages-per-hour', 'Packages created in each simulated hour'],
        ['throughput', 'Estimated against real throughput'],
        ['time-per-package', 'Estimated against real time per package'],
        ['energy-over-time', 'Total energy used in each simulated minute'],
        ['energy-per-machine', 'Energy per machine'],
      ]);
      for (const each of resultCharts(runResults(), 60)) {
        expect(axis(each.key, 'yaxis')).withContext(each.key).not.toBe('');
        const bars = each.data[0]['x'] as unknown[];
        const barsNamed = bars.every((bar) => bar === 'Estimated' || bar === 'Real');
        expect(axis(each.key, 'xaxis') !== '' || barsNamed).withContext(each.key).toBeTrue();
      }
      expect(axis('energy-over-time', 'xaxis')).toBe('Simulated minute (1 is the first)');
    });

    it("hold the run's values", () => {
      expect(data('overheating')['x']).toEqual([...MACHINE_NAMES]);
      expect(data('overheating')['y']).toEqual([0, 0, 0, 2, 0, 0]);
      expect(data('packages-per-hour', runResults({ packagesPerHour: [36, 34, 16] }))['x']).toEqual([1, 2, 3]);
      expect(data('packages-per-hour', runResults({ packagesPerHour: [36, 34, 16] }))['y']).toEqual([36, 34, 16]);
      expect(data('throughput')['x']).toEqual(['Estimated', 'Real']);
      expect(data('throughput')['y']).toEqual([40, 36]);
      expect(data('time-per-package')['y']).toEqual([1, 60 / 36]);
      expect(data('energy-per-machine')['y']).toEqual([20.5, 41, 12.25, 90.1, 80.4, 49.15]);
    });

    it('chart the energy per minute up to T = 300 and per hour from T = 301', () => {
      const results = runResults({
        energyPerMinuteWh: Array.from({ length: 300 }, () => 5),
        energyPerHourWh: [301, 300, 299, 298, 297, 5],
      });

      for (const minutes of [1, 299, 300]) {
        expect(chart('energy-over-time', results, minutes).title).withContext(String(minutes))
          .toBe('Total energy used in each simulated minute');
        expect(data('energy-over-time', results, minutes)['y']).toBe(results.energyPerMinuteWh);
      }
      for (const minutes of [301, 525_600]) {
        expect(chart('energy-over-time', results, minutes).title).withContext(String(minutes))
          .toBe('Total energy used in each simulated hour');
        expect(data('energy-over-time', results, minutes)['y']).toBe(results.energyPerHourWh);
        expect(data('energy-over-time', results, minutes)['x']).toEqual([1, 2, 3, 4, 5, 6]);
      }
    });

    it('chart a long run stopped early by its configured duration, in one entry up to the stop', () => {
      const stopped = runResults({ energyPerHourWh: [9.5], energyPerMinuteWh: [5, 4.5] });

      const energy = data('energy-over-time', stopped, 600);

      expect(energy['x']).toEqual([1]);
      expect(energy['y']).toEqual([9.5]);
    });

    it('label each bar with its value where there are at most 24', () => {
      expect(data('packages-per-hour')['text']).toEqual(['36']);
      expect(data('throughput')['text']).toEqual(['40.00', '36.00']);
      expect(data('time-per-package')['text']).toEqual(['1.00', '1.67']);
      const day = runResults({ packagesPerHour: Array.from({ length: 24 }, () => 3) });
      expect((data('packages-per-hour', day)['text'] as string[]).length).toBe(24);
      const longer = runResults({ packagesPerHour: Array.from({ length: 25 }, () => 3) });
      expect(data('packages-per-hour', longer)['text']).toBeUndefined();
      expect(data('energy-over-time')['text']).toBeUndefined();
    });

    it('count in whole steps up from 0, also when there is nothing to count', async () => {
      for (const [results, expected] of [
        [overheating({ VacuumGripper01: 2 }), ['0', '1', '2']],
        [overheating({ HighBay01: 1 }), ['0', '1']],
        [overheating({}), ['0', '1']],
      ] as const) {
        show(results);
        document.body.appendChild(page);
        await Promise.all(fixture.debugElement.queryAll(By.directive(PlotlyChartComponent))
          .map((each) => (each.componentInstance as PlotlyChartComponent).rendered));

        expect(Array.from(page.querySelectorAll('[data-chart="overheating"] .ytick text'), words))
          .withContext(JSON.stringify(results.mostOverheated)).toEqual([...expected]);
        page.remove();
        fixture.destroy();
      }
      // Larger counts get the steps that Plotly chooses, which are whole ones.
      show(overheating({ VacuumGripper01: 23 }));
      document.body.appendChild(page);
      await Promise.all(fixture.debugElement.queryAll(By.directive(PlotlyChartComponent))
        .map((each) => (each.componentInstance as PlotlyChartComponent).rendered));
      for (const label of Array.from(page.querySelectorAll('[data-chart="overheating"] .ytick text'), words)) {
        expect(label).toMatch(/^\d+$/);
      }
      page.remove();
      fixture.destroy();
    });

    it('are all drawn', async () => {
      show(runResults());
      document.body.appendChild(page);
      const charts = fixture.debugElement.queryAll(By.directive(PlotlyChartComponent))
        .map((each) => each.componentInstance as PlotlyChartComponent);
      await Promise.all(charts.map((each) => each.rendered));

      expect(page.querySelectorAll('figure .js-plotly-plot .main-svg').length).toBeGreaterThanOrEqual(6);
      expect(page.querySelectorAll('figure .js-plotly-plot').length).toBe(6);
      for (const figure of Array.from(page.querySelectorAll('figure'))) {
        expect(figure.querySelector('.bars path, .barlayer path')).withContext(words(figure)).not.toBeNull();
      }
      expect(words(page.querySelector('[data-chart="packages-per-hour"] .barlayer'))).toBe('36');
      page.remove();
      fixture.destroy();
    });
  });
});
