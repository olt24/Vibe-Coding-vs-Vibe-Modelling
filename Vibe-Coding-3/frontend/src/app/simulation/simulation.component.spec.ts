import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, discardPeriodicTasks, fakeAsync, flush, TestBed, tick } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { FakeSockets } from '../live/fake-socket.spec';
import { LiveConnection, SOCKET_FACTORY } from '../live/live-connection.service';
import { MACHINES } from '../live/live.model';
import { NO_RUN, runStatus } from './run-status.spec';
import { SimulationFormService } from './simulation-form.service';
import { SimulationComponent } from './simulation.component';

describe('SimulationComponent', () => {
  let sockets: FakeSockets;
  let backend: HttpTestingController;
  let fixture: ComponentFixture<SimulationComponent>;
  let page: HTMLElement;

  beforeEach(() => {
    sockets = new FakeSockets();
    TestBed.configureTestingModule({
      providers: [
        provideNoopAnimations(),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: SOCKET_FACTORY, useValue: sockets.factory },
      ],
    });
    backend = TestBed.inject(HttpTestingController);
  });

  function update(): void {
    tick();
    fixture.detectChanges();
  }

  /** Must run inside fakeAsync. */
  function open(): void {
    fixture = TestBed.createComponent(SimulationComponent);
    page = fixture.nativeElement;
    update();
  }

  /** Stops the connection's timers at the end of a test and checks that no request is left over. */
  function close(): void {
    backend.verify();
    fixture.destroy();
    TestBed.inject(LiveConnection).ngOnDestroy();
    flush();
    discardPeriodicTasks();
  }

  const input = (name: string) => page.querySelector<HTMLInputElement>(`input[name="${name}"]`)!;
  const field = (name: string) => input(name).closest('mat-form-field')!;
  const errorOf = (name: string) => field(name).querySelector('mat-error')?.textContent?.trim() ?? '';
  const text = (selector: string) => page.querySelector(selector)?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  const startButton = () => page.querySelector<HTMLButtonElement>('button.start')!;
  const stopButton = () => page.querySelector<HTMLButtonElement>('button.stop')!;
  const progress = (name: string) => text(`app-run-progress [data-field="${name}"]`);

  /** Types into a field, as a user does. */
  function type(name: string, value: string): void {
    input(name).value = value;
    input(name).dispatchEvent(new Event('input'));
    update();
  }

  function receive(message: unknown): void {
    sockets.last.receive(message);
    update();
  }

  // ---- The form ----

  it('shows the defaults of Table 3.2 with the machines in process order', fakeAsync(() => {
    open();

    expect(['days', 'hours', 'minutes', 'speed', 'interval'].map((name) => input(name).value)).toEqual([
      '0', '2', '30', '2', '1',
    ]);
    const multipliers = Array.from(page.querySelectorAll('[formgroupname="multipliers"] mat-form-field'));
    expect(multipliers.map((entry) => entry.querySelector('mat-label')!.textContent!.trim())).toEqual([...MACHINES]);
    expect(multipliers.map((entry) => entry.querySelector('input')!.value)).toEqual(Array(6).fill('1'));
    expect(page.querySelectorAll('mat-error').length).toBe(0);
    expect(startButton().disabled).toBeFalse();
    close();
  }));

  it('shows T = 150 min and a real duration of 1:15:00 for the defaults', fakeAsync(() => {
    open();

    expect(text('[data-field="simulated-duration"]')).toBe('T = 150 min');
    expect(text('[data-field="real-duration"]')).toBe('Real duration T ÷ s: 1:15:00');
    close();
  }));

  // ---- Restoring the defaults ----

  const FIELD_NAMES = ['days', 'hours', 'minutes', 'speed', 'interval', ...MACHINES];
  const DEFAULTS = ['0', '2', '30', '2', '1', ...Array(6).fill('1')];
  const values = () => FIELD_NAMES.map((name) => input(name).value);
  const restoreButtons = () =>
    Array.from(page.querySelectorAll('button')).filter((one) => one.textContent!.includes('Restore defaults'));

  /** SRS SIM-2: one action, also after changing every field. */
  it('restores every default with one button after every field was changed', fakeAsync(() => {
    open();
    // A value of its own for every field; some are not allowed, and one is left empty.
    const entered = ['3', '24', '7', '501', '4.7', '0.5', '2.1', '', '1.3', '1.25', '2'];
    FIELD_NAMES.forEach((name, i) => type(name, entered[i]));
    expect(values().every((value, i) => value !== DEFAULTS[i])).withContext('every field was changed').toBeTrue();
    expect(page.querySelectorAll('mat-error').length).toBeGreaterThan(0);
    expect(startButton().disabled).toBeTrue();
    expect(restoreButtons().length).toBe(1);

    restoreButtons()[0].click();
    update();

    expect(values()).toEqual(DEFAULTS);
    expect(page.querySelectorAll('mat-error').length).toBe(0);
    expect(startButton().disabled).toBeFalse();
    expect(text('[data-field="simulated-duration"]')).toBe('T = 150 min');
    expect(text('[data-field="real-duration"]')).toBe('Real duration T ÷ s: 1:15:00');
    // What would be sent is the set of Table 3.2. Nothing was sent by restoring: close() checks it.
    expect(TestBed.inject(SimulationFormService).parameters()).toEqual({
      simulationDays: 0,
      simulationHours: 2,
      simulationMinutes: 30,
      speedMultiplier: 2,
      packageGenerationInterval: 1,
      machinePowerMultipliers: Object.fromEntries(MACHINES.map((machine) => [machine, 1])),
    });
    close();
  }));

  it('restores the defaults also when the total duration was not allowed, and during a run', fakeAsync(() => {
    open();
    receive({ type: 'run', data: runStatus() });
    type('hours', '0');
    type('minutes', '0');
    expect(page.querySelector('.total-error')).not.toBeNull();

    restoreButtons()[0].click();
    update();

    expect(values()).toEqual(DEFAULTS);
    expect(page.querySelector('.total-error')).toBeNull();
    // The active run goes on: no stop and no start was asked for.
    expect(stopButton().disabled).toBeFalse();
    close();
  }));

  // ---- The hint of USE-1 ----

  const HINT = 'With the default parameters a run takes 75 minutes. You can stop a run at any time, and its results are kept.';

  it('says at once how long the defaults take and that a stop keeps the results', fakeAsync(() => {
    open();

    expect(text('.hint')).toBe(HINT);
    // What it says holds: the defaults, which are as they were, take an hour and a quarter.
    expect(text('[data-field="real-duration"]')).toBe('Real duration T ÷ s: 1:15:00');
    expect(page.querySelector('.hint')!.compareDocumentPosition(page.querySelector('form')!))
      .withContext('before the form')
      .toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    close();
  }));

  it('keeps the hint while values change and during a run', fakeAsync(() => {
    open();

    type('speed', '60');
    receive({ type: 'run', data: runStatus() });

    expect(text('.hint')).toBe(HINT);
    close();
  }));

  it('updates both durations as values are typed', fakeAsync(() => {
    open();

    type('speed', '60');
    expect(text('[data-field="real-duration"]')).toContain('0:02:30');
    type('days', '1');
    expect(text('[data-field="simulated-duration"]')).toBe('T = 1590 min');
    expect(text('[data-field="real-duration"]')).toContain('0:26:30');
    close();
  }));

  it('shows no duration while a value it needs is not allowed', fakeAsync(() => {
    open();

    type('speed', '0');
    expect(text('[data-field="simulated-duration"]')).toBe('T = 150 min');
    expect(text('[data-field="real-duration"]')).toBe('Real duration T ÷ s: –');
    type('speed', '2');
    type('hours', '24');
    expect(text('[data-field="simulated-duration"]')).toBe('T = – min');
    expect(text('[data-field="real-duration"]')).toBe('Real duration T ÷ s: –');
    close();
  }));

  for (const [name, value, message] of [
    ['hours', '24', 'A whole number from 0 to 23'],
    ['speed', '501', 'A whole number from 1 to 500'],
    ['interval', '1.25', 'From 1.0 to 5.0, at most one decimal'],
    ['HighBay01', '2.1', 'From 0.5 to 2.0, at most one decimal'],
    ['days', '', 'A whole number from 0 to 365'],
    ['minutes', '1.5', 'A whole number from 0 to 59'],
  ]) {
    it(`shows at once what ${name} allows for "${value}" and blocks starting`, fakeAsync(() => {
      open();

      type(name, value);

      expect(errorOf(name)).toBe(message);
      expect(page.querySelectorAll('mat-error').length).toBe(1);
      expect(startButton().disabled).toBeTrue();
      type(name, name === 'interval' || name === 'HighBay01' ? '1.5' : '1');
      expect(errorOf(name)).toBe('');
      expect(startButton().disabled).toBeFalse();
      close();
    }));
  }

  it('says what the total duration may be and blocks starting', fakeAsync(() => {
    open();

    type('hours', '0');
    type('minutes', '0');

    expect(text('.total-error')).toBe('Together, T must be from 1 to 525600 minutes (365 days).');
    expect(startButton().disabled).toBeTrue();
    type('days', '365');
    expect(page.querySelector('.total-error')).toBeNull();
    type('minutes', '1');
    expect(page.querySelector('.total-error')).not.toBeNull();
    close();
  }));

  it('sends nothing when Enter submits an invalid form', fakeAsync(() => {
    open();
    type('speed', '501');

    page.querySelector('form')!.dispatchEvent(new Event('submit'));
    update();

    backend.expectNone('/api/simulation/start');
    close();
  }));

  it('shows the entered values again after the view was left', fakeAsync(() => {
    open();
    type('speed', '42');
    type('VacuumGripper02', '1.7');
    fixture.destroy();

    open();

    expect(input('speed').value).toBe('42');
    expect(input('VacuumGripper02').value).toBe('1.7');
    close();
  }));

  // ---- Starting and stopping ----

  it('starts a run with the entered values and says that it started', fakeAsync(() => {
    open();
    type('minutes', '5');
    type('interval', '2.5');
    type('ConveyorBelt01', '0.5');

    startButton().click();
    update();

    const request = backend.expectOne('/api/simulation/start');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      simulationDays: 0,
      simulationHours: 2,
      simulationMinutes: 5,
      speedMultiplier: 2,
      packageGenerationInterval: 2.5,
      machinePowerMultipliers: { ...Object.fromEntries(MACHINES.map((m) => [m, 1])), ConveyorBelt01: 0.5 },
    });
    expect(startButton().disabled).withContext('while the request is under way').toBeTrue();
    request.flush({ runId: 4 }, { status: 201, statusText: 'Created' });
    update();

    expect(text('.outcome')).toBe('Run 4 started.');
    expect(page.querySelector('.outcome')!.getAttribute('role')).toBe('status');
    expect(startButton().disabled).toBeFalse();
    close();
  }));

  it('keeps the start button usable during a run and shows the message that refuses a second one', fakeAsync(() => {
    open();
    receive({ type: 'run', data: runStatus() });
    expect(startButton().disabled).toBeFalse();

    startButton().click();
    update();
    backend
      .expectOne('/api/simulation/start')
      .flush({ message: 'Run 3 is active. Stop it before starting another.' }, { status: 409, statusText: 'Conflict' });
    update();

    expect(text('.outcome')).toBe('Run 3 is active. Stop it before starting another.');
    expect(page.querySelector('.outcome')!.getAttribute('role')).toBe('alert');
    expect(startButton().disabled).toBeFalse();
    close();
  }));

  it("shows the backend's message for refused parameters", fakeAsync(() => {
    open();

    startButton().click();
    update();
    backend
      .expectOne('/api/simulation/start')
      .flush({ message: 'speedMultiplier must be from 1 to 500' }, { status: 400, statusText: 'Bad Request' });
    update();

    expect(text('.outcome')).toBe('speedMultiplier must be from 1 to 500');
    close();
  }));

  it('says that the backend could not be reached', fakeAsync(() => {
    open();

    startButton().click();
    update();
    backend.expectOne('/api/simulation/start').error(new ProgressEvent('error'), { status: 0 });
    update();

    expect(text('.outcome')).toBe('The backend could not be reached.');
    close();
  }));

  it('says that a request failed when the answer holds no message', fakeAsync(() => {
    open();

    startButton().click();
    update();
    backend.expectOne('/api/simulation/start').flush('<html></html>', { status: 502, statusText: 'Bad Gateway' });
    update();

    expect(text('.outcome')).toBe('The request failed (HTTP 502).');
    close();
  }));

  it('allows stopping only while a run is active, and stops it', fakeAsync(() => {
    open();
    expect(stopButton().disabled).withContext('nothing known yet').toBeTrue();
    receive({ type: 'run', data: NO_RUN });
    expect(stopButton().disabled).toBeTrue();
    receive({ type: 'run', data: runStatus() });
    expect(stopButton().disabled).toBeFalse();

    stopButton().click();
    update();
    expect(stopButton().disabled).withContext('while the request is under way').toBeTrue();
    const request = backend.expectOne('/api/simulation/stop');
    expect(request.request.method).toBe('POST');
    request.flush({ runId: 3 });
    update();
    receive({ type: 'run', data: runStatus({ running: false }) });

    expect(text('.outcome')).toBe('Run 3 stopped.');
    expect(stopButton().disabled).toBeTrue();
    close();
  }));

  it('shows why a stop failed', fakeAsync(() => {
    open();
    receive({ type: 'run', data: runStatus() });

    stopButton().click();
    update();
    backend
      .expectOne('/api/simulation/stop')
      .flush({ message: 'No run is active' }, { status: 409, statusText: 'Conflict' });
    update();

    expect(text('.outcome')).toBe('No run is active');
    close();
  }));

  it('removes a message that the end of a run makes untrue', fakeAsync(() => {
    open();
    receive({ type: 'run', data: runStatus() });
    startButton().click();
    update();
    backend
      .expectOne('/api/simulation/start')
      .flush({ message: 'Run 3 is active. Stop it before starting another.' }, { status: 409, statusText: 'Conflict' });
    update();

    receive({ type: 'runEnded', data: { runId: 3 } });

    expect(page.querySelector('.outcome')).toBeNull();
    close();
  }));

  for (const endFirst of [true, false]) {
    it(`keeps the report of a stop when the run's end arrives ${endFirst ? 'before' : 'after'} the answer`, fakeAsync(() => {
      open();
      receive({ type: 'run', data: runStatus() });
      stopButton().click();
      update();
      const request = backend.expectOne('/api/simulation/stop');
      if (endFirst) {
        receive({ type: 'runEnded', data: { runId: 3 } });
      }

      request.flush({ runId: 3 });
      update();
      if (!endFirst) {
        receive({ type: 'runEnded', data: { runId: 3 } });
      }

      expect(text('.outcome')).toBe('Run 3 stopped.');
      receive({ type: 'runEnded', data: { runId: 4 } });
      expect(page.querySelector('.outcome')).withContext('after a later run').toBeNull();
      close();
    }));
  }

  // ---- Progress ----

  it('shows the seven values of the active run', fakeAsync(() => {
    open();
    expect(page.querySelector('app-run-progress')).toBeNull();

    receive({ type: 'run', data: runStatus() });

    expect(text('app-run-progress h2')).toBe('Run 3 is active');
    expect(
      ['elapsed', 'total', 'percentage', 'expected', 'generated', 'completed', 'overheating'].map(progress),
    ).toEqual(['0:50:00', '2:30:00', '33.3 %', '150', '31', '28', '2']);
    expect(page.querySelector('mat-progress-bar')!.getAttribute('aria-valuenow')).toBe('33.333333');
    close();
  }));

  it('updates the values in place', fakeAsync(() => {
    open();
    receive({ type: 'run', data: runStatus() });
    const panel = page.querySelector('app-run-progress');

    receive({
      type: 'run',
      data: runStatus({
        elapsedSimulatedSeconds: 8999.9999,
        percentageDone: 99.999999,
        generatedPackages: 86,
        completedPackages: 83,
        overheatingEvents: 9,
      }),
    });

    expect(page.querySelector('app-run-progress')).toBe(panel);
    expect(progress('elapsed')).withContext('never more than has passed').toBe('2:29:59');
    expect(progress('percentage')).withContext('not 100 before the end').toBe('99.9 %');
    expect(['generated', 'completed', 'overheating'].map(progress)).toEqual(['86', '83', '9']);
    close();
  }));

  it('no longer shows a run as active once it has ended, and says that it ended', fakeAsync(() => {
    open();
    receive({ type: 'run', data: runStatus() });

    receive({ type: 'run', data: runStatus({ running: false, percentageDone: 100 }) });

    expect(page.querySelector('app-run-progress')).toBeNull();
    expect(text('.ended')).toBe('Run 3 has ended and its results are stored.');
    receive({ type: 'run', data: NO_RUN });
    expect(page.querySelector('.ended')).toBeNull();
    close();
  }));

  it('marks what it shows about runs while the connection is lost', fakeAsync(() => {
    open();
    receive({ type: 'run', data: runStatus() });
    expect(page.querySelector('.progress')!.classList).not.toContain('stale');

    sockets.last.drop();
    update();

    expect(text('.lost')).toContain('may be out of date');
    expect(page.querySelector('.progress')!.classList).toContain('stale');
    close();
  }));
});
