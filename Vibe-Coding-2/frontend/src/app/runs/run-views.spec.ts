import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting, TestRequest } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { activeRunStatus, FakeSocket, fakeSockets } from '../live/fake-socket.testing';
import { LiveConnectionService } from '../live/live-connection.service';
import { MACHINE_NAMES } from '../live/twin.model';
import { RunComparisonComponent } from './run-comparison.component';
import { RunDetailComponent } from './run-detail.component';
import { RecentRun, RunPage, RunSummary, StoredRun } from './run-history.model';
import { RunListComponent } from './run-list.component';
import { runResults } from './run-results.testing';

/** A time as the browser, in whatever time zone it is, would show it. */
function local(time: string): string {
  const at = new Date(time);
  const two = (value: number) => String(value).padStart(2, '0');
  return `${at.getFullYear()}-${two(at.getMonth() + 1)}-${two(at.getDate())} `
    + `${two(at.getHours())}:${two(at.getMinutes())}:${two(at.getSeconds())}`;
}

const STARTED = '2026-11-28T10:15:30Z';
const ENDED = '2026-11-28T11:30:30Z';

function summary(id: number, changes: Partial<RunSummary> = {}): RunSummary {
  return {
    id,
    name: `Run ${id}`,
    state: 'ENDED',
    timeStarted: STARTED,
    durationMillis: 4_500_000,
    speedMultiplier: 2,
    packageGenerationInterval: 1,
    changedMultipliers: 0,
    ...changes,
  };
}

/** A page of so many stored runs, as the backend would give it. */
function runPage(total: number, page = 0): RunPage {
  const newest = total - page * 50;
  return {
    total,
    page,
    size: 50,
    runs: Array.from({ length: Math.max(0, Math.min(50, newest)) }, (_, i) => summary(newest - i)),
  };
}

function recent(id: number, changes: Partial<RecentRun> = {}): RecentRun {
  return {
    id,
    name: `Run ${id}`,
    state: 'ENDED',
    timeStarted: STARTED,
    durationMillis: 4_500_000,
    packagesPerHour: 34.4,
    totalEnergyWh: 731.0987,
    expectedPackages: 150,
    generatedPackages: 86,
    differencePercent: -42.666666666666664,
    ...changes,
  };
}

const UNFINISHED: Partial<RecentRun> = {
  durationMillis: null,
  packagesPerHour: null,
  totalEnergyWh: null,
  expectedPackages: null,
  generatedPackages: null,
  differencePercent: null,
};

function stored(id: number, changes: Partial<StoredRun> = {}): StoredRun {
  return {
    id,
    name: `Run ${id}`,
    state: 'ENDED',
    timeStarted: STARTED,
    timeEnded: ENDED,
    durationMillis: 4_500_000,
    parameters: {
      ...activeRunStatus().parameters,
      simulationDays: 1,
      speedMultiplier: 20,
      packageGenerationInterval: 2.5,
      machinePowerMultipliers: { ...activeRunStatus().parameters.machinePowerMultipliers, VacuumGripper01: 0.5 },
    },
    // Only a run that has ended has results.
    results: (changes.state ?? 'ENDED') === 'ENDED' ? runResults() : null,
    ...changes,
  };
}

describe('Views of the stored runs', () => {
  let sockets: FakeSocket[];
  let http: HttpTestingController;
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    const fake = fakeSockets();
    sockets = fake.sockets;
    TestBed.configureTestingModule({
      providers: [
        fake.provider,
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([
          { path: 'runs', component: RunListComponent },
          { path: 'runs/compare', component: RunComparisonComponent },
          { path: 'runs/:id', component: RunDetailComponent },
        ]),
      ],
    });
    http = TestBed.inject(HttpTestingController);
    harness = await RouterTestingHarness.create();
  });

  afterEach(() => {
    http.verify();
    TestBed.inject(LiveConnectionService).ngOnDestroy();
  });

  const page = () => harness.fixture.nativeElement as HTMLElement;
  const words = (element: Element | null) => element?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  const all = (selector: string) => Array.from(page().querySelectorAll(selector), words);

  function answer(request: TestRequest, body: object | null, status = 200): void {
    request.flush(body, { status, statusText: status === 200 ? 'OK' : 'Error' });
    harness.detectChanges();
  }

  async function open(url: string): Promise<void> {
    await harness.navigateByUrl(url);
    harness.detectChanges();
  }

  /** The news over the live connection that a run has ended. */
  function runEnded(runId: number): void {
    sockets.at(-1)!.send('runEnded', { runId });
    harness.detectChanges();
  }

  const listRequest = (index: number) => http.expectOne(`/api/runs?page=${index}&size=50`);

  describe('run list', () => {
    it('shows for each run its name, start, duration and parameter summary, and links to it', async () => {
      await open('/runs');
      expect(words(page())).toContain('Loading the runs…');

      answer(listRequest(0), {
        total: 3,
        page: 0,
        size: 50,
        runs: [
          summary(3, { state: 'ACTIVE', durationMillis: null }),
          summary(2, { state: 'INTERRUPTED', durationMillis: null, speedMultiplier: 500 }),
          summary(1, { durationMillis: 61_499, packageGenerationInterval: 2.5, changedMultipliers: 4 }),
        ],
      });

      expect(all('thead th'))
        .toEqual(['Name', 'Started', 'Real duration', 's', 'g', 'Machines with m ≠ 1.0']);
      expect(Array.from(page().querySelectorAll('tbody tr'), (row) => Array.from(row.children, words))).toEqual([
        ['Run 3 active', local(STARTED), '—', '2', '1.0', '0'],
        ['Run 2 interrupted', local(STARTED), '—', '500', '1.0', '0'],
        ['Run 1', local(STARTED), '0:01:01', '2', '2.5', '4'],
      ]);
      expect(Array.from(page().querySelectorAll('tbody a'), (a) => a.getAttribute('href')))
        .toEqual(['/runs/3', '/runs/2', '/runs/1']);
      expect(words(page().querySelector('.total'))).toBe('3 runs, newest first.');
      expect(page().querySelector('.pager')).withContext('one page needs no pager').toBeNull();
      expect(page().querySelector('a[href="/runs/compare"]')).not.toBeNull();
    });

    it('goes through pages of 50 that are part of the address', async () => {
      await open('/runs');
      answer(listRequest(0), runPage(60));
      expect(all('tbody tr').length).toBe(50);
      expect(words(page().querySelector('.position'))).toBe('Page 1 of 2');
      expect(page().querySelector<HTMLButtonElement>('button.newer')!.disabled).toBeTrue();
      const older = page().querySelector<HTMLAnchorElement>('a.older')!;
      expect(older.getAttribute('href')).toBe('/runs?page=2');

      await harness.fixture.ngZone!.run(async () => older.click());
      await harness.fixture.whenStable();
      harness.detectChanges();

      expect(TestBed.inject(Router).url).toBe('/runs?page=2');
      answer(listRequest(1), runPage(60, 1));
      expect(all('tbody tr').length).toBe(10);
      expect(page().querySelector('tbody tr')!.getAttribute('data-run')).toBe('10');
      expect(words(page().querySelector('.position'))).toBe('Page 2 of 2');
      expect(page().querySelector<HTMLButtonElement>('button.older')!.disabled).toBeTrue();
      expect(page().querySelector('a.newer')!.getAttribute('href')).toBe('/runs?page=1');
    });

    it('opens the page of its address, and the first for what is no page', async () => {
      await open('/runs?page=3');
      answer(listRequest(2), runPage(120, 2));
      expect(words(page().querySelector('.position'))).toBe('Page 3 of 3');

      await open('/runs?page=abc');
      answer(listRequest(0), runPage(120));
      expect(words(page().querySelector('.position'))).toBe('Page 1 of 3');
    });

    it('says that a page beyond the last holds no run', async () => {
      await open('/runs?page=9');

      answer(listRequest(8), { total: 60, page: 8, size: 50, runs: [] });

      expect(words(page().querySelector('.beyond'))).toBe('This page holds no run. Go to the first page.');
      expect(page().querySelector('table')).toBeNull();
    });

    it('says that no run is stored, with a link to start one', async () => {
      await open('/runs');

      answer(listRequest(0), runPage(0));

      expect(words(page().querySelector('.empty'))).toContain('No run is stored yet.');
      expect(page().querySelector('.empty a')!.getAttribute('href')).toBe('/simulation');
      expect(page().querySelector('table')).toBeNull();
    });

    it('loads again when a run starts or ends', async () => {
      await open('/runs');
      answer(listRequest(0), runPage(1));

      sockets[0].send('run', activeRunStatus({ runId: 2 }));
      answer(listRequest(0), runPage(2));
      expect(all('tbody tr').length).toBe(2);

      runEnded(2);
      answer(listRequest(0), runPage(2));
    });

    it('says when loading failed, keeps what it has, and tries again', async () => {
      await open('/runs');
      answer(listRequest(0), null, 500);
      expect(words(page().querySelector('[role="alert"]'))).toContain('The runs could not be loaded.');
      expect(words(page())).not.toContain('Loading');

      page().querySelector<HTMLButtonElement>('[role="alert"] button')!.click();
      answer(listRequest(0), runPage(2));
      expect(page().querySelector('[role="alert"]')).toBeNull();

      runEnded(3);
      listRequest(0).error(new ProgressEvent('error'));
      harness.detectChanges();
      expect(page().querySelector('[role="alert"]')).not.toBeNull();
      expect(all('tbody tr').length).toBe(2);
    });
  });

  describe('comparison', () => {
    const request = () => http.expectOne('/api/runs/recent');
    const row = (key: string) => Array.from(page().querySelectorAll(`tr[data-row="${key}"] td`), words);
    const columns = () => all('thead th');

    it('shows the three newest runs side by side with everything compared', async () => {
      await open('/runs/compare');

      answer(request(), [
        recent(9),
        recent(8, { generatedPackages: 153, differencePercent: 2, packagesPerHour: 61.2 }),
        recent(7, { generatedPackages: 150, differencePercent: 0 }),
      ]);

      expect(columns()).toEqual(['Run 9', 'Run 8', 'Run 7']);
      expect(all('tbody th')).toEqual(['Start date', 'Real duration', 'Packages per hour', 'Total energy (Wh)',
        'Expected packages', 'Generated packages', 'Generated against expected']);
      expect(row('started')).toEqual([local(STARTED), local(STARTED), local(STARTED)]);
      expect(row('duration')).toEqual(['1:15:00', '1:15:00', '1:15:00']);
      expect(row('per-hour')).toEqual(['34.40', '61.20', '34.40']);
      expect(row('energy')).toEqual(['731.10', '731.10', '731.10']);
      expect(row('expected')).toEqual(['150', '150', '150']);
      expect(row('generated')).toEqual(['86', '153', '150']);
      expect(row('difference')).toEqual(['-42.67 %', '+2.00 %', '0.00 %']);
      expect(page().querySelector('thead a')!.getAttribute('href')).toBe('/runs/9');
      expect(page().querySelector('.few')).toBeNull();
    });

    it('gives no sign to what rounds to nothing', async () => {
      await open('/runs/compare');

      answer(request(), [recent(1, { differencePercent: -0.001 }), recent(2, { differencePercent: 0.004 }),
        recent(3, { differencePercent: 0.006 })]);

      expect(row('difference')).toEqual(['0.00 %', '0.00 %', '+0.01 %']);
    });

    it('marks active and interrupted runs and shows "—" for what they do not have', async () => {
      await open('/runs/compare');

      answer(request(), [recent(3, { ...UNFINISHED, state: 'ACTIVE' }),
        recent(2, { ...UNFINISHED, state: 'INTERRUPTED' }), recent(1)]);

      expect(columns()).toEqual(['Run 3 active', 'Run 2 interrupted', 'Run 1']);
      for (const key of ['duration', 'per-hour', 'energy', 'expected', 'generated', 'difference']) {
        expect(row(key).slice(0, 2)).withContext(key).toEqual(['—', '—']);
      }
      expect(row('started')[0]).toBe(local(STARTED));
    });

    it('shows fewer than three runs and says how many there are, or that there is none', async () => {
      await open('/runs/compare');
      answer(request(), []);
      expect(words(page().querySelector('.empty'))).toContain('No run is stored yet.');
      expect(page().querySelector('table')).toBeNull();

      runEnded(1);
      answer(request(), [recent(1)]);
      expect(columns()).toEqual(['Run 1']);
      expect(words(page().querySelector('.few'))).toBe('Only 1 run is stored.');

      runEnded(2);
      answer(request(), [recent(2), recent(1)]);
      expect(columns()).toEqual(['Run 2', 'Run 1']);
      expect(words(page().querySelector('.few'))).toBe('Only 2 runs are stored.');
    });

    it('says when loading failed', async () => {
      await open('/runs/compare');

      answer(request(), null, 500);

      expect(words(page().querySelector('[role="alert"]'))).toContain('The runs could not be loaded.');
    });
  });

  describe('run view', () => {
    it('shows the name and the stored parameters of the run at its address', async () => {
      await open('/runs/4');

      answer(http.expectOne('/api/runs/4'), stored(4));

      expect(words(page().querySelector('h1'))).toBe('Run 4');
      expect(words(page().querySelector('.started'))).toBe(local(STARTED));
      expect(words(page().querySelector('.ended'))).toBe(local(ENDED));
      expect(words(page().querySelector('.duration'))).toBe('1:15:00');
      expect(words(page().querySelector('.length'))).toBe('1 d 2 h 30 min (T = 1590 min)');
      expect(words(page().querySelector('.speed'))).toBe('20');
      expect(words(page().querySelector('.interval'))).toBe('2.5');
      expect(MACHINE_NAMES.map((name) => words(page().querySelector(`dl.parameters dd[data-machine="${name}"]`))))
        .toEqual(['1.0', '1.0', '1.0', '0.5', '1.0', '1.0']);
      expect(page().querySelector('a[href="/runs"]')).not.toBeNull();
    });

    it('shows the results of an ended run, with the energy charted by its duration', async () => {
      await open('/runs/4');

      answer(http.expectOne('/api/runs/4'), stored(4));

      expect(words(page().querySelector('[data-result="completed"]'))).toBe('33');
      expect(page().querySelectorAll('table.machines tbody tr').length).toBe(6);
      expect(page().querySelectorAll('figure[data-chart]').length).toBe(6);
      // T is 1 590 min.
      expect(words(page().querySelector('[data-chart="energy-over-time"] figcaption')))
        .toBe('Total energy used in each simulated hour');
      expect(page().querySelector('.pending, .no-results')).toBeNull();
    });

    it('says that an interrupted run has no results, and shows none', async () => {
      await open('/runs/4');

      answer(http.expectOne('/api/runs/4'),
        stored(4, { state: 'INTERRUPTED', timeEnded: null, durationMillis: null }));

      expect(words(page().querySelector('.no-results'))).toContain('This run has no results');
      expect(page().querySelector('app-run-results, table, figure, .pending')).toBeNull();
      expect(words(page().querySelector('.speed'))).toBe('20');
    });

    it('marks a run without an end and loads again when it ends', async () => {
      await open('/runs/4');
      answer(http.expectOne('/api/runs/4'), stored(4, { state: 'ACTIVE', timeEnded: null, durationMillis: null }));
      expect(words(page().querySelector('h1'))).toBe('Run 4 active');
      expect(words(page().querySelector('.ended'))).toBe('—');
      expect(words(page().querySelector('.duration'))).toBe('—');
      expect(words(page().querySelector('.pending')))
        .toBe('This run is still going on. Its results appear here when it ends.');
      expect(page().querySelector('app-run-results, table, figure')).toBeNull();
      expect(words(page().querySelector('.speed'))).toBe('20');

      runEnded(4);
      answer(http.expectOne('/api/runs/4'), stored(4));

      expect(words(page().querySelector('h1'))).toBe('Run 4');
      expect(page().querySelector('.pending')).toBeNull();
      expect(page().querySelectorAll('figure[data-chart]').length).toBe(6);
      expect(page().querySelectorAll('table.machines tbody tr').length).toBe(6);
    });

    it('says "Run not found" for an unknown run, and shows nothing of the run before it', async () => {
      await open('/runs/4');
      answer(http.expectOne('/api/runs/4'), stored(4));

      await open('/runs/abc');
      expect(page().querySelector('dl')).withContext('not the parameters of run 4').toBeNull();
      answer(http.expectOne('/api/runs/abc'), { message: 'Run not found' }, 404);

      expect(words(page().querySelector('h1'))).toBe('Run not found');
      expect(page().querySelector('dl')).toBeNull();
      expect(page().querySelector('[role="alert"]')).toBeNull();
      expect(page().querySelector('a[href="/runs"]')).not.toBeNull();
    });

    it('says when loading failed, which is not that the run is missing', async () => {
      await open('/runs/4');

      answer(http.expectOne('/api/runs/4'), null, 500);

      expect(page().querySelector('[role="alert"]')).not.toBeNull();
      expect(words(page().querySelector('h1'))).toBe('Run');
    });
  });
});
