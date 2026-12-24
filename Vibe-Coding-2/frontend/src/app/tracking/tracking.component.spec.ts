import { ComponentFixture, discardPeriodicTasks, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { activeRunStatus, allTwins, FakeSocket, fakeSockets, NO_RUN, trackingOf } from '../live/fake-socket.testing';
import { LiveConnectionService } from '../live/live-connection.service';
import { TrackingComponent } from './tracking.component';

describe('TrackingComponent', () => {
  let sockets: FakeSocket[];
  let fixture: ComponentFixture<TrackingComponent>;
  let page: HTMLElement;

  function open(): void {
    const fake = fakeSockets();
    sockets = fake.sockets;
    TestBed.configureTestingModule({ providers: [fake.provider, provideRouter([])] });
    fixture = TestBed.createComponent(TrackingComponent);
    page = fixture.nativeElement;
    fixture.detectChanges();
  }

  function receive(type: string, data: unknown): void {
    sockets.at(-1)!.send(type, data);
    fixture.detectChanges();
  }

  function close(): void {
    fixture.destroy();
    TestBed.inject(LiveConnectionService).ngOnDestroy();
    discardPeriodicTasks();
  }

  const words = (element: Element | null) => element?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  const rows = () => Array.from(page.querySelectorAll('tbody tr'), (row) => Array.from(row.children, words));
  const ids = () => Array.from(page.querySelectorAll('tbody tr'), (row) => Number(row.getAttribute('data-package')));
  const statistic = (name: string) => words(page.querySelector(`[data-statistic="${name}"] dd`));
  const endedRun = () => ({ ...activeRunStatus(), running: false });

  it('says without a run that tracking is available during one, and lists nothing', fakeAsync(() => {
    open();
    expect(words(page)).withContext('nothing is claimed before the backend has said').toBe('Package tracking');

    receive('run', NO_RUN);

    expect(words(page.querySelector('.unavailable')))
      .toBe('Package tracking is available during a simulation run. You can start one in the simulation view.');
    expect(page.querySelector('.unavailable a')!.getAttribute('href')).toBe('/simulation');
    expect(page.querySelector('table')).toBeNull();
    expect(page.querySelector('dl')).toBeNull();
    close();
  }));

  it('waits for the packages of the run that is active', fakeAsync(() => {
    open();
    receive('tracking', trackingOf(2, 5));

    receive('run', activeRunStatus());

    expect(words(page.querySelector('.source'))).toBe('The packages of simulation run 3.');
    expect(words(page.querySelector('.waiting'))).toBe('Waiting for the packages of the run…');
    expect(page.querySelector('table')).withContext('nothing of run 2').toBeNull();
    receive('tracking', trackingOf(3, 3));
    expect(page.querySelector('.waiting')).toBeNull();
    expect(ids()).toEqual([2, 1, 0]);
    close();
  }));

  it('lists ID, colour, machine and progress of each package', fakeAsync(() => {
    open();
    receive('run', activeRunStatus());

    receive('tracking', trackingOf(3, 8, {
      packages: [
        { id: 7, colour: 'RED', machine: 'SortingLine01', progressPercent: 0 },
        { id: 6, colour: 'BLUE', machine: 'VacuumGripper02', progressPercent: 100 / 7 },
        { id: 5, colour: 'WHITE', machine: 'ConveyorBelt01', progressPercent: 200 / 7 },
        { id: 4, colour: 'RED', machine: 'VacuumGripper01', progressPercent: 300 / 7 },
        { id: 3, colour: 'BLUE', machine: 'MultiProcessing01', progressPercent: 400 / 7 },
        { id: 2, colour: 'WHITE', machine: 'VacuumGripper01', progressPercent: 500 / 7 },
        { id: 1, colour: 'RED', machine: 'HighBay01', progressPercent: 600 / 7 },
        { id: 0, colour: 'BLUE', machine: 'completed', progressPercent: 100 },
      ],
    }));

    expect(Array.from(page.querySelectorAll('thead th'), words))
      .toEqual(['Package', 'Colour', 'Machine', 'Progress']);
    expect(rows()).toEqual([
      ['7', 'RED', 'SortingLine01', '0 %'],
      ['6', 'BLUE', 'VacuumGripper02', '14 %'],
      ['5', 'WHITE', 'ConveyorBelt01', '29 %'],
      ['4', 'RED', 'VacuumGripper01', '43 %'],
      ['3', 'BLUE', 'MultiProcessing01', '57 %'],
      ['2', 'WHITE', 'VacuumGripper01', '71 %'],
      ['1', 'RED', 'HighBay01', '86 %'],
      ['0', 'BLUE', 'completed', '100 %'],
    ]);
    const bar = page.querySelector<HTMLElement>('tbody tr[data-package="0"] .bar span')!;
    expect(bar.style.width).toBe('100%');
    expect(getComputedStyle(page.querySelector('tbody .swatch[data-colour="BLUE"]')!).backgroundColor)
      .toBe('rgb(21, 101, 192)');
    close();
  }));

  it('shows the statistics of all packages, with two decimals', fakeAsync(() => {
    open();
    receive('run', activeRunStatus());

    receive('tracking', trackingOf(3, 150, {
      packagesPerColour: { RED: 61, BLUE: 47, WHITE: 42 },
      averageLeadTimeSeconds: 173.2849,
      realThroughputPerHour: 34.4,
    }));

    expect(words(page.querySelector('section h2'))).toBe('All 150 packages');
    expect(['RED', 'BLUE', 'WHITE'].map(statistic)).toEqual(['61', '47', '42']);
    expect(statistic('lead-time')).toBe('173.28 s');
    expect(statistic('throughput')).toBe('34.40 packages/h');
    expect(words(page.querySelector('.listed'))).toBe('Showing the latest 100 of 150, newest first.');
    expect(ids().length).toBe(100);
    expect([ids()[0], ids()[99]]).toEqual([149, 50]);
    close();
  }));

  it('shows "—" for the lead time before the first completion', fakeAsync(() => {
    open();
    receive('run', activeRunStatus());

    receive('tracking', trackingOf(3, 1, { averageLeadTimeSeconds: null, realThroughputPerHour: 0.4 }));

    expect(statistic('lead-time')).toBe('—');
    expect(statistic('throughput')).toBe('0.40 packages/h');
    close();
  }));

  it('follows the run to its end, and shows nothing of it in the next one', fakeAsync(() => {
    open();
    receive('run', activeRunStatus());
    receive('tracking', trackingOf(3, 4));

    receive('run', endedRun());
    expect(page.querySelector('.unavailable')).not.toBeNull();
    expect(page.querySelector('table')).toBeNull();

    receive('run', activeRunStatus({ runId: 4 }));
    expect(page.querySelector('table')).toBeNull();
    receive('tracking', trackingOf(4, 1));
    expect(ids()).toEqual([0]);
    close();
  }));

  it('keeps the packages, marked as possibly out of date, while the connection is lost', fakeAsync(() => {
    open();
    receive('liveTwins', allTwins());
    receive('run', activeRunStatus());
    receive('tracking', trackingOf(3, 4));
    expect(words(page.querySelector('[role="status"]'))).toBe('');

    sockets[0].drop();
    fixture.detectChanges();

    expect(words(page.querySelector('[role="status"]'))).toContain('Connection to the backend lost');
    expect(words(page.querySelector('[role="status"]'))).toContain('may be out of date');
    expect(page.querySelector('.tracked.stale table')).not.toBeNull();
    expect(ids().length).toBe(4);

    tick(1000);
    receive('liveTwins', allTwins());
    receive('run', endedRun());

    expect(page.querySelector('.stale')).toBeNull();
    expect(page.querySelector('.unavailable')).not.toBeNull();
    close();
  }));

  it('moves its rows down for new packages, and takes a hundred well within the 500 ms to the next', () => {
    open();
    document.body.appendChild(page);
    receive('run', activeRunStatus());
    receive('tracking', trackingOf(3, 100));
    const row = (id: number) => page.querySelector(`tbody tr[data-package="${id}"]`);
    const before = row(99);
    const times: number[] = [];

    for (let generated = 101; generated <= 160; generated++) {
      const start = performance.now();
      receive('tracking', trackingOf(3, generated));
      // Makes the browser lay the page out, as it would before painting it.
      expect(page.offsetHeight).toBeGreaterThan(0);
      times.push(performance.now() - start);
    }

    expect(row(99)).withContext('the same row, further down').toBe(before);
    expect(ids().length).toBe(100);
    expect(ids()[60]).toBe(99);
    times.sort((a, b) => a - b);
    expect(times[Math.floor(0.95 * times.length)]).withContext('95th percentile, ms').toBeLessThan(100);

    page.remove();
    fixture.destroy();
    TestBed.inject(LiveConnectionService).ngOnDestroy();
  });
});
