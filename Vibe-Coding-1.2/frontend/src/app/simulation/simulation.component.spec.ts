import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from '../app.routes';
import { FakeSockets } from '../live/fake-socket.testing';
import { SOCKET_FACTORY } from '../live/live-connection.service';
import { MACHINES } from '../live/live.model';
import { RunFormService } from './run-form.service';
import { createRunForm, runParameters } from './run-form';
import { activeRun, idleRun } from './run.testing';
import { SimulationComponent } from './simulation.component';

describe('SimulationComponent', () => {
  let sockets: FakeSockets;
  let backend: HttpTestingController;

  beforeEach(() => {
    sockets = new FakeSockets();
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        provideNoopAnimations(),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: SOCKET_FACTORY, useValue: sockets.factory }
      ]
    });
    backend = TestBed.inject(HttpTestingController);
  });

  afterEach(() => backend.verify());

  /** Helpers over the rendered view. */
  function over(element: HTMLElement, refresh: () => void) {
    const text = (selector: string) => element.querySelector(selector)?.textContent?.replace(/\s+/g, ' ').trim();
    const inputs = () => Array.from(element.querySelectorAll<HTMLInputElement>('input'));
    const field = (label: string) => {
      const found = Array.from(element.querySelectorAll('mat-form-field'))
        .find((candidate) => candidate.querySelector('mat-label')?.textContent?.trim() === label)!;
      return {
        input: found.querySelector('input')!,
        error: () => found.querySelector('mat-error')?.textContent?.trim()
      };
    };
    /** Types into the input with this label, as a user does. */
    const type = (label: string, value: string) => {
      const { input } = field(label);
      input.value = value;
      input.dispatchEvent(new Event('input'));
      refresh();
    };
    const button = (name: 'start' | 'stop') => element.querySelector<HTMLButtonElement>(`button.${name}`)!;
    const click = (name: 'start' | 'stop') => {
      button(name).click();
      refresh();
    };
    const receive = (type: string, data: unknown) => {
      sockets.latest.send(type, data);
      refresh();
    };
    return { element, refresh, text, inputs, field, type, button, click, receive };
  }

  function view() {
    const fixture = TestBed.createComponent(SimulationComponent);
    fixture.detectChanges();
    return over(fixture.nativeElement as HTMLElement, () => fixture.detectChanges());
  }

  // ---- For a first run (USE-1) ------------------------------------------------

  it('names its buttons for what they do', () => {
    const shown = view();

    expect(shown.button('start').textContent!.trim()).toBe('Start run');
    expect(shown.button('stop').textContent!.trim()).toBe('Stop run');
  });

  it('says how long a run with the defaults takes and that stopping keeps the results, also during a run', () => {
    const shown = view();
    const hint = 'With the default parameters, a run takes 75 minutes. You can stop a run at any time; its results up '
      + 'to then are kept.';
    expect(shown.text('.hint')).toBe(hint);
    // It is true of the defaults the form holds.
    expect(shown.text('.real-duration')).toBe('1:15:00');

    shown.receive('run', activeRun());
    expect(shown.text('.hint')).toBe(hint);

    shown.type('Speed multiplier s', '500');
    expect(shown.text('.hint')).toBe(hint);
  });

  // ---- Restoring the defaults ------------------------------------------------

  const LABELS = ['Days', 'Hours', 'Minutes', 'Speed multiplier s', 'Package interval g (min)', ...MACHINES];
  const DEFAULTS = ['0', '2', '30', '2', '1', '1', '1', '1', '1', '1', '1'];

  function restore(shown: ReturnType<typeof view>) {
    shown.element.querySelector<HTMLButtonElement>('button.restore')!.click();
    shown.refresh();
  }

  /** What the form would send, and what is shown of it. */
  function expectDefaults(shown: ReturnType<typeof view>) {
    expect(shown.inputs().map((input) => input.value)).toEqual(DEFAULTS);
    expect(runParameters(TestBed.inject(RunFormService).form)).toEqual(runParameters(createRunForm()));
    expect(shown.text('.total-minutes')).toBe('150 min');
    expect(shown.text('.real-duration')).toBe('1:15:00');
    expect(shown.element.querySelector('mat-error, .duration-error, .blocked')).toBeNull();
    expect(shown.button('start').disabled).toBeFalse();
  }

  it('restores every default after every field has been changed', () => {
    const shown = view();
    // A different value in each of the eleven inputs, none of them its default.
    const changed = ['3', '4', '5', '77', '2.5', '0.5', '0.6', '0.7', '0.8', '0.9', '2'];
    LABELS.forEach((label, index) => shown.type(label, changed[index]));
    expect(shown.inputs().map((input) => input.value)).toEqual(changed);
    changed.forEach((value, index) => expect(value).not.toBe(DEFAULTS[index]));

    restore(shown);

    expectDefaults(shown);
  });

  it('restores over invalid and empty inputs, and their messages go', () => {
    const shown = view();
    LABELS.forEach((label, index) => shown.type(label, index % 2 === 0 ? '' : '-7.25'));
    expect(shown.button('start').disabled).toBeTrue();

    restore(shown);

    expectDefaults(shown);
  });

  it('restores over a duration whose parts are each valid but together are not', () => {
    const shown = view();
    shown.type('Days', '365');
    shown.type('Hours', '2');
    expect(shown.element.querySelector('.duration-error')).not.toBeNull();

    restore(shown);

    expectDefaults(shown);
  });

  it('can be used during a run, which goes on, with nothing sent', () => {
    const shown = view();
    shown.receive('run', activeRun());
    shown.type('Speed multiplier s', '400');
    const button = shown.element.querySelector<HTMLButtonElement>('button.restore')!;
    expect(button.disabled).toBeFalse();
    expect(button.type).toBe('button');
    expect(button.textContent!.trim()).toBe('Restore defaults');

    restore(shown);

    expectDefaults(shown);
    expect(shown.text('.progress .state')).toBe('Run 3 is active.');
    backend.expectNone(() => true);
  });

  it('keeps the restored defaults across views', async () => {
    const harness = await RouterTestingHarness.create('/simulation');
    const shown = () => over(harness.routeNativeElement!, () => harness.detectChanges());
    shown().type('Speed multiplier s', '400');
    restore(shown() as ReturnType<typeof view>);

    await harness.navigateByUrl('/nowhere');
    await harness.navigateByUrl('/simulation');
    harness.detectChanges();

    expect(shown().inputs().map((input) => input.value)).toEqual(DEFAULTS);
  });

  // ---- The form -------------------------------------------------------------

  it('shows the eleven inputs with the defaults, the machines in process order', () => {
    const { inputs, element } = view();

    expect(inputs().map((input) => input.value))
      .toEqual(['0', '2', '30', '2', '1', '1', '1', '1', '1', '1', '1']);
    const labels = Array.from(element.querySelectorAll('mat-label')).map((label) => label.textContent!.trim());
    expect(labels).toEqual(
      ['Days', 'Hours', 'Minutes', 'Speed multiplier s', 'Package interval g (min)', ...MACHINES]);
  });

  it('names the groups of inputs as SRS Table 3.2 does: m is the machine speed multiplier', () => {
    const { element } = view();

    expect(Array.from(element.querySelectorAll('legend')).map((legend) => legend.textContent!.trim()))
      .toEqual(['Simulated duration T', 'Speed and packages', 'Machine speed multipliers m']);
  });

  it('shows T = 150 min and a real duration of 1:15:00 for the defaults', () => {
    const { text } = view();

    expect(text('.total-minutes')).toBe('150 min');
    expect(text('.real-duration')).toBe('1:15:00');
  });

  it('updates T and the real duration as the values change', () => {
    const { text, type } = view();

    type('Days', '1');
    expect(text('.total-minutes')).toBe('1590 min');
    expect(text('.real-duration')).toBe('13:15:00');

    type('Speed multiplier s', '500');
    expect(text('.total-minutes')).toBe('1590 min');
    expect(text('.real-duration')).toBe('0:03:11');
  });

  it('shows no number for what an invalid value is needed for', () => {
    const { text, type } = view();

    type('Speed multiplier s', '501');
    expect(text('.total-minutes')).toBe('150 min');
    expect(text('.real-duration')).toBe('–');

    type('Speed multiplier s', '2');
    type('Hours', '');
    expect(text('.total-minutes')).toBe('–');
    expect(text('.real-duration')).toBe('–');
  });

  it('points out each invalid input at once and blocks starting until all are corrected', () => {
    const { type, field, button, text } = view();
    expect(button('start').disabled).toBeFalse();

    type('Hours', '24');
    type('Package interval g (min)', '1.25');
    type('HighBay01', '');

    expect(field('Hours').error()).toBe('Enter a whole number from 0 to 23.');
    expect(field('Package interval g (min)').error())
      .toBe('Enter a number from 1.0 to 5.0 with at most one decimal.');
    expect(field('HighBay01').error()).toBe('Enter a number from 0.5 to 2.0 with at most one decimal.');
    expect(field('Days').error()).toBeUndefined();
    expect(button('start').disabled).toBeTrue();
    expect(text('.blocked')).toBe('Correct the marked values to start a run.');

    type('Hours', '23');
    type('HighBay01', '2');
    expect(button('start').disabled).toBeTrue();
    type('Package interval g (min)', '1.2');
    expect(field('Package interval g (min)').error()).toBeUndefined();
    expect(button('start').disabled).toBeFalse();
    expect(text('.blocked')).toBeUndefined();
  });

  it('says that the total duration is out of range, and blocks starting', () => {
    const { type, button, text } = view();

    type('Hours', '0');
    type('Minutes', '0');
    expect(text('.duration-error')).toBe('The duration must be 1 minute to 365 days (525,600 minutes).');
    expect(button('start').disabled).toBeTrue();

    type('Days', '365');
    expect(text('.duration-error')).toBeUndefined();
    expect(button('start').disabled).toBeFalse();

    type('Minutes', '1');
    expect(text('.duration-error')).toBe('The duration must be 1 minute to 365 days (525,600 minutes).');
    expect(button('start').disabled).toBeTrue();
  });

  it('keeps the entered values, valid or not, while the user is on another view', async () => {
    const harness = await RouterTestingHarness.create('/simulation');
    const page = () => over(harness.routeNativeElement!, () => harness.detectChanges());
    page().type('Hours', '5');
    page().type('HighBay01', '1.5');
    page().type('Speed multiplier s', '900');

    await harness.navigateByUrl('/tracking');
    expect(harness.routeNativeElement!.querySelector('input')).toBeNull();
    await harness.navigateByUrl('/simulation');
    harness.detectChanges();

    const returned = page();
    expect(returned.field('Hours').input.value).toBe('5');
    expect(returned.field('HighBay01').input.value).toBe('1.5');
    expect(returned.field('Speed multiplier s').input.value).toBe('900');
    expect(returned.field('Speed multiplier s').error()).toBe('Enter a whole number from 1 to 500.');
    expect(returned.text('.total-minutes')).toBe('330 min');
    expect(returned.button('start').disabled).toBeTrue();
  });

  // ---- Start and stop ---------------------------------------------------------

  it('starts a run with exactly the values in the form, and sends no second request meanwhile', () => {
    const { type, click, button, refresh } = view();
    type('Speed multiplier s', '20');
    type('VacuumGripper02', '0.5');

    click('start');

    const request = backend.expectOne('/api/simulation/start');
    const expected = runParameters(createRunForm());
    expect(request.request.body).toEqual({
      ...expected, speedMultiplier: 20,
      machinePowerMultipliers: { ...expected.machinePowerMultipliers, VacuumGripper02: 0.5 }
    });
    expect(button('start').disabled).toBeTrue();
    click('start');
    backend.expectNone('/api/simulation/start');

    request.flush({ runId: 1 }, { status: 201, statusText: 'Created' });
    refresh();
    click('start');
    backend.expectOne('/api/simulation/start').flush({ runId: 2 }, { status: 201, statusText: 'Created' });
  });

  it('keeps start usable during a run and shows why the backend refuses it', () => {
    const { click, button, text, receive } = view();
    receive('run', activeRun());
    expect(button('start').disabled).toBeFalse();

    click('start');
    backend.expectOne('/api/simulation/start').flush(
      { message: 'A run is already active. Stop it or wait for it to end.' },
      { status: 409, statusText: 'Conflict' });

    receive('run', activeRun({ elapsedSimulatedSeconds: 301 }));
    expect(text('.failure')).toBe('A run is already active. Stop it or wait for it to end.');
    expect(button('start').disabled).toBeFalse();
  });

  it('removes the refusal over the active run once no run is active', () => {
    const { click, text, receive } = view();
    receive('run', activeRun());
    click('start');
    backend.expectOne('/api/simulation/start')
      .flush({ message: 'A run is already active.' }, { status: 409, statusText: 'Conflict' });

    receive('run', idleRun());

    expect(text('.failure')).toBeUndefined();
  });

  it('keeps another failure when the run ends, whichever of the two arrives first', () => {
    const { click, text, receive, refresh } = view();
    receive('run', activeRun());
    click('stop');
    backend.expectOne('/api/simulation/stop').flush(
      { message: 'The results of run 3 could not be stored.' }, { status: 500, statusText: 'Error' });
    refresh();

    receive('run', idleRun());

    expect(text('.failure')).toBe('The results of run 3 could not be stored.');
  });

  it('removes an old message when a new request is made, and says when the backend cannot be reached', () => {
    const { click, text, refresh } = view();
    click('start');
    backend.expectOne('/api/simulation/start').error(new ProgressEvent('error'));
    refresh();
    expect(text('.failure')).toBe('The backend cannot be reached.');

    click('start');

    expect(text('.failure')).toBeUndefined();
    backend.expectOne('/api/simulation/start').flush({ runId: 1 }, { status: 201, statusText: 'Created' });
  });

  it('can stop only while a run is active, once at a time', () => {
    const { click, button, receive, refresh } = view();
    expect(button('stop').disabled).toBeTrue();
    receive('run', idleRun());
    expect(button('stop').disabled).toBeTrue();

    receive('run', activeRun());
    expect(button('stop').disabled).toBeFalse();
    click('stop');
    expect(button('stop').disabled).toBeTrue();
    expect(button('stop').textContent).toContain('Stopping…');

    backend.expectOne('/api/simulation/stop').flush({ runId: 3 });
    receive('run', idleRun());
    refresh();
    expect(button('stop').disabled).toBeTrue();
    expect(button('stop').textContent!.trim()).toBe('Stop run');
  });

  it('lets a form with invalid values still stop the run', () => {
    const { type, button, receive } = view();
    type('Hours', '99');

    receive('run', activeRun());

    expect(button('stop').disabled).toBeFalse();
  });

  // ---- Progress ----------------------------------------------------------------

  it('says that it is connecting, then that no run is active', () => {
    const { text, receive } = view();
    expect(text('.progress')).toBe('Connecting to the backend…');

    receive('run', idleRun());

    expect(text('.progress')).toBe('No run is active.');
  });

  it('shows the progress of a run started anywhere, updating by itself', () => {
    const { text, receive, element } = view();
    receive('run', idleRun());

    receive('run', activeRun());

    expect(text('.state')).toBe('Run 3 is active.');
    expect(text('.time')).toBe('0:05:00 of 2:30:00');
    expect(text('.percentage')).toBe('3.3 %');
    expect([text('.expected'), text('.generated'), text('.completed'), text('.overheating')])
      .toEqual(['150', '6', '2', '1']);
    expect(element.querySelector('mat-progress-bar')!.getAttribute('aria-valuenow'))
      .toContain('3.333');

    receive('run', activeRun({
      elapsedSimulatedSeconds: 4500, percentage: 50, generatedPackages: 75, completedPackages: 70,
      overheatingEvents: 2
    }));
    expect(text('.time')).toBe('1:15:00 of 2:30:00');
    expect(text('.percentage')).toBe('50.0 %');
    expect([text('.generated'), text('.completed'), text('.overheating')]).toEqual(['75', '70', '2']);
  });

  it('never shows a run as finished before it is', () => {
    const { text, receive } = view();

    receive('run', activeRun({ elapsedSimulatedSeconds: 8999.9999, percentage: 99.99999 }));

    expect(text('.time')).toBe('2:29:59 of 2:30:00');
    expect(text('.percentage')).toBe('99.9 %');
  });

  it('says that no run is active when the run ends', () => {
    const { text, receive, element } = view();
    receive('run', activeRun());

    receive('run', idleRun());

    expect(text('.progress')).toBe('No run is active.');
    expect(element.querySelector('.figures')).toBeNull();
  });

  it('says that what it shows may be outdated while the connection is lost', () => {
    const { text, receive, refresh, element } = view();
    sockets.latest.open();
    receive('run', activeRun());
    expect(element.querySelector('[role=alert]')).toBeNull();

    sockets.latest.drop();
    refresh();

    expect(text('.connection.lost')).toContain('may be outdated');
    expect(element.querySelector('.progress.outdated')).not.toBeNull();
    expect(text('.state')).toBe('Run 3 is active.');
  });
});
