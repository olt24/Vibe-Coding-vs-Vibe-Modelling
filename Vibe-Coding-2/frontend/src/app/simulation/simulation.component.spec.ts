import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, discardPeriodicTasks, fakeAsync, flush, TestBed, tick } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { activeRunStatus, FakeSocket, fakeSockets, NO_RUN, allTwins } from '../live/fake-socket.testing';
import { LiveConnectionService } from '../live/live-connection.service';
import { MACHINE_NAMES } from '../live/twin.model';
import { SimulationComponent } from './simulation.component';
import { SimulationFormService } from './simulation-form.service';

describe('SimulationComponent', () => {
  let sockets: FakeSocket[];
  let fixture: ComponentFixture<SimulationComponent>;
  let page: HTMLElement;
  let http: HttpTestingController;

  beforeEach(() => {
    const fake = fakeSockets();
    sockets = fake.sockets;
    TestBed.configureTestingModule({
      providers: [fake.provider, provideNoopAnimations(), provideHttpClient(), provideHttpClientTesting()],
    });
  });

  function open(): void {
    fixture = TestBed.createComponent(SimulationComponent);
    page = fixture.nativeElement;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  }

  function receive(type: string, data: unknown): void {
    sockets.at(-1)!.send(type, data);
    fixture.detectChanges();
  }

  function close(): void {
    fixture.destroy();
    TestBed.inject(LiveConnectionService).ngOnDestroy();
    flush();
    discardPeriodicTasks();
    http.verify();
  }

  const labels = () => Array.from(page.querySelectorAll('mat-label'), (label) => label.textContent!.trim());

  function input(label: string): HTMLInputElement {
    const field = Array.from(page.querySelectorAll('mat-form-field')).find(
      (each) => each.querySelector('mat-label')!.textContent!.trim() === label,
    );
    return field!.querySelector('input')!;
  }

  function type(label: string, text: string): void {
    const field = input(label);
    field.value = text;
    field.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  }

  function button(name: string): HTMLButtonElement {
    return Array.from(page.querySelectorAll('button')).find((each) => each.textContent!.trim() === name)!;
  }

  function press(name: string): void {
    button(name).click();
    fixture.detectChanges();
  }

  const text = (selector: string) => page.querySelector(selector)?.textContent?.trim();
  const errors = () => Array.from(page.querySelectorAll('mat-error, .field-error'), (e) => e.textContent!.trim());
  const progress = () => page.querySelector('.progress')!.textContent!.replace(/\s+/g, ' ').trim();

  it('shows the defaults of SRS Table 3.2, the multipliers in process order', fakeAsync(() => {
    open();
    tick();

    expect(labels()).toEqual([
      'Days', 'Hours', 'Minutes', 'Speed multiplier s', 'Package generation interval g', ...MACHINE_NAMES,
    ]);
    expect(labels().map((label) => input(label).value))
      .toEqual(['0', '2', '30', '2', '1', '1', '1', '1', '1', '1', '1']);
    expect(text('.duration-minutes')).toBe('150 min');
    expect(text('.real-duration')).toBe('1:15:00');
    expect(errors()).toEqual([]);
    expect(button('Start run').disabled).toBeFalse();
    close();
  }));

  it('updates T and the real duration as values are typed', fakeAsync(() => {
    open();

    type('Days', '1');
    type('Hours', '0');
    type('Minutes', '0');
    expect(text('.duration-minutes')).toBe('1440 min');
    expect(text('.real-duration')).toBe('12:00:00');

    type('Speed multiplier s', '500');
    expect(text('.real-duration')).toBe('0:02:53');

    type('Speed multiplier s', '');
    expect(text('.duration-minutes')).toBe('1440 min');
    expect(text('.real-duration')).toBe('—');

    type('Hours', '24');
    expect(text('.duration-minutes')).toBe('—');
    expect(text('.real-duration')).toBe('—');
    close();
  }));

  it('shows at once what is wrong and blocks starting until it is corrected', fakeAsync(() => {
    open();
    const cases: [label: string, wrong: string, right: string, message: string][] = [
      ['Hours', '24', '2', 'A whole number from 0 to 23'],
      ['Speed multiplier s', '501', '2', 'A whole number from 1 to 500'],
      ['Package generation interval g', '1.25', '1.2', 'From 1.0 to 5.0, with at most one decimal'],
      ['Package generation interval g', '0.9', '1', 'From 1.0 to 5.0, with at most one decimal'],
      ['VacuumGripper01', '2.1', '2', 'From 0.5 to 2.0, with at most one decimal'],
      ['HighBay01', '', '1', 'From 0.5 to 2.0, with at most one decimal'],
    ];

    for (const [label, wrong, right, message] of cases) {
      type(label, wrong);
      tick();
      fixture.detectChanges();
      expect(errors()).withContext(`${label} ${wrong}`).toEqual([message]);
      expect(button('Start run').disabled).withContext(`${label} ${wrong}`).toBeTrue();
      // Pressing return in a field does not get round the button.
      page.querySelector('form')!.dispatchEvent(new Event('submit'));
      http.expectNone('/api/simulation/start');

      type(label, right);
      tick();
      fixture.detectChanges();
      expect(errors()).withContext(`${label} ${right}`).toEqual([]);
      expect(button('Start run').disabled).toBeFalse();
    }
    close();
  }));

  it('says that the duration as a whole is wrong', fakeAsync(() => {
    open();

    type('Hours', '0');
    type('Minutes', '0');

    expect(errors()).toEqual(['The duration must be from 1 minute to 365 days']);
    expect(button('Start run').disabled).toBeTrue();
    close();
  }));

  it('keeps entered values, valid or not, when the view is opened again', fakeAsync(() => {
    open();
    type('Speed multiplier s', '20');
    type('HighBay01', '9');
    fixture.destroy();

    fixture = TestBed.createComponent(SimulationComponent);
    page = fixture.nativeElement;
    fixture.detectChanges();
    tick();
    fixture.detectChanges();

    expect(input('Speed multiplier s').value).toBe('20');
    expect(input('HighBay01').value).toBe('9');
    expect(errors()).toEqual(['From 0.5 to 2.0, with at most one decimal']);
    expect(button('Start run').disabled).toBeTrue();
    close();
  }));

  it('starts a run with the entered values and waits for the answer', fakeAsync(() => {
    open();
    receive('run', NO_RUN);
    type('Speed multiplier s', '20');
    type('VacuumGripper02', '1.5');

    press('Start run');

    const request = http.expectOne('/api/simulation/start');
    const defaults = activeRunStatus().parameters;
    expect(request.request.body).toEqual({
      ...defaults,
      speedMultiplier: 20,
      machinePowerMultipliers: { ...defaults.machinePowerMultipliers, VacuumGripper02: 1.5 },
    });
    expect(button('Start run').disabled).withContext('while waiting').toBeTrue();
    request.flush({ runId: 3 });
    fixture.detectChanges();
    expect(button('Start run').disabled).toBeFalse();
    expect(page.querySelector('[role="alert"]')).toBeNull();
    close();
  }));

  it('allows stopping only during a run, and starting at any time', fakeAsync(() => {
    open();
    expect(button('Stop run').disabled).toBeTrue();
    receive('run', NO_RUN);
    expect(button('Stop run').disabled).toBeTrue();

    receive('run', activeRunStatus());

    expect(button('Stop run').disabled).toBeFalse();
    expect(button('Start run').disabled).toBeFalse();
    press('Stop run');
    expect(button('Stop run').disabled).toBeTrue();
    http.expectOne({ method: 'POST', url: '/api/simulation/stop' }).flush({ runId: 3 });
    receive('run', { ...activeRunStatus(), running: false });
    expect(button('Stop run').disabled).toBeTrue();
    close();
  }));

  it("shows the backend's message for a refused start until the next try", fakeAsync(() => {
    open();
    receive('run', activeRunStatus());

    press('Start run');
    http.expectOne('/api/simulation/start')
      .flush({ message: 'A run is already active' }, { status: 409, statusText: 'Conflict' });
    fixture.detectChanges();

    expect(text('[role="alert"]')).toBe('A run is already active');
    receive('run', activeRunStatus({ percentDone: 50 }));
    expect(text('[role="alert"]')).toBe('A run is already active');

    press('Start run');
    expect(page.querySelector('[role="alert"]')).toBeNull();
    http.expectOne('/api/simulation/start').error(new ProgressEvent('error'));
    fixture.detectChanges();
    expect(text('[role="alert"]')).toBe('The backend could not be reached.');
    close();
  }));

  it('shows the progress of the active run as it comes, and that none is active after it', fakeAsync(() => {
    open();
    expect(progress()).withContext('nothing is claimed before the backend has said').toBe('');
    receive('run', NO_RUN);
    expect(progress()).toBe('No run is active.');

    receive('run', activeRunStatus());

    expect(text('.progress h2')).toBe('Run 3');
    expect(text('.progress .time')).toBe('1:03:00 of 2:30:00');
    expect(text('.progress .percent')).toBe('42.0 %');
    expect(['.expected', '.generated', '.completed', '.overheating'].map((each) => text(`.progress ${each}`)))
      .toEqual(['150', '64', '57', '2']);
    expect(page.querySelector('mat-progress-bar')!.getAttribute('aria-valuenow')).toBe('42');

    receive('run', activeRunStatus({ elapsedSimulatedSeconds: 8999.9, percentDone: 99.999, completedPackages: 140 }));
    expect(text('.progress .time')).toBe('2:29:59 of 2:30:00');
    expect(text('.progress .percent')).toBe('99.9 %');
    expect(text('.progress .completed')).toBe('140');

    receive('run', { ...activeRunStatus(), running: false });
    expect(progress()).toBe('No run is active.');
    close();
  }));

  const everyField = () => ['Days', 'Hours', 'Minutes', 'Speed multiplier s', 'Package generation interval g',
    ...MACHINE_NAMES];
  const values = () => everyField().map((label) => input(label).value);
  /** The defaults of SRS Table 3.2, as the fields show them. */
  const defaults = ['0', '2', '30', '2', '1', '1', '1', '1', '1', '1', '1'];

  it('restores every default with one button, after every field was changed, without any request', fakeAsync(() => {
    open();
    expect(labels()).toEqual(everyField());
    expect(values()).toEqual(defaults);
    // Every field another value: some valid, some invalid, some empty.
    const changed = ['3', '24', '', '501', '4.5', '0.5', '', '2.1', '1.05', '2', '0.7'];
    everyField().forEach((label, i) => type(label, changed[i]));
    values().forEach((value, i) => expect(value).withContext(everyField()[i]).not.toBe(defaults[i]));
    expect(errors().length).toBeGreaterThan(0);
    expect(button('Start run').disabled).toBeTrue();

    press('Restore defaults');

    expect(values()).toEqual(defaults);
    expect(errors()).toEqual([]);
    expect(text('.duration-minutes')).toBe('150 min');
    expect(text('.real-duration')).toBe('1:15:00');
    expect(button('Start run').disabled).toBeFalse();
    http.expectNone(() => true);
    close();
  }));

  it('restores the defaults while a run is active, which goes on', fakeAsync(() => {
    open();
    receive('liveTwins', allTwins());
    receive('run', activeRunStatus());
    type('Speed multiplier s', '99');
    // Also the total of the duration, which only the three parts together can break.
    ['Days', 'Hours', 'Minutes'].forEach((label) => type(label, '0'));
    expect(errors().length).toBe(1);

    press('Restore defaults');

    expect(values()).toEqual(defaults);
    expect(errors()).toEqual([]);
    expect(button('Stop run').disabled).toBeFalse();
    expect(progress()).toContain('Run 3');
    http.expectNone(() => true);
    close();
  }));

  /** The hint as it reads, without regard to how its lines are broken. */
  const hint = () => page.querySelector('.first-run')!.textContent!.replace(/\s+/g, ' ').trim();

  it('says how long a run with the defaults takes and that it can be stopped with its results kept', fakeAsync(() => {
    open();
    // The real duration of the defaults, T ÷ s, so that the two cannot drift apart.
    const values = TestBed.inject(SimulationFormService);
    const minutes = values.realDurationSeconds()! / 60;
    expect(minutes).toBe(75);

    expect(hint()).toBe(`With the default settings a run takes ${minutes} minutes. `
      + 'You can stop it at any time with Stop run; its results are kept.');

    // It is about the defaults, so it stays when the values change, and during a run.
    type('Speed multiplier s', '500');
    receive('liveTwins', allTwins());
    receive('run', activeRunStatus());
    expect(hint()).toContain('a run takes 75 minutes');
    close();
  }));

  it('says that the connection is lost and marks the progress as possibly out of date', fakeAsync(() => {
    open();
    receive('liveTwins', allTwins());
    receive('run', activeRunStatus());
    expect(text('[role="status"]')).toBe('');

    sockets[0].drop();
    fixture.detectChanges();

    expect(text('[role="status"]')).toContain('Connection to the backend lost');
    expect(text('[role="status"]')).toContain('may be out of date');
    expect(page.querySelector('.progress.stale app-run-progress')).not.toBeNull();

    // The run has ended meanwhile.
    tick(1000);
    receive('liveTwins', allTwins());
    receive('run', { ...activeRunStatus(), running: false });
    expect(text('[role="status"]')).toBe('');
    expect(page.querySelector('.progress.stale')).toBeNull();
    expect(progress()).toBe('No run is active.');
    close();
  }));
});
