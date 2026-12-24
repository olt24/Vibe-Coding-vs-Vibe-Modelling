import { ComponentFixture, discardPeriodicTasks, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import type { PlotlyStatic } from 'plotly.js-dist-min';

import { PLOTLY_LOADER } from '../charts/plotly-loader';
import { FakeSockets, activity, allTwins, twin } from '../live/fake-socket.spec';
import { LiveConnection, SOCKET_FACTORY } from '../live/live-connection.service';
import { MACHINES } from '../live/live.model';
import { NO_RUN, runStatus, simulatedMachines } from '../simulation/run-status.spec';
import { MonitoringComponent } from './monitoring.component';

describe('MonitoringComponent', () => {
  let sockets: FakeSockets;
  let plotly: jasmine.SpyObj<PlotlyStatic>;

  beforeEach(() => {
    sockets = new FakeSockets();
    plotly = jasmine.createSpyObj<PlotlyStatic>('plotly', ['react', 'purge']);
    plotly.react.and.resolveTo(undefined);
    TestBed.configureTestingModule({
      providers: [
        provideNoopAnimations(),
        { provide: SOCKET_FACTORY, useValue: sockets.factory },
        { provide: PLOTLY_LOADER, useValue: () => Promise.resolve(plotly) },
      ],
    });
  });

  function open(): { fixture: ComponentFixture<MonitoringComponent>; page: HTMLElement; update: () => void } {
    const fixture = TestBed.createComponent(MonitoringComponent);
    const update = () => {
      tick();
      fixture.detectChanges();
      // Chart draws start during change detection and finish on a later tick.
      tick();
    };
    update();
    return { fixture, page: fixture.nativeElement, update };
  }

  /** Stops the connection's timers at the end of a test. */
  function close(): void {
    TestBed.inject(LiveConnection).ngOnDestroy();
    discardPeriodicTasks();
  }

  const cards = (page: HTMLElement) => Array.from(page.querySelectorAll('app-machine-card'));
  const names = (page: HTMLElement) => cards(page).map((card) => card.querySelector('h2')?.textContent);
  const notice = (page: HTMLElement) => page.querySelector('.connection')?.textContent?.trim() ?? '';

  it('says that it shows live twins and has no refresh button', fakeAsync(() => {
    const { page, update } = open();
    sockets.last.receive({ type: 'liveTwins', data: allTwins() });
    update();

    expect(page.querySelector('h1')?.textContent).toBe('Live twins');
    // The only buttons open the details of a machine.
    const buttons = Array.from(page.querySelectorAll('button')).map((button) => button.textContent?.trim());
    expect(buttons).toEqual(Array(6).fill('Details'));
    close();
  }));

  it('shows the schematic once twins arrive, in step with the cards and marked old with them', fakeAsync(() => {
    const { page, update } = open();
    expect(page.querySelector('app-schematic')).toBeNull();
    sockets.last.receive({ type: 'liveTwins', data: allTwins() });
    update();
    const schematic = page.querySelector('app-schematic')!;
    const state = (name: string) => schematic.querySelector(`.node[data-machine="${name}"]`)?.getAttribute('data-state');
    expect(state('HighBay01')).toBe('IDLE');

    sockets.last.receive({ type: 'liveTwins', data: [twin('HighBay01', {}, 'RUNNING')] });
    update();

    expect(page.querySelector('app-schematic')).toBe(schematic);
    expect(state('HighBay01')).toBe('RUNNING');
    expect(cards(page)[5].querySelector('.state')?.textContent).toBe('RUNNING');
    expect(page.querySelector('.line')?.classList).not.toContain('stale');
    sockets.last.drop();
    update();
    expect(page.querySelector('.line')?.classList).toContain('stale');
    close();
  }));

  const dialogs = () => Array.from(document.querySelectorAll('mat-dialog-container'));

  it('opens one dialog with the details of the clicked machine, and closes it', fakeAsync(() => {
    const { page, update } = open();
    sockets.last.receive({ type: 'liveTwins', data: allTwins() });
    update();
    expect(dialogs().length).toBe(0);

    cards(page)[3].querySelector<HTMLElement>('h2')!.click();
    update();

    expect(dialogs().length).toBe(1);
    expect(dialogs()[0].querySelector('h2')?.textContent).toBe('VacuumGripper01');
    sockets.last.receive({ type: 'liveTwins', data: [twin('VacuumGripper01', { height: 54 }, 'RUNNING')] });
    update();
    expect(dialogs()[0].querySelector('.state')?.textContent).toBe('RUNNING');
    expect(dialogs()[0].textContent).toContain('54 mm');

    dialogs()[0].querySelector<HTMLButtonElement>('button')!.click();
    update();
    tick(1000);
    expect(dialogs().length).toBe(0);
    close();
  }));

  it('opens the dialog from the details button', fakeAsync(() => {
    const { page, update } = open();
    sockets.last.receive({ type: 'liveTwins', data: allTwins() });
    update();

    cards(page)[5].querySelector<HTMLButtonElement>('button.details')!.click();
    update();

    expect(dialogs().length).toBe(1);
    expect(dialogs()[0].querySelector('h2')?.textContent).toBe('HighBay01');
    TestBed.inject(MatDialog).closeAll();
    update();
    tick(1000);
    expect(dialogs().length).toBe(0);
    close();
  }));

  it('shows six cards in process order once the twins arrive', fakeAsync(() => {
    const { page, update } = open();
    expect(cards(page).length).toBe(0);

    sockets.last.receive({ type: 'liveTwins', data: allTwins().reverse() });
    update();

    expect(names(page)).toEqual([...MACHINES]);
    close();
  }));

  it('updates the cards in place, without re-creating any of them or their charts', fakeAsync(() => {
    const { page, update } = open();
    sockets.last.receive({ type: 'liveTwins', data: allTwins() });
    update();
    const before = cards(page);
    const charts = Array.from(page.querySelectorAll('app-plotly-chart'));

    sockets.last.receive({ type: 'liveTwins', data: [twin('HighBay01', { horizontal: 780 }, 'RUNNING')] });
    sockets.last.receive({ type: 'activity', data: activity([true]) });
    update();

    expect(cards(page).every((card, index) => card === before[index])).toBeTrue();
    expect(Array.from(page.querySelectorAll('app-plotly-chart')).every((c, i) => c === charts[i])).toBeTrue();
    expect(before[5].querySelector('.state')?.textContent).toBe('RUNNING');
    expect(before[5].textContent).toContain('780 counts');
    expect(before[5].querySelector('figcaption')?.textContent).toBe('Running in 1 of the last 1 samples');
    expect(plotly.purge).not.toHaveBeenCalled();
    close();
  }));

  it('draws each chart once per activity message and not for twin changes', fakeAsync(() => {
    const { update } = open();
    sockets.last.receive({ type: 'liveTwins', data: allTwins() });
    update();
    plotly.react.calls.reset();

    sockets.last.receive({ type: 'liveTwins', data: [twin('HighBay01', { horizontal: 1 })] });
    update();
    expect(plotly.react).not.toHaveBeenCalled();

    sockets.last.receive({ type: 'activity', data: activity([true]) });
    update();
    expect(plotly.react).toHaveBeenCalledTimes(6);
    close();
  }));

  it('shows when the connection is lost, keeps the values marked as old, and recovers by itself', fakeAsync(() => {
    const { page, update } = open();
    expect(notice(page)).toContain('Connecting to the backend');
    sockets.last.receive({ type: 'liveTwins', data: allTwins() });
    update();
    expect(notice(page)).toBe('');
    expect(page.querySelector('.cards')?.classList).not.toContain('stale');

    sockets.last.drop();
    update();

    expect(notice(page)).toContain('Connection to the backend lost');
    expect(notice(page)).toContain('may be out of date');
    expect(page.querySelector('.cards')?.classList).toContain('stale');
    expect(cards(page).length).toBe(6);

    tick(1000);
    sockets.last.receive({ type: 'liveTwins', data: allTwins() });
    update();
    expect(notice(page)).toBe('');
    expect(page.querySelector('.cards')?.classList).not.toContain('stale');
    close();
  }));

  it('shows the notice when nothing arrives for several seconds', fakeAsync(() => {
    const { page, update } = open();
    sockets.last.receive({ type: 'liveTwins', data: allTwins() });
    update();

    tick(5000);
    update();

    expect(notice(page)).toContain('Connection to the backend lost');
    close();
  }));

  // ---- During a run ----

  const heading = (page: HTMLElement) => page.querySelector('h1')?.textContent;
  const lines = (card: Element) =>
    Array.from(card.querySelectorAll('dl div')).map((row) =>
      `${row.querySelector('dt')?.textContent?.trim()} ${row.querySelector('dd')?.textContent?.trim()}`);
  const captions = (page: HTMLElement) => cards(page).map((card) => card.querySelector('figcaption')?.textContent);
  const states = (page: HTMLElement) => cards(page).map((card) => card.querySelector('.state')?.textContent);
  const nodeState = (page: HTMLElement, name: string) =>
    page.querySelector(`app-schematic .node[data-machine="${name}"]`)?.getAttribute('data-state');
  const simulatedSamples = (runId: number, samples: boolean[]) => ({
    type: 'activity',
    data: activity(samples).map((entry) => ({ ...entry, runId })),
  });
  const aRun = (runId = 3) =>
    runStatus({
      runId,
      machines: simulatedMachines({
        SortingLine01: { state: 'RUNNING', stateName: 'Running', heldPackage: { id: 5, colour: 'RED' } },
        HighBay01: { state: 'OVERHEATED', stateName: 'StoringPacket', heldPackage: { id: 2, colour: 'WHITE' } },
      }),
    });

  /** A view that shows live twins with their activity. */
  function openLive() {
    const view = open();
    sockets.last.receive({ type: 'liveTwins', data: allTwins() });
    sockets.last.receive({ type: 'activity', data: activity([true, true]) });
    sockets.last.receive({ type: 'run', data: NO_RUN });
    view.update();
    const send = (message: unknown) => {
      sockets.last.receive(message);
      view.update();
    };
    return { ...view, send, run: (status: unknown) => send({ type: 'run', data: status }) };
  }

  it('switches to the simulated twins when a run starts, and says so', fakeAsync(() => {
    const { page, run, send } = openLive();
    expect(heading(page)).toBe('Live twins');
    expect(page.querySelector('app-schematic .legend')).toBeNull();

    run(aRun());
    send(simulatedSamples(3, [false, false, true]));

    expect(heading(page)).toBe('Simulated twins');
    expect(page.querySelector('header')?.textContent).toContain('Run 3');
    expect(page.querySelector('header')?.textContent).toContain('simulation');
    expect(states(page)).toEqual(['RUNNING', 'IDLE', 'IDLE', 'IDLE', 'IDLE', 'OVERHEATED']);
    expect(lines(cards(page)[0])).toEqual(['Model state Running', 'Package 5 (RED)']);
    expect(lines(cards(page)[1])).toEqual(['Model state WaitingIncoming', 'Package none']);
    expect(captions(page)).toEqual(Array(6).fill('Running in 1 of the last 3 samples'));
    expect(nodeState(page, 'HighBay01')).toBe('OVERHEATED');
    expect(Array.from(page.querySelectorAll('.legend li')).map((li) => li.getAttribute('data-package'))).toEqual([
      '2', '5',
    ]);
    expect(page.querySelectorAll('app-schematic .package').length).toBe(2);
    close();
  }));

  it('never shows live samples or those of an earlier run on a simulated twin', fakeAsync(() => {
    const { page, run, send } = openLive();

    run(aRun(3));
    expect(captions(page)).toEqual(Array(6).fill('No activity samples yet'));
    send(simulatedSamples(3, [true]));
    run(aRun(4));

    expect(captions(page)).toEqual(Array(6).fill('No activity samples yet'));
    send({ type: 'activity', data: activity([true, true, true]) });
    expect(captions(page)).toEqual(Array(6).fill('No activity samples yet'));
    close();
  }));

  it('does not show live changes during a run, and shows the current ones as soon as it ends', fakeAsync(() => {
    const { page, run, send } = openLive();
    run(aRun());

    send({ type: 'liveTwins', data: [twin('HighBay01', { horizontal: 321 }, 'RUNNING')] });
    send({ type: 'activity', data: activity([true, true, true, true]) });

    expect(page.textContent).not.toContain('321');
    expect(states(page)[5]).toBe('OVERHEATED');
    expect(nodeState(page, 'HighBay01')).toBe('OVERHEATED');
    send(simulatedSamples(3, [false]));

    run(runStatus({ running: false, machines: simulatedMachines() }));

    expect(heading(page)).toBe('Live twins');
    expect(lines(cards(page)[5])[0]).toBe('Horizontal 321 counts');
    expect(states(page)[5]).toBe('RUNNING');
    expect(nodeState(page, 'HighBay01')).toBe('RUNNING');
    expect(captions(page)).toEqual(Array(6).fill('Running in 4 of the last 4 samples'));
    expect(page.querySelector('app-schematic .legend')).toBeNull();
    expect(page.querySelectorAll('app-schematic .package').length).toBe(0);
    close();
  }));

  it('keeps the same cards, charts and schematic when it switches and while the run goes on', fakeAsync(() => {
    const { page, run } = openLive();
    const parts = () => Array.from(page.querySelectorAll('app-machine-card, app-plotly-chart, app-schematic'));
    const before = parts();

    run(aRun());
    plotly.react.calls.reset();
    run(aRun());
    run({ ...aRun(), machines: simulatedMachines({ ConveyorBelt01: { state: 'RUNNING' } }) });

    expect(plotly.react).withContext('no chart is redrawn without new samples').not.toHaveBeenCalled();
    run(runStatus({ running: false }));

    expect(parts().length).toBe(13);
    expect(parts().every((part, i) => part === before[i])).toBeTrue();
    expect(plotly.purge).not.toHaveBeenCalled();
    close();
  }));

  it('shows a run that was already active when the view was opened', fakeAsync(() => {
    const { page, update } = open();
    sockets.last.receive({ type: 'run', data: aRun() });
    update();

    expect(heading(page)).toBe('Simulated twins');
    expect(names(page)).toEqual([...MACHINES]);
    close();
  }));

  it('keeps showing the simulated twins, marked as old, while the connection is lost', fakeAsync(() => {
    const { page, update, run } = openLive();
    run(aRun());

    sockets.last.drop();
    update();

    expect(heading(page)).toBe('Simulated twins');
    expect(page.querySelector('.cards')?.classList).toContain('stale');
    expect(page.querySelector('.line')?.classList).toContain('stale');
    expect(notice(page)).toContain('may be out of date');
    tick(1000);
    sockets.last.receive({ type: 'run', data: NO_RUN });
    update();
    expect(heading(page)).toBe('Live twins');
    close();
  }));
});
