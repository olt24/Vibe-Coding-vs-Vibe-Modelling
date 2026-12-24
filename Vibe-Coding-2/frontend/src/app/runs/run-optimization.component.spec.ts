import { HttpClient, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting, TestRequest } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { activeRunStatus, FakeSocket, fakeSockets } from '../live/fake-socket.testing';
import { LiveConnectionService } from '../live/live-connection.service';
import { RunParameters } from '../live/run.model';
import { MACHINE_NAMES, MachineName } from '../live/twin.model';
import { NotFoundComponent } from '../not-found/not-found.component';
import { UNREACHABLE_MESSAGE } from '../simulation/simulation-api.service';
import { SimulationFormService } from '../simulation/simulation-form.service';
import { RunDetailComponent } from './run-detail.component';
import { OptimizationGoal, StoredRun, Suggestion } from './run-history.model';
import { runResults } from './run-results.testing';

/** Each machine its own multiplier, so that a mix-up would show. */
function multipliers(first: number): Record<MachineName, number> {
  return Object.fromEntries(MACHINE_NAMES.map((name, i) => [name, (first + i) / 10])) as Record<MachineName, number>;
}

const RUN_PARAMETERS: RunParameters = {
  simulationDays: 1,
  simulationHours: 3,
  simulationMinutes: 5,
  speedMultiplier: 7,
  packageGenerationInterval: 3,
  machinePowerMultipliers: multipliers(5),
};

/** As the backend gives it: T and s of the run, other values for each goal. */
function suggestion(goal: OptimizationGoal, interval: number, first: number, predictions: number[]): Suggestion {
  return {
    goal,
    parameters: { ...RUN_PARAMETERS, packageGenerationInterval: interval, machinePowerMultipliers: multipliers(first) },
    predictions: {
      packagesPerHour: predictions[0],
      energyPerHourWh: predictions[1],
      energyPerPackageWh: predictions[2],
    },
  };
}

const ANSWER = {
  suggestions: [
    suggestion('MAX_PACKAGES_PER_HOUR', 1, 8, [58.5, 400.126, 6.8397]),
    suggestion('MIN_ENERGY_PER_HOUR', 4.5, 11, [13, 150, 11.538]),
    suggestion('MIN_ENERGY_PER_PACKAGE', 2.5, 14, [24, 180.4, 7.5167]),
  ],
};

function stored(id: number, changes: Partial<StoredRun> = {}): StoredRun {
  return {
    id,
    name: `Run ${id}`,
    state: 'INTERRUPTED',
    timeStarted: '2026-11-28T10:15:30Z',
    timeEnded: null,
    durationMillis: null,
    parameters: RUN_PARAMETERS,
    results: null,
    ...changes,
  };
}

describe('Parameter suggestions in the run view', () => {
  let sockets: FakeSocket[];
  let http: HttpTestingController;
  let harness: RouterTestingHarness;
  let sent: jasmine.Spy;

  beforeEach(async () => {
    const fake = fakeSockets();
    sockets = fake.sockets;
    TestBed.configureTestingModule({
      providers: [
        fake.provider,
        provideNoopAnimations(),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([
          { path: 'simulation', component: NotFoundComponent },
          { path: 'runs/:id', component: RunDetailComponent },
        ]),
      ],
    });
    http = TestBed.inject(HttpTestingController);
    // Every request that leaves the application, whatever it asks for.
    sent = spyOn(TestBed.inject(HttpClient), 'request').and.callThrough();
    harness = await RouterTestingHarness.create();
  });

  afterEach(() => {
    http.verify();
    TestBed.inject(LiveConnectionService).ngOnDestroy();
  });

  const page = () => harness.fixture.nativeElement as HTMLElement;
  const panel = () => page().querySelector<HTMLElement>('app-run-optimization')!;
  const words = (element: Element | null) => element?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  const text = (selector: string) => words(panel().querySelector(selector));

  function answer(request: TestRequest, body: object | null, status = 200): void {
    request.flush(body, { status, statusText: status === 200 ? 'OK' : 'Error' });
    harness.detectChanges();
  }

  async function open(id: number): Promise<void> {
    await harness.navigateByUrl(`/runs/${id}`);
    harness.detectChanges();
  }

  async function openRun(id = 4): Promise<void> {
    await open(id);
    answer(http.expectOne(`/api/runs/${id}`), stored(id));
  }

  const box = (key: string) => panel().querySelector<HTMLInputElement>(`[data-keep="${key}"] input`)!;
  const ticked = () => ['g', ...MACHINE_NAMES].filter((key) => box(key).checked);
  const button = (selector: string) => panel().querySelector<HTMLButtonElement>(`button.${selector}`)!;

  function click(element: HTMLElement): void {
    element.click();
    harness.detectChanges();
  }

  const request = () => http.expectOne('/api/runs/4/optimize');

  /** Requests suggestions, keeping these values, and answers. */
  function suggest(...keep: string[]): void {
    keep.forEach((key) => click(box(key)));
    click(button('request'));
    answer(request(), ANSWER);
  }

  const goals = () => Array.from(panel().querySelectorAll('mat-radio-button'), words);

  function choose(label: string): void {
    const radio = Array.from(panel().querySelectorAll('mat-radio-button')).find((each) => words(each) === label)!;
    click(radio.querySelector('input')!);
  }

  const chosen = () =>
    Array.from(panel().querySelectorAll('mat-radio-button'))
      .filter((each) => each.querySelector('input')!.checked)
      .map(words);

  const rows = () =>
    Array.from(panel().querySelectorAll('table.suggested tbody tr'), (row) => Array.from(row.children, words));

  const predictions = () => Array.from(panel().querySelectorAll('dl.predictions dd'), words);

  it('offers to keep g and each m, none at first, and asks for nothing by itself', async () => {
    await openRun();

    expect(Array.from(panel().querySelectorAll('mat-checkbox'), words)).toEqual([
      'Package generation interval g',
      ...MACHINE_NAMES.map((name) => `m of ${name}`),
    ]);
    expect(ticked()).toEqual([]);
    expect(button('request').disabled).toBeFalse();
    expect(goals()).toEqual([]);
    expect(sent).toHaveBeenCalledTimes(1);
  });

  for (const state of ['ACTIVE', 'INTERRUPTED', 'ENDED'] as const) {
    it(`gives suggestions in the view of a run that is ${state}`, async () => {
      await open(4);
      const ended = state === 'ENDED';
      answer(http.expectOne('/api/runs/4'), stored(4, { state, results: ended ? runResults() : null }));

      suggest();

      expect(rows().length).toBe(7);
    });
  }

  it('sends what is ticked, also nothing, and unticked again', async () => {
    await openRun();

    click(button('request'));
    const first = request();
    expect(first.request.method).toBe('POST');
    expect(first.request.body).toEqual({ fixG: false, fixedMachines: [] });
    answer(first, ANSWER);

    ['HighBay01', 'g', 'VacuumGripper02', 'ConveyorBelt01', 'ConveyorBelt01'].forEach((key) => click(box(key)));
    click(button('request'));
    const second = request();
    expect(second.request.body).toEqual({ fixG: true, fixedMachines: ['VacuumGripper02', 'HighBay01'] });
    answer(second, ANSWER);
  });

  it('says that it computes and takes no other request meanwhile', async () => {
    await openRun();

    click(button('request'));

    expect(text('[role="status"]')).toBe('Computing suggestions…');
    expect(button('request').disabled).toBeTrue();
    click(button('request'));
    answer(request(), ANSWER);
    expect(text('[role="status"]')).toBe('');
    expect(button('request').disabled).toBeFalse();
  });

  it('shows why a request failed instead of suggestions, and can be asked again', async () => {
    await openRun();
    suggest();
    expect(goals().length).toBe(3);

    click(button('request'));
    expect(goals()).withContext('the earlier answer is gone').toEqual([]);
    answer(request(), { message: 'Run not found' }, 404);

    expect(text('[role="alert"]')).toBe('No suggestions: Run not found');
    expect(goals()).toEqual([]);
    expect(button('request').disabled).toBeFalse();

    click(button('request'));
    expect(panel().querySelector('[role="alert"]')).toBeNull();
    request().error(new ProgressEvent('error'));
    harness.detectChanges();
    expect(text('[role="alert"]')).toBe(`No suggestions: ${UNREACHABLE_MESSAGE}`);

    suggest();
    expect(panel().querySelector('[role="alert"]')).toBeNull();
    expect(goals().length).toBe(3);
  });

  it('lists for the selected goal the current and the suggested value of each parameter, and its predictions',
    async () => {
      await openRun();

      suggest();

      expect(goals()).toEqual(['Most packages per hour', 'Least energy per hour', 'Least energy per package']);
      expect(chosen()).toEqual(['Most packages per hour']);
      expect(Array.from(panel().querySelectorAll('table.suggested thead th'), words))
        .toEqual(['Parameter', 'This run', 'Suggested']);
      expect(rows()).toEqual([
        ['Package generation interval g', '3.0', '1.0'],
        ['m of SortingLine01', '0.5', '0.8'],
        ['m of VacuumGripper02', '0.6', '0.9'],
        ['m of ConveyorBelt01', '0.7', '1.0'],
        ['m of VacuumGripper01', '0.8', '1.1'],
        ['m of MultiProcessing01', '0.9', '1.2'],
        ['m of HighBay01', '1.0', '1.3'],
      ]);
      expect(predictions()).toEqual(['58.50', '400.13 Wh', '6.84 Wh']);
      expect(text('.kept')).toBe("Kept at this run's value: none.");
      expect(text('.basis')).toContain('counts as no packages and no energy');
    });

  it('switches the goal without any HTTP request', async () => {
    await openRun();
    suggest();
    sent.calls.reset();

    choose('Least energy per hour');
    expect(chosen()).toEqual(['Least energy per hour']);
    expect(rows().map((row) => row[2])).toEqual(['4.5', '1.1', '1.2', '1.3', '1.4', '1.5', '1.6']);
    expect(predictions()).toEqual(['13.00', '150.00 Wh', '11.54 Wh']);

    choose('Least energy per package');
    expect(rows().map((row) => row[2])).toEqual(['2.5', '1.4', '1.5', '1.6', '1.7', '1.8', '1.9']);
    expect(predictions()).toEqual(['24.00', '180.40 Wh', '7.52 Wh']);

    choose('Most packages per hour');
    expect(rows()[0]).toEqual(['Package generation interval g', '3.0', '1.0']);
    expect(rows().map((row) => row[1])).toEqual(['3.0', '0.5', '0.6', '0.7', '0.8', '0.9', '1.0']);

    expect(sent).not.toHaveBeenCalled();
    http.expectNone(() => true);
  });

  it('does not list what was kept, whatever is ticked afterwards', async () => {
    await openRun();
    suggest('g', 'ConveyorBelt01');

    const listed = ['SortingLine01', 'VacuumGripper02', 'VacuumGripper01', 'MultiProcessing01', 'HighBay01']
      .map((name) => `m of ${name}`);
    expect(rows().map((row) => row[0])).toEqual(listed);
    expect(text('.kept')).toBe("Kept at this run's value: g, m of ConveyorBelt01.");

    // Unticks the two and ticks another: that is for the next request only.
    ['g', 'ConveyorBelt01', 'HighBay01'].forEach((key) => click(box(key)));
    choose('Least energy per hour');

    expect(rows().map((row) => row[0])).toEqual(listed);
    expect(text('.kept')).toBe("Kept at this run's value: g, m of ConveyorBelt01.");
  });

  it('says that there is no value to compare if all were kept, and still predicts', async () => {
    await openRun();

    suggest('g', ...MACHINE_NAMES);

    expect(panel().querySelector('table')).toBeNull();
    expect(text('.all-kept')).toBe('g and all multipliers were kept, so there is no value to compare.');
    expect(predictions()).toEqual(['58.50', '400.13 Wh', '6.84 Wh']);
    expect(button('use')).not.toBeNull();
  });

  it('keeps boxes, suggestions and the goal while the view reloads its run', async () => {
    await openRun();
    suggest('g');
    choose('Least energy per hour');
    click(box('HighBay01'));

    sockets.at(-1)!.send('runEnded', { runId: 9 });
    harness.detectChanges();
    answer(http.expectOne('/api/runs/4'), stored(4, { state: 'INTERRUPTED' }));

    expect(chosen()).toEqual(['Least energy per hour']);
    expect(ticked()).toEqual(['g', 'HighBay01']);
    expect(rows().length).toBe(6);

    // Also when a reload fails, as the view keeps showing the run.
    sockets.at(-1)!.send('runEnded', { runId: 10 });
    harness.detectChanges();
    answer(http.expectOne('/api/runs/4'), null, 500);
    expect(chosen()).toEqual(['Least energy per hour']);
    expect(rows().length).toBe(6);
  });

  it('starts afresh for another run, and gives up a request of the earlier one', async () => {
    await openRun();
    suggest('g');
    choose('Least energy per hour');

    await openRun(5);

    expect(ticked()).toEqual([]);
    expect(goals()).toEqual([]);
    expect(panel().querySelector('table')).toBeNull();

    click(box('HighBay01'));
    click(button('request'));
    const underWay = http.expectOne('/api/runs/5/optimize');
    await openRun(4);

    expect(underWay.cancelled).toBeTrue();
    expect(ticked()).toEqual([]);
    expect(text('[role="status"]')).toBe('');
    expect(button('request').disabled).toBeFalse();
    suggest();
    expect(chosen()).toEqual(['Most packages per hour']);
  });

  it('copies the whole selected suggestion into the simulation form and goes there, starting nothing', async () => {
    const form = TestBed.inject(SimulationFormService);
    form.form.controls.speedMultiplier.setValue(999);
    await openRun();
    suggest('g');
    choose('Least energy per package');
    sent.calls.reset();

    click(button('use'));
    await harness.fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/simulation');
    expect(form.parameters()).toEqual(ANSWER.suggestions[2].parameters);
    expect(form.parameters()).not.toEqual(activeRunStatus().parameters);
    expect(sent).not.toHaveBeenCalled();
    http.expectNone(() => true);
  });
});
