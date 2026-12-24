import { DatePipe } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, TestRequest, provideHttpClientTesting } from '@angular/common/http/testing';
import { discardPeriodicTasks, fakeAsync, flush, TestBed, tick } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { PLOTLY_LOADER } from '../charts/plotly-loader';
import { FakeSockets } from '../live/fake-socket.spec';
import { LiveConnection, SOCKET_FACTORY } from '../live/live-connection.service';
import { MACHINES } from '../live/live.model';
import { routes } from '../app.routes';
import { NO_RUN, runStatus } from '../simulation/run-status.spec';
import { details, page, recentRun, summary, unfinishedRun } from './runs-fixtures.spec';
import { RunComparisonComponent } from './run-comparison.component';
import { RunListComponent } from './run-list.component';
import { MISSING, formatDuration, signedPercent } from './run-format';
import { RunViewComponent } from './run-view.component';

describe('the views of stored runs', () => {
  let sockets: FakeSockets;
  let backend: HttpTestingController;
  let harness: RouterTestingHarness;
  let element: HTMLElement;

  beforeEach(() => {
    sockets = new FakeSockets();
    TestBed.configureTestingModule({
      providers: [
        // The real routes, with the views loaded at once so that tests need no waiting for them.
        provideRouter([
          { path: 'runs', component: RunListComponent },
          { path: 'runs/compare', component: RunComparisonComponent },
          { path: 'runs/:id', component: RunViewComponent },
        ]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: SOCKET_FACTORY, useValue: sockets.factory },
        {
          provide: PLOTLY_LOADER,
          useValue: () =>
            Promise.resolve({ react: () => Promise.resolve(undefined), purge: () => undefined }),
        },
      ],
    });
    backend = TestBed.inject(HttpTestingController);
  });

  function update(): void {
    tick();
    harness.detectChanges();
  }

  /** Must run inside fakeAsync. */
  function open(url: string): void {
    RouterTestingHarness.create().then((created) => (harness = created));
    tick();
    harness.navigateByUrl(url);
    update();
    element = harness.routeNativeElement!;
  }

  function close(): void {
    backend.verify();
    TestBed.inject(LiveConnection).ngOnDestroy();
    flush();
    discardPeriodicTasks();
  }

  function answer(request: TestRequest, body: object, status = 200): void {
    request.flush(body, { status, statusText: status === 200 ? 'OK' : 'Error' });
    update();
  }

  const listRequest = (apiPage = 0) => backend.expectOne(`/api/runs?page=${apiPage}&size=50`);
  const clean = (node: Element | null | undefined) => node?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  const texts = (selector: string) => Array.from(element.querySelectorAll(selector)).map(clean);
  const rows = () =>
    Array.from(element.querySelectorAll('tbody tr')).map((row) => Array.from(row.children).map(clean));
  const local = (time: string) => new DatePipe('en-US').transform(time, 'yyyy-MM-dd HH:mm:ss')!;
  const runMessage = (data: unknown) => {
    sockets.last.receive({ type: 'run', data });
    update();
  };

  // ---- Formats ----

  it('writes durations as h:mm:ss, differences with their sign and missing values as a dash', () => {
    expect(formatDuration(4_500_000)).toBe('1:15:00');
    expect(formatDuration(120)).toBe('0:00:00');
    expect(formatDuration(null)).toBe(MISSING);
    expect([5, -25, 0, 0.004, -0.004, 0.005001].map(signedPercent)).toEqual([
      '+5.00 %', '-25.00 %', '0.00 %', '0.00 %', '0.00 %', '+0.01 %',
    ]);
    expect(signedPercent(null)).toBe(MISSING);
  });

  // ---- The list ----

  it('lists the runs as the backend orders them, with the start in local time', fakeAsync(() => {
    open('/runs');
    expect(clean(element.querySelector('.notice'))).toBe('Loading the runs…');

    answer(listRequest(), page([], {
      total: 2,
      runs: [
        summary(8, { speedMultiplier: 500, packageGenerationInterval: 1.5, changedMachines: 2, durationMillis: 61_000 }),
        summary(7),
      ],
    }));

    const started = local('2026-05-06T07:08:09.123456Z');
    expect(rows()).toEqual([
      ['Run 8', started, '0:01:01', '500', '1.5', '2'],
      ['Run 7', started, '1:15:00', '2', '1.0', '0'],
    ]);
    expect(element.querySelector('tbody a')?.getAttribute('href')).toBe('/runs/8');
    expect(element.querySelector('a.compare')?.getAttribute('href')).toBe('/runs/compare');
    close();
  }));

  it('marks active and interrupted runs, which have no duration', fakeAsync(() => {
    open('/runs');

    answer(listRequest(), page([], {
      total: 3,
      runs: [
        summary(3, { status: 'RUNNING', durationMillis: null }),
        summary(2, { status: 'INTERRUPTED', durationMillis: null }),
        summary(1),
      ],
    }));

    expect(rows().map((row) => [row[0], row[2]])).toEqual([
      ['Run 3 Active', MISSING], ['Run 2 Interrupted', MISSING], ['Run 1', '1:15:00'],
    ]);
    close();
  }));

  for (const way of ['a click on its row', 'its link']) {
    it(`opens a run by ${way}`, fakeAsync(() => {
      open('/runs');
      answer(listRequest(), page([12, 11]));

      const row = element.querySelectorAll('tbody tr')[1];
      (way === 'its link' ? row.querySelector('a')! : row.querySelector<HTMLElement>('.speed')!).click();
      update();

      expect(TestBed.inject(Router).url).toBe('/runs/11');
      backend.expectOne('/api/runs/11');
      close();
    }));
  }

  it('pages through the runs, 50 at a time, with the page in the address', fakeAsync(() => {
    open('/runs');
    answer(listRequest(), page([120, 119], { total: 120 }));
    expect(clean(element.querySelector('.position'))).toBe('Page 1 of 3 · 120 runs');
    expect(element.querySelector<HTMLButtonElement>('button.newer')?.disabled).toBeTrue();

    element.querySelector<HTMLAnchorElement>('a.older')!.click();
    update();

    expect(TestBed.inject(Router).url).toBe('/runs?page=2');
    answer(listRequest(1), page([70, 69], { total: 120, page: 1 }));
    expect(clean(element.querySelector('.position'))).toBe('Page 2 of 3 · 120 runs');
    expect(element.querySelector('a.newer')?.getAttribute('href')).toBe('/runs');
    expect(element.querySelector('a.older')?.getAttribute('href')).toBe('/runs?page=3');

    harness.navigateByUrl('/runs?page=3');
    update();
    answer(listRequest(2), page([20], { total: 120, page: 2 }));
    expect(element.querySelector<HTMLButtonElement>('button.older')?.disabled).toBeTrue();
    close();
  }));

  it('takes an unusable page number for the first page', fakeAsync(() => {
    open('/runs?page=abc');

    answer(listRequest(0), page([1]));

    expect(rows().length).toBe(1);
    close();
  }));

  it('says that there is no such page, and leads back', fakeAsync(() => {
    open('/runs?page=9');

    answer(listRequest(8), page([], { total: 120, page: 8 }));

    expect(clean(element.querySelector('.notice'))).toBe('There is no page 9. Go to the newest runs.');
    expect(element.querySelector('.notice a')?.getAttribute('href')).toBe('/runs');
    expect(element.querySelector('.pager')).toBeNull();
    close();
  }));

  it('says that there are no runs yet', fakeAsync(() => {
    open('/runs');

    answer(listRequest(), page([]));

    expect(clean(element.querySelector('.notice'))).toBe('There are no runs yet. Start one in the simulation view.');
    expect(element.querySelector('table')).toBeNull();
    close();
  }));

  it('shows a run that starts and ends while the list is open', fakeAsync(() => {
    open('/runs');
    runMessage(NO_RUN);
    for (const request of backend.match('/api/runs?page=0&size=50')) {
      if (!request.cancelled) {
        answer(request, page([1]));
      }
    }

    runMessage(runStatus({ runId: 2 }));
    answer(listRequest(), page([], { total: 2, runs: [summary(2, { status: 'RUNNING' }), summary(1)] }));
    expect(rows()[0][0]).toBe('Run 2 Active');

    runMessage(runStatus({ runId: 2, running: false }));
    // The earlier rows stay while the new ones are on their way.
    expect(rows().length).toBe(2);
    answer(listRequest(), page([2, 1]));
    expect(rows()[0][0]).toBe('Run 2');
    close();
  }));

  it('says why loading failed, keeps what it has, and tries again', fakeAsync(() => {
    open('/runs');
    answer(listRequest(), { message: 'The runs could not be read' }, 500);
    expect(clean(element.querySelector('.failure p'))).toBe('The runs could not be read');
    expect(element.querySelector('table')).toBeNull();

    element.querySelector<HTMLButtonElement>('.failure button')!.click();
    update();
    answer(listRequest(), page([1]));

    expect(element.querySelector('.failure')).toBeNull();
    expect(rows().length).toBe(1);
    sockets.last.receive({ type: 'run', data: runStatus() });
    update();
    listRequest().error(new ProgressEvent('error'), { status: 0 });
    update();
    expect(clean(element.querySelector('.failure p'))).toBe('The backend could not be reached.');
    expect(rows().length).toBe(1);
    close();
  }));

  // ---- The comparison ----

  const column = (field: string) => texts(`tr[data-field="${field}"] td`);
  const headings = () => texts('.comparison thead th');

  it('compares the recent runs side by side, newest first, with two decimals and signs', fakeAsync(() => {
    open('/runs/compare');

    answer(backend.expectOne('/api/runs/recent'), [
      recentRun(9, { packagesPerHour: 36, totalEnergyWh: 293.404, differencePercent: -10 }),
      recentRun(8, { packagesPerHour: 33.333333, expectedPackages: 4, generatedPackages: 4, differencePercent: 0 }),
      recentRun(7, { durationMillis: 61_500, differencePercent: 5, generatedPackages: 42 }),
    ]);

    expect(headings()).toEqual(['Run 9', 'Run 8', 'Run 7']);
    expect(texts('.comparison tbody th')).toEqual([
      'Started', 'Real duration', 'Packages per hour', 'Total energy (Wh)', 'Expected packages',
      'Generated packages', 'Difference',
    ]);
    expect(column('started')).toEqual(Array(3).fill(local('2026-05-06T07:08:09.123456Z')));
    expect(column('duration')).toEqual(['1:15:00', '1:15:00', '0:01:02']);
    expect(column('per-hour')).toEqual(['36.00', '33.33', '36.00']);
    expect(column('energy')).toEqual(['293.40', '293.40', '293.40']);
    expect(column('expected')).toEqual(['40', '4', '40']);
    expect(column('generated')).toEqual(['36', '4', '42']);
    expect(column('difference')).toEqual(['-10.00 %', '0.00 %', '+5.00 %']);
    expect(element.querySelector('thead a')?.getAttribute('href')).toBe('/runs/9');
    expect(element.querySelector('.back a')?.getAttribute('href')).toBe('/runs');
    close();
  }));

  it('marks unfinished runs and shows a dash for what they lack', fakeAsync(() => {
    open('/runs/compare');

    answer(backend.expectOne('/api/runs/recent'), [
      unfinishedRun(3, 'RUNNING'), unfinishedRun(2, 'INTERRUPTED'), recentRun(1),
    ]);

    expect(headings()).toEqual(['Run 3 Active', 'Run 2 Interrupted', 'Run 1']);
    for (const field of ['duration', 'per-hour', 'energy', 'expected', 'generated', 'difference']) {
      expect(column(field).slice(0, 2)).withContext(field).toEqual([MISSING, MISSING]);
      expect(column(field)[2]).withContext(field).not.toBe(MISSING);
    }
    close();
  }));

  it('shows one run in one column, and says when there are none', fakeAsync(() => {
    open('/runs/compare');
    answer(backend.expectOne('/api/runs/recent'), [recentRun(1)]);
    expect(headings()).toEqual(['Run 1']);
    expect(column('generated')).toEqual(['36']);

    runMessage(runStatus());
    answer(backend.expectOne('/api/runs/recent'), []);

    expect(element.querySelector('table')).toBeNull();
    expect(clean(element.querySelector('.notice'))).toBe('There are no runs yet. Start one in the simulation view.');
    close();
  }));

  // ---- One run ----

  const value = (field: string) => clean(element.querySelector(`dd[data-field="${field}"]`));

  it('shows a run with its name and parameters, the multipliers in process order', fakeAsync(() => {
    open('/runs/5');

    answer(backend.expectOne('/api/runs/5'), details(5));

    expect(clean(element.querySelector('h1'))).toBe('Run 5');
    expect(clean(element.querySelector('.times'))).toBe(
      `Started ${local('2026-05-06T07:08:09Z')} · ended ${local('2026-05-06T08:23:09Z')} · real duration 1:15:00`,
    );
    expect(value('duration')).toBe('1 d 2 h 30 min (1590 min)');
    expect(value('speed')).toBe('60');
    expect(value('interval')).toBe('3.0 min');
    expect(texts('.multipliers dt')).toEqual([...MACHINES]);
    expect(texts('.multipliers dd')).toEqual(['0.5', '0.8', '1.1', '1.4', '1.7', '2.0']);
    expect(element.querySelector('.run-mark')).toBeNull();
    close();
  }));

  it('shows the results of an ended run below its parameters', fakeAsync(() => {
    open('/runs/5');

    answer(backend.expectOne('/api/runs/5'), details(5));

    expect(element.querySelector('app-run-results')).not.toBeNull();
    expect(element.querySelectorAll('[data-chart]').length).toBe(6);
    expect(element.querySelectorAll('.machines tbody tr').length).toBe(6);
    expect(element.querySelector('.pending')).toBeNull();
    close();
  }));

  it('marks an interrupted run and says why it has no end', fakeAsync(() => {
    open('/runs/5');

    answer(backend.expectOne('/api/runs/5'),
      details(5, { status: 'INTERRUPTED', timeEnded: null, durationMillis: null }));

    expect(clean(element.querySelector('h1'))).toBe('Run 5 Interrupted');
    expect(clean(element.querySelector('.times'))).toBe(`Started ${local('2026-05-06T07:08:09Z')}`);
    expect(clean(element.querySelector('.interrupted'))).toContain('has no end and no results');
    expect(element.querySelector('app-run-results')).toBeNull();
    expect(element.querySelector('.pending')).toBeNull();
    expect(texts('.multipliers dt')).withContext('the parameters are shown').toEqual([...MACHINES]);
    close();
  }));

  it('follows an active run to its end', fakeAsync(() => {
    open('/runs/5');
    runMessage(runStatus({ runId: 5 }));
    const requests = backend.match('/api/runs/5').filter((request) => !request.cancelled);
    answer(requests[requests.length - 1], details(5, { status: 'RUNNING', timeEnded: null, durationMillis: null }));
    expect(clean(element.querySelector('h1'))).toBe('Run 5 Active');
    expect(clean(element.querySelector('.pending'))).toBe('This run is active. Its results appear here when it ends.');
    expect(element.querySelector('app-run-results')).toBeNull();
    expect(texts('.multipliers dt')).toEqual([...MACHINES]);

    runMessage(runStatus({ runId: 5, running: false }));
    answer(backend.expectOne('/api/runs/5'), details(5));

    expect(clean(element.querySelector('h1'))).toBe('Run 5');
    expect(clean(element.querySelector('.times'))).toContain('real duration 1:15:00');
    expect(element.querySelector('.pending')).toBeNull();
    expect(element.querySelectorAll('[data-chart]').length).toBe(6);
    close();
  }));

  for (const id of ['999999', 'abc']) {
    it(`says "Run not found" for /runs/${id}`, fakeAsync(() => {
      open(`/runs/${id}`);

      answer(backend.expectOne(`/api/runs/${id}`), { message: 'Run not found' }, 404);

      expect(clean(element.querySelector('h1'))).toBe('Run not found');
      expect(element.querySelector('.failure')).toBeNull();
      expect(element.querySelector('dl')).toBeNull();
      close();
    }));
  }

  it('does not take a failure to load a run for an unknown run', fakeAsync(() => {
    open('/runs/5');

    answer(backend.expectOne('/api/runs/5'), { message: 'The runs could not be read' }, 500);

    expect(clean(element.querySelector('.failure p'))).toBe('The runs could not be read');
    expect(element.textContent).not.toContain('Run not found');
    element.querySelector<HTMLButtonElement>('.failure button')!.click();
    update();
    answer(backend.expectOne('/api/runs/5'), details(5));
    expect(clean(element.querySelector('h1'))).toBe('Run 5');
    close();
  }));

  it('keeps the address of the comparison apart from that of a run', () => {
    const paths = routes.map((route) => route.path);

    expect(paths.indexOf('runs/compare')).toBeLessThan(paths.indexOf('runs/:id'));
  });
});
