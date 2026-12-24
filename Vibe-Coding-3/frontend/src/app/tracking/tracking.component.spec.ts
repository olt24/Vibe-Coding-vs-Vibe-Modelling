import { ComponentFixture, discardPeriodicTasks, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { FakeSockets } from '../live/fake-socket.spec';
import { LiveConnection, SOCKET_FACTORY } from '../live/live-connection.service';
import { Tracking, TrackedPackage } from '../live/live.model';
import { NO_RUN, runStatus } from '../simulation/run-status.spec';
import { TrackingComponent } from './tracking.component';

describe('TrackingComponent', () => {
  let sockets: FakeSockets;
  let fixture: ComponentFixture<TrackingComponent>;
  let page: HTMLElement;

  beforeEach(() => {
    sockets = new FakeSockets();
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: SOCKET_FACTORY, useValue: sockets.factory }],
    });
  });

  /** Must run inside fakeAsync. */
  function open(): void {
    fixture = TestBed.createComponent(TrackingComponent);
    page = fixture.nativeElement;
    update();
  }

  function update(): void {
    tick();
    fixture.detectChanges();
  }

  function close(): void {
    TestBed.inject(LiveConnection).ngOnDestroy();
    discardPeriodicTasks();
  }

  function receive(type: string, data: unknown): void {
    sockets.last.receive({ type, data });
    update();
  }

  const notice = () => page.querySelector('.notice')?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  const text = (element: Element) => element.textContent?.replace(/\s+/g, ' ').trim();
  const field = (name: string) => page.querySelector(`[data-field="${name}"]`)?.textContent?.trim();
  const rows = () =>
    Array.from(page.querySelectorAll('tbody tr')).map((row) => Array.from(row.children).map((cell) => text(cell)));

  const packageOf = (id: number, values: Partial<TrackedPackage> = {}): TrackedPackage => ({
    id,
    colour: 'RED',
    machine: 'SortingLine01',
    progressPercent: 0,
    ...values,
  });

  const tracking = (values: Partial<Tracking> = {}): Tracking => ({
    runId: 3,
    packages: [
      packageOf(4, { colour: 'WHITE', machine: 'completed', progressPercent: 100 }),
      packageOf(5, { colour: 'BLUE', machine: 'VacuumGripper01', progressPercent: 500 / 7 }),
      packageOf(6, { machine: 'VacuumGripper01', progressPercent: 300 / 7 }),
      packageOf(7),
    ],
    packagesPerColour: { RED: 3, BLUE: 4, WHITE: 1 },
    averageLeadTimeSeconds: 173.2849,
    realThroughput: 53.333333,
    ...values,
  });

  it('says that tracking is available during a run, and leads to the simulation view', fakeAsync(() => {
    open();
    expect(notice()).toBe('Connecting to the backend…');

    receive('run', NO_RUN);

    expect(notice()).toBe('Tracking is available during a run. Start one in the simulation view.');
    expect(page.querySelector('.notice a')?.getAttribute('href')).toBe('/simulation');
    expect(page.querySelector('table')).toBeNull();
    expect(page.querySelector('.statistics')).toBeNull();
    close();
  }));

  it('waits for the packages of a run that has started', fakeAsync(() => {
    open();

    receive('run', runStatus());

    expect(notice()).toBe('Waiting for the packages of run 3…');
    expect(page.querySelector('table')).toBeNull();
    close();
  }));

  it('lists the packages newest first with ID, colour, machine and progress', fakeAsync(() => {
    open();
    receive('run', runStatus());

    receive('tracking', tracking());

    expect(page.querySelector('caption')?.textContent).toBe('The latest 4 packages, newest first');
    expect(rows()).toEqual([
      ['7', 'RED', 'SortingLine01', '0 %'],
      ['6', 'RED', 'VacuumGripper01', '43 %'],
      ['5', 'BLUE', 'VacuumGripper01', '71 %'],
      ['4', 'WHITE', 'completed', '100 %'],
    ]);
    expect(page.querySelector<HTMLElement>('tr[data-package="5"] .bar span')!.style.width).toBe('71%');
    close();
  }));

  // A cell laid out as anything else does not share the table's collapsed borders: its line comes out
  // beside those of the other cells.
  it('keeps every cell of a row a table cell, so that the borders make one line', fakeAsync(() => {
    open();
    // In the document, so that the styles apply.
    document.body.appendChild(page);
    receive('run', runStatus());
    receive('tracking', tracking());

    const cells = Array.from(page.querySelectorAll('tbody tr > *'));
    expect(cells.length).toBe(16);
    expect(cells.map((cell) => getComputedStyle(cell).display)).toEqual(Array(16).fill('table-cell'));
    page.remove();
    close();
  }));

  it('shows the statistics over all packages, with two decimals', fakeAsync(() => {
    open();
    receive('run', runStatus());

    receive('tracking', tracking());

    expect(page.querySelector('.statistics h2')?.textContent).toBe('Run 3: all 8 packages created so far');
    expect(['colour-RED', 'colour-BLUE', 'colour-WHITE'].map(field)).toEqual(['3', '4', '1']);
    expect(field('lead-time')).toBe('173.28 s');
    expect(field('throughput')).toBe('53.33 packages/h');
    close();
  }));

  it('shows a dash as lead time before the first completion, and whole numbers with two decimals', fakeAsync(() => {
    open();
    receive('run', runStatus());

    receive('tracking', tracking({ averageLeadTimeSeconds: null, realThroughput: 12 }));

    expect(field('lead-time')).toBe('—');
    expect(field('throughput')).toBe('12.00 packages/h');
    close();
  }));

  it('lists 100 rows of a long run, and updates rows in place', fakeAsync(() => {
    open();
    receive('run', runStatus());
    const hundred = (first: number) => Array.from({ length: 100 }, (_, i) => packageOf(first + i));
    receive('tracking', tracking({ packages: hundred(50), packagesPerColour: { RED: 150, BLUE: 0, WHITE: 0 } }));
    expect(rows().length).toBe(100);
    const row = page.querySelector('tr[data-package="149"]');

    receive(
      'tracking',
      tracking({
        packages: hundred(51).map((one) => (one.id === 149 ? { ...one, machine: 'HighBay01' } : one)),
        packagesPerColour: { RED: 151, BLUE: 0, WHITE: 0 },
      }),
    );

    expect(rows().length).toBe(100);
    expect(rows()[0][0]).toBe('150');
    expect(rows()[99][0]).toBe('51');
    expect(page.querySelector('tr[data-package="149"]')).toBe(row);
    expect(text(row!.querySelector('.machine')!)).toBe('HighBay01');
    expect(field('colour-RED')).toBe('151');
    close();
  }));

  it('never shows the packages of an earlier run for a new one', fakeAsync(() => {
    open();
    receive('run', runStatus());
    receive('tracking', tracking());

    receive('run', runStatus({ runId: 4 }));

    expect(notice()).toBe('Waiting for the packages of run 4…');
    expect(page.querySelector('table')).toBeNull();
    receive('tracking', tracking());
    expect(page.querySelector('table')).withContext('a late message of run 3').toBeNull();
    receive('tracking', tracking({ runId: 4, packages: [packageOf(0)] }));
    expect(rows().length).toBe(1);
    close();
  }));

  it('returns to its notice when the run ends', fakeAsync(() => {
    open();
    receive('run', runStatus());
    receive('tracking', tracking());

    receive('run', runStatus({ running: false }));

    expect(notice()).toContain('Tracking is available during a run.');
    expect(page.querySelector('table')).toBeNull();
    expect(page.querySelector('.statistics')).toBeNull();
    close();
  }));

  it('marks what it shows as possibly out of date while the connection is lost', fakeAsync(() => {
    open();
    receive('run', runStatus());
    receive('tracking', tracking());
    expect(page.querySelector('.stale')).toBeNull();

    sockets.last.drop();
    update();

    expect(page.querySelector('.lost')?.textContent).toContain('may be out of date');
    expect(page.querySelector('.stale table')).not.toBeNull();
    close();
  }));
});
