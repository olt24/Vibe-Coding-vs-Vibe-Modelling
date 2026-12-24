import { HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, TestBed, discardPeriodicTasks, fakeAsync, tick } from '@angular/core/testing';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { LiveDataService } from '../core/live-data.service';
import { SimMachineResult, Simulation, SlotKey } from '../core/models';
import { FakeSocket, run, slot, unknownStats } from '../core/testing';
import { RunDetailsDialogComponent } from './run-details-dialog.component';

describe('RunDetailsDialogComponent', () => {
  let socket: FakeSocket;
  let fixture: ComponentFixture<RunDetailsDialogComponent>;
  let element: HTMLElement;
  let http: HttpTestingController;

  const running = (changes: Partial<Simulation> = {}) =>
    run({
      simulationId: 3,
      name: 'Night shift',
      state: 'RUNNING',
      duration: 5,
      machines: [slot('vacuumGripper-1', { currentState: 'GRAB_ITEM' }), slot('vacuumGripper-2')],
      ...changes
    });

  /** The run as answered over REST, with a log per slot. */
  const withLogs = (answer: Simulation, first: string[], second: string[] = []): Simulation => ({
    ...answer,
    machines: [{ ...answer.machines[0], actionLog: first }, { ...answer.machines[1], actionLog: second }]
  });

  beforeEach(() => {
    socket = new FakeSocket();
    TestBed.configureTestingModule({
      providers: [
        ...socket.providers(),
        provideNoopAnimations(),
        { provide: MAT_DIALOG_DATA, useValue: { simulationId: 3 } }
      ]
    });
    TestBed.inject(LiveDataService);
    http = TestBed.inject(HttpTestingController);
  });

  /** Opens the dialog while the live data holds the run; its request for the logs is left open. */
  function open(shown = running()): void {
    socket.openAndLoad([], unknownStats(), [shown]);
    fixture = TestBed.createComponent(RunDetailsDialogComponent);
    element = fixture.nativeElement;
    fixture.detectChanges();
  }

  function answerLogs(answer: Simulation): void {
    http.expectOne('/api/simulations/3').flush(answer);
    fixture.detectChanges();
  }

  function pushLog(slotKey: SlotKey, actionLog: string[], simulationId = 3): void {
    socket.push({ type: 'simulationLog', data: { simulationId, slotKey, actionLog } });
    fixture.detectChanges();
  }

  const field = (name: string, within = '') =>
    element.querySelector(`${within} [data-field="${name}"]`)?.textContent?.trim();
  const inSlot = (key: string, name: string) => field(name, `[data-slot="${key}"]`);
  const button = (action: string) => element.querySelector<HTMLButtonElement>(`[data-action="${action}"]`);

  function openLog(key: string): void {
    element.querySelector<HTMLButtonElement>(`[data-slot="${key}"] app-slot-log button`)!.click();
    fixture.detectChanges();
  }

  const lines = (key: string) =>
    Array.from(element.querySelectorAll(`[data-slot="${key}"] .line`), line => line.textContent);

  it('shows identifier, summary, mode and slots with collapsed logs', () => {
    open();
    answerLogs(withLogs(running(), ['a']));

    expect(element.querySelector('h2')!.textContent).toContain('Night shift');
    expect(field('id')).toBe('3');
    expect(field('summary')).toBe('Running for 5 s');
    expect(field('mode')).toBe('full');
    expect(inSlot('vacuumGripper-1', 'name')).toBe('vacuumGripper');
    expect(inSlot('vacuumGripper-2', 'name')).toBe('vacuumGripper');
    expect(element.textContent).toContain('(vacuumGripper-2)');
    expect(inSlot('vacuumGripper-1', 'processed')).toBe('0 of 2 workpieces');
    expect(inSlot('vacuumGripper-1', 'state')).toBe('GRAB_ITEM');
    expect(lines('vacuumGripper-1')).toEqual([]);
  });

  it('offers the configuration of the shown run as a download', () => {
    open();
    answerLogs(withLogs(running(), []));

    const link = element.querySelector<HTMLAnchorElement>('[data-action="export"]')!;
    expect(link.getAttribute('href')).toBe('/api/simulations/3/export');
    expect(link.hasAttribute('download')).toBeTrue();
  });

  it('keeps the summary outside the scrolling content', () => {
    open();
    answerLogs(withLogs(running(), []));

    expect(element.querySelector('[data-field="summary"]')).not.toBeNull();
    expect(element.querySelector('mat-dialog-content [data-field="summary"]')).toBeNull();
  });

  it('follows the run', () => {
    open();
    answerLogs(withLogs(running(), []));
    const result = { processedPackagesCount: 2 } as SimMachineResult;
    const done = slot('vacuumGripper-1', { currentState: 'FINALIZING', result });

    socket.push({ type: 'simulation', data: running({ state: 'FINISHED', duration: 7, machines: [done] }) });
    fixture.detectChanges();

    expect(field('summary')).toBe('Completed in 7 s');
    expect(inSlot('vacuumGripper-1', 'processed')).toBe('2 of 2 workpieces');
  });

  it('shows the stored log and then every pushed window of the run', () => {
    open();
    answerLogs(withLogs(running(), ['a'], ['x']));
    openLog('vacuumGripper-1');
    expect(lines('vacuumGripper-1')).toEqual(['a']);

    pushLog('vacuumGripper-1', ['a', 'b']);
    pushLog('vacuumGripper-1', ['other run'], 4);

    expect(lines('vacuumGripper-1')).toEqual(['a', 'b']);
  });

  it('keeps a window pushed while the stored run was loading', () => {
    open();
    openLog('vacuumGripper-1');
    openLog('vacuumGripper-2');

    pushLog('vacuumGripper-1', ['newer']);
    answerLogs(withLogs(running(), ['older'], ['stored']));

    expect(lines('vacuumGripper-1')).toEqual(['newer']);
    expect(lines('vacuumGripper-2')).toEqual(['stored']);
  });

  it('loads the logs again after a reconnect', fakeAsync(() => {
    open();
    answerLogs(withLogs(running(), ['a']));
    openLog('vacuumGripper-1');
    pushLog('vacuumGripper-1', ['a', 'b']);

    socket.current.messages.complete();
    tick(2000);
    socket.openAndLoad([], unknownStats(), [running()]);
    answerLogs(withLogs(running(), ['a', 'b', 'c']));

    expect(lines('vacuumGripper-1')).toEqual(['a', 'b', 'c']);
    discardPeriodicTasks();
  }));

  it('says that a run is gone instead of showing another one of the same identifier', fakeAsync(() => {
    open();
    answerLogs(withLogs(running(), ['a']));

    socket.current.messages.complete();
    tick(2000);
    const other = running({ name: 'Another', startTime: '2026-02-02T00:00:00.000' });
    socket.openAndLoad([], unknownStats(), [other]);
    answerLogs(withLogs(other, ['z']));

    expect(field('gone')).toContain('no longer holds');
    expect(field('summary')).toBeUndefined();
    expect(button('stop')).toBeNull();
    discardPeriodicTasks();
  }));

  it('offers stop while running, and shows the stopped run with its log', () => {
    open();
    answerLogs(withLogs(running(), []));
    openLog('vacuumGripper-1');
    expect(button('restart')).toBeNull();

    button('stop')!.click();
    fixture.detectChanges();
    expect(button('stop')!.disabled).toBeTrue();
    const request = http.expectOne('/api/simulations/3/stop');
    expect(request.request.method).toBe('POST');
    request.flush(withLogs(running({ state: 'FAILED', failureReason: 'Stopped by user' }), ['Stopped by user']));
    fixture.detectChanges();

    expect(field('summary')).toBe('Stopped by user after 5 s');
    expect(lines('vacuumGripper-1')).toEqual(['Stopped by user']);
    expect(button('stop')).toBeNull();
    expect(button('restart')).not.toBeNull();
  });

  it('opens the new run on restart and leaves the old one', () => {
    open(running({ state: 'FINISHED' }));
    answerLogs(withLogs(running(), ['old']));
    openLog('vacuumGripper-1');

    button('restart')!.click();
    http.expectOne('/api/simulations/3/restart').flush(running({ simulationId: 4 }));
    fixture.detectChanges();

    expect(field('id')).toBe('4');
    expect(field('summary')).toBe('Running for 5 s');
    expect(lines('vacuumGripper-1')).toEqual([]);
    http.expectOne('/api/simulations/4').flush(withLogs(running({ simulationId: 4 }), ['new']));
    fixture.detectChanges();
    expect(lines('vacuumGripper-1')).toEqual(['new']);
    let known: number[] = [];
    TestBed.inject(LiveDataService).runs$.subscribe(runs => (known = runs!.map(each => each.simulationId)));
    expect(known).toEqual([3, 4]);
  });

  it('shows why an action was refused', () => {
    open();
    answerLogs(withLogs(running(), []));

    button('stop')!.click();
    http.expectOne('/api/simulations/3/stop').flush({ message: 'Run 3 is not running' },
      { status: 409, statusText: 'Conflict' });
    fixture.detectChanges();

    expect(element.querySelector('[role="alert"]')!.textContent).toContain('Run 3 is not running');
    expect(button('stop')!.disabled).toBeFalse();
  });
});
