import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, TestRequest, provideHttpClientTesting } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { discardPeriodicTasks, fakeAsync, flush, TestBed, tick } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { PLOTLY_LOADER } from '../charts/plotly-loader';
import { FakeSockets } from '../live/fake-socket.spec';
import { LiveConnection, SOCKET_FACTORY } from '../live/live-connection.service';
import { MACHINES, RunParameters } from '../live/live.model';
import { runStatus } from '../simulation/run-status.spec';
import { SimulationFormService } from '../simulation/simulation-form.service';
import { RunViewComponent } from './run-view.component';
import { details } from './runs-fixtures.spec';
import { Goal, Optimization, Suggestion } from './runs.model';

/** Stands for the simulation view: only the way there is tested here. */
@Component({ standalone: true, template: '' })
class SimulationStandInComponent {}

/** The parameters of the fixture's run: 1 d 2 h 30 min, s 60, g 3.0, multipliers 0.5, 0.8, 1.1, 1.4, 1.7, 2.0. */
const RUN = details(5).parameters;

/** A suggestion with g and every multiplier of its own, and these predictions. */
function suggestion(goal: Goal, interval: number, multiplier: number, predictions: number[]): Suggestion {
  return {
    goal,
    parameters: {
      ...RUN,
      packageGenerationInterval: interval,
      machinePowerMultipliers: Object.fromEntries(MACHINES.map((machine) => [machine, multiplier])),
    },
    predictions: {
      packagesPerHour: predictions[0],
      energyPerHourWh: predictions[1],
      energyPerPackageWh: predictions[2],
    },
  };
}

function optimization(): Optimization {
  return {
    suggestions: [
      suggestion('MAX_PACKAGES_PER_HOUR', 1, 1.9, [48.004, 400.126, 8.3354]),
      suggestion('MIN_ENERGY_PER_HOUR', 5, 0.6, [11, 199, 18.0909]),
      suggestion('MIN_ENERGY_PER_PACKAGE', 2.4, 1.3, [25, 210.5, 8.42]),
    ],
  };
}

describe('parameter suggestions in the view of a run', () => {
  let sockets: FakeSockets;
  let backend: HttpTestingController;
  let harness: RouterTestingHarness;
  let element: HTMLElement;

  beforeEach(() => {
    sockets = new FakeSockets();
    TestBed.configureTestingModule({
      imports: [NoopAnimationsModule],
      providers: [
        provideRouter([
          { path: 'runs/:id', component: RunViewComponent },
          { path: 'simulation', component: SimulationStandInComponent },
        ]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: SOCKET_FACTORY, useValue: sockets.factory },
        {
          provide: PLOTLY_LOADER,
          useValue: () => Promise.resolve({ react: () => Promise.resolve(undefined), purge: () => undefined }),
        },
      ],
    });
    backend = TestBed.inject(HttpTestingController);
  });

  function update(): void {
    tick();
    harness.detectChanges();
  }

  function answer(request: TestRequest, body: object, status = 200): void {
    request.flush(body, { status, statusText: status === 200 ? 'OK' : 'Error' });
    update();
  }

  /** Must run inside fakeAsync. Opens run 5 and answers the view's own request. */
  function open(run = details(5)): void {
    RouterTestingHarness.create().then((created) => (harness = created));
    tick();
    harness.navigateByUrl('/runs/5');
    update();
    element = harness.routeNativeElement!;
    answer(backend.expectOne('/api/runs/5'), run);
  }

  function close(): void {
    backend.verify();
    TestBed.inject(LiveConnection).ngOnDestroy();
    flush();
    discardPeriodicTasks();
  }

  const clean = (node: Element | null | undefined) => node?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  const one = <T extends Element = HTMLElement>(selector: string) => element.querySelector<T & HTMLElement>(selector)!;
  const all = (selector: string) => Array.from(element.querySelectorAll<HTMLElement>(selector));
  const panel = () => one('app-run-optimization');
  const button = () => one<HTMLButtonElement>('button.request');
  const box = (key: string) => one<HTMLInputElement>(`mat-checkbox[data-keep="${key}"] input`);
  const radio = (goal: Goal) => one<HTMLInputElement>(`mat-radio-button[data-goal="${goal}"] input`);
  const optimizeRequest = () => backend.expectOne('/api/runs/5/optimize');
  const rows = () => all('.suggestion tbody tr').map((row) => Array.from(row.children).map(clean));
  const listed = () => all('.suggestion tbody tr').map((row) => row.getAttribute('data-parameter'));
  const predictions = () => all('[data-prediction]').map(clean);

  function click(target: HTMLElement): void {
    target.click();
    update();
  }

  /** Ticks the given values, requests and answers. */
  function suggest(kept: string[] = [], response: Optimization = optimization()): void {
    kept.forEach((key) => click(box(key)));
    click(button());
    answer(optimizeRequest(), response);
  }

  // ---- Requesting ----

  it('offers g and the six machines to keep, none ticked, and keeps nothing then', fakeAsync(() => {
    open();

    expect(all('mat-checkbox').map(clean)).toEqual(['Package interval g', ...MACHINES]);
    expect(all('mat-checkbox input').every((input) => !(input as HTMLInputElement).checked)).toBeTrue();
    expect(element.querySelector('.suggestion')).toBeNull();

    click(button());
    const request = optimizeRequest();
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ fixG: false, fixedMachines: [] });
    answer(request, optimization());
    close();
  }));

  it('sends exactly the ticked values, the machines in process order', fakeAsync(() => {
    open();
    for (const key of ['HighBay01', 'g', 'ConveyorBelt01', 'VacuumGripper02', 'ConveyorBelt01']) {
      click(box(key));
    }

    click(button());

    const request = optimizeRequest();
    // ConveyorBelt01 was ticked and then unticked.
    expect(request.request.body).toEqual({ fixG: true, fixedMachines: ['VacuumGripper02', 'HighBay01'] });
    answer(request, optimization());
    close();
  }));

  it('says that it computes, and sends no second request meanwhile', fakeAsync(() => {
    open();
    expect(element.querySelector('.computing')).toBeNull();

    click(button());

    expect(clean(one('.computing'))).toBe('Computing suggestions…');
    expect(button().disabled).toBeTrue();
    button().dispatchEvent(new MouseEvent('click'));
    update();
    const request = optimizeRequest();
    answer(request, optimization());
    expect(element.querySelector('.computing')).toBeNull();
    expect(button().disabled).toBeFalse();
    close();
  }));

  it('says why a request failed, keeps the earlier suggestions and can try again', fakeAsync(() => {
    open();
    suggest(['g']);
    const before = rows();

    click(button());
    answer(optimizeRequest(), { message: 'The suggestions could not be computed' }, 500);

    expect(clean(one('.failed'))).toBe('The suggestions could not be computed');
    expect(one('.failed').getAttribute('role')).toBe('alert');
    expect(rows()).toEqual(before);
    expect(button().disabled).toBeFalse();

    click(button());
    expect(element.querySelector('.failed')).withContext('gone while trying again').toBeNull();
    optimizeRequest().error(new ProgressEvent('error'), { status: 0 });
    update();
    expect(clean(one('.failed'))).toBe('The backend could not be reached.');

    suggest();
    expect(element.querySelector('.failed')).toBeNull();
    close();
  }));

  // ---- Goals and values ----

  it('shows the first goal at first: the run\'s value and the suggested one of every parameter', fakeAsync(() => {
    open();

    suggest();

    expect(all('mat-radio-button').map(clean)).toEqual([
      'Most packages per hour', 'Least energy per hour', 'Least energy per package',
    ]);
    expect(radio('MAX_PACKAGES_PER_HOUR').checked).toBeTrue();
    expect(rows()).toEqual([
      ['Package interval g (min)', '3.0', '1.0'],
      ['SortingLine01', '0.5', '1.9'],
      ['VacuumGripper02', '0.8', '1.9'],
      ['ConveyorBelt01', '1.1', '1.9'],
      ['VacuumGripper01', '1.4', '1.9'],
      ['MultiProcessing01', '1.7', '1.9'],
      ['HighBay01', '2.0', '1.9'],
    ]);
    expect(predictions()).toEqual(['48.00', '400.13', '8.34']);
    // Neither T nor the speed can be changed by a suggestion.
    expect(clean(one('.suggestion table'))).not.toContain('60');
    close();
  }));

  /** SRS OPT-4: switching the goal starts no new computation. */
  it('switches between the goals without any request', fakeAsync(() => {
    open();
    suggest();

    for (const [goal, interval, multiplier, perHour] of [
      ['MIN_ENERGY_PER_HOUR', '5.0', '0.6', '11.00'],
      ['MIN_ENERGY_PER_PACKAGE', '2.4', '1.3', '25.00'],
      ['MAX_PACKAGES_PER_HOUR', '1.0', '1.9', '48.00'],
    ] as const) {
      click(radio(goal));

      expect(one('.suggestion').getAttribute('data-shown')).toBe(goal);
      expect(rows()[0][2]).toBe(interval);
      expect(rows()[6][2]).toBe(multiplier);
      expect(predictions()[0]).toBe(perHour);
      backend.expectNone(() => true);
    }
    close();
  }));

  it('keeps the chosen goal when new suggestions arrive', fakeAsync(() => {
    open();
    suggest();
    click(radio('MIN_ENERGY_PER_PACKAGE'));

    suggest();

    expect(radio('MIN_ENERGY_PER_PACKAGE').checked).toBeTrue();
    expect(rows()[0][2]).toBe('2.4');
    close();
  }));

  it('does not list the values that were kept, for any goal', fakeAsync(() => {
    open();

    suggest(['g', 'VacuumGripper01']);

    const free = MACHINES.filter((machine) => machine !== 'VacuumGripper01');
    for (const goal of ['MIN_ENERGY_PER_HOUR', 'MIN_ENERGY_PER_PACKAGE', 'MAX_PACKAGES_PER_HOUR'] as const) {
      click(radio(goal));
      expect(listed()).toEqual(free);
    }
    close();
  }));

  it('lists what the request kept, whatever is ticked since or while it was on its way', fakeAsync(() => {
    open();
    click(box('SortingLine01'));
    click(button());
    // Ticked while the answer is on its way: it was not part of the request.
    click(box('g'));
    answer(optimizeRequest(), optimization());
    const expected = ['g', ...MACHINES.slice(1)];
    expect(listed()).toEqual(expected);

    click(box('SortingLine01'));
    click(box('HighBay01'));

    expect(listed()).toEqual(expected);
    close();
  }));

  it('lists nothing and says so when everything was kept', fakeAsync(() => {
    open();

    suggest(['g', ...MACHINES]);

    expect(element.querySelector('.suggestion table')).toBeNull();
    expect(clean(one('.all-kept'))).toBe('Every parameter was kept, so there is nothing to change.');
    expect(predictions().length).toBe(3);
    close();
  }));

  it('warns about a suggestion that is predicted to make no packages, and only about that one', fakeAsync(() => {
    open();
    const response = optimization();
    response.suggestions[1] = suggestion('MIN_ENERGY_PER_HOUR', 5, 0.6, [0, 0, 0]);
    suggest([], response);
    expect(element.querySelector('.no-packages')).toBeNull();

    click(radio('MIN_ENERGY_PER_HOUR'));

    expect(clean(one('.no-packages'))).toContain('No packages are predicted');
    expect(predictions()).toEqual(['0.00', '0.00', '0.00']);
    click(radio('MIN_ENERGY_PER_PACKAGE'));
    expect(element.querySelector('.no-packages')).toBeNull();
    close();
  }));

  // ---- Using a suggestion ----

  it('puts the shown suggestion into the simulation form and opens it, starting nothing', fakeAsync(() => {
    open();
    suggest(['g']);
    click(radio('MIN_ENERGY_PER_HOUR'));

    click(one('button.use'));
    update();

    expect(TestBed.inject(Router).url).toBe('/simulation');
    const form = TestBed.inject(SimulationFormService);
    const expected: RunParameters = optimization().suggestions[1].parameters;
    expect(form.parameters()).toEqual(expected);
    expect(form.form.valid).toBeTrue();
    // No start and nothing else: close() verifies that no request is open.
    close();
  }));

  // ---- Where the panel is, and what it keeps ----

  for (const status of ['ENDED', 'RUNNING', 'INTERRUPTED'] as const) {
    it(`is there for a run with the state ${status}`, fakeAsync(() => {
      open(details(5, status === 'ENDED' ? {} : { status, timeEnded: null, durationMillis: null }));

      expect(button().disabled).toBeFalse();
      expect(all('mat-checkbox').length).toBe(7);
      close();
    }));
  }

  it('is not there for an unknown run', fakeAsync(() => {
    RouterTestingHarness.create().then((created) => (harness = created));
    tick();
    harness.navigateByUrl('/runs/5');
    update();
    element = harness.routeNativeElement!;

    answer(backend.expectOne('/api/runs/5'), { message: 'Run not found' }, 404);

    expect(element.querySelector('app-run-optimization')).toBeNull();
    close();
  }));

  it('stays as it is when the view loads again because a run ended', fakeAsync(() => {
    open(details(5, { status: 'RUNNING', timeEnded: null, durationMillis: null }));
    sockets.last.receive({ type: 'run', data: runStatus({ runId: 5 }) });
    update();
    backend.match('/api/runs/5').forEach((request) => {
      if (!request.cancelled) {
        answer(request, details(5, { status: 'RUNNING', timeEnded: null, durationMillis: null }));
      }
    });
    suggest(['g']);
    click(radio('MIN_ENERGY_PER_HOUR'));
    const before = panel();

    sockets.last.receive({ type: 'run', data: runStatus({ runId: 5, running: false }) });
    update();
    answer(backend.expectOne('/api/runs/5'), details(5));

    expect(element.querySelector('app-run-results')).withContext('the view did load again').not.toBeNull();
    expect(panel()).withContext('the same panel').toBe(before);
    expect(box('g').checked).toBeTrue();
    expect(radio('MIN_ENERGY_PER_HOUR').checked).toBeTrue();
    expect(rows()[0][2]).toBe('0.6');
    close();
  }));

  it('starts empty for another run, and drops an answer still on its way for the one left', fakeAsync(() => {
    open();
    suggest(['g']);
    click(button());
    const pending = optimizeRequest();

    harness.navigateByUrl('/runs/6');
    update();
    answer(backend.expectOne('/api/runs/6'), details(6));
    element = harness.routeNativeElement!;

    expect(pending.cancelled).toBeTrue();
    expect(element.querySelector('.suggestion')).toBeNull();
    expect(element.querySelector('.computing')).toBeNull();
    expect(box('g').checked).toBeFalse();
    expect(button().disabled).toBeFalse();
    close();
  }));
});
