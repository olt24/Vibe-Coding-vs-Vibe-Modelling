import { OverlayContainer } from '@angular/cdk/overlay';
import { TestBed, fakeAsync, flush } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { PLOTLY_LOADER } from '../chart/plotly-chart.component';
import { FakeSockets, allTwins, twin } from '../live/fake-socket.testing';
import { SOCKET_FACTORY } from '../live/live-connection.service';
import { MACHINES } from '../live/live.model';
import { activeRun, idleRun, simulatedMachines } from '../simulation/run.testing';
import { MonitoringComponent } from './monitoring.component';

describe('MonitoringComponent', () => {
  let sockets: FakeSockets;

  beforeEach(() => {
    sockets = new FakeSockets();
    TestBed.configureTestingModule({
      providers: [
        provideNoopAnimations(),
        { provide: SOCKET_FACTORY, useValue: sockets.factory },
        {
          provide: PLOTLY_LOADER,
          useValue: () => Promise.resolve({ react: () => Promise.resolve(), purge: () => {} })
        }
      ]
    });
  });

  afterEach(() => TestBed.inject(OverlayContainer).ngOnDestroy());

  const dialogs = () => Array.from(document.querySelectorAll('mat-dialog-container'));

  function view() {
    const fixture = TestBed.createComponent(MonitoringComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const text = () => element.textContent?.replace(/\s+/g, ' ') ?? '';
    const cards = () => Array.from(element.querySelectorAll('app-machine-card'));
    const names = () => cards().map((card) => card.querySelector('mat-card-title')?.textContent?.trim());
    const receive = (type: string, data: unknown) => {
      sockets.latest.send(type, data);
      fixture.detectChanges();
    };
    return { fixture, element, text, cards, names, receive };
  }

  it('says that it shows live twins and has no control to refresh', () => {
    const { text, element, receive } = view();
    receive('liveTwins', allTwins());

    expect(text()).toContain('Showing live twins');
    expect(element.querySelector('input, select, form, a')).toBeNull();
    // The only buttons are the ones that open a machine's details.
    const buttons = Array.from(element.querySelectorAll('button, [role="button"]'));
    expect(buttons.map((button) => button.textContent!.trim())).toEqual([...MACHINES]);
    expect(buttons.every((button) => button.closest('mat-card-title') !== null)).toBeTrue();
  });

  it('says that it is connecting and shows no cards before the first data', () => {
    const { text, cards } = view();

    expect(text()).toContain('Connecting to the backend');
    expect(cards().length).toBe(0);
  });

  it('shows six cards in process order', () => {
    const { names, receive, fixture, text } = view();
    sockets.latest.open();
    fixture.detectChanges();

    receive('liveTwins', allTwins().reverse());

    expect(names()).toEqual([...MACHINES]);
    expect(text()).not.toContain('Connecting');
    expect(text()).not.toContain('lost');
  });

  it('shows no schematic before the first data', () => {
    const { element } = view();

    expect(element.querySelector('app-line-schematic, svg')).toBeNull();
  });

  it('shows the schematic of the live twins and updates it from messages, without packages', () => {
    const { element, receive } = view();
    receive('liveTwins', allTwins());
    const schematic = element.querySelector('app-line-schematic');
    const state = (machine: string) =>
      element.querySelector(`app-line-schematic .node[data-machine="${machine}"]`)?.getAttribute('data-state');
    expect(state('SortingLine01')).toBe('IDLE');

    receive('liveTwins', [twin('SortingLine01', { state: 'RUNNING' })]);

    expect(element.querySelector('app-line-schematic')).toBe(schematic);
    expect(state('SortingLine01')).toBe('RUNNING');
    expect(state('HighBay01')).toBe('IDLE');
    expect(element.querySelector('.package, .legend, circle')).toBeNull();
  });

  for (const [how, selector] of [['the card', '.summary'], ['the machine name', 'mat-card-title button']]) {
    it(`opens exactly one dialog for the machine on a click on ${how}, which can be closed`, fakeAsync(() => {
      const { cards, receive, fixture } = view();
      receive('liveTwins', allTwins());
      expect(dialogs().length).toBe(0);

      cards()[4].querySelector<HTMLElement>(selector)!.click();
      fixture.detectChanges();
      flush();

      expect(dialogs().length).toBe(1);
      expect(dialogs()[0].querySelector('h2')!.textContent!.trim()).toBe('MultiProcessing01');
      expect(dialogs()[0].querySelectorAll('.attribute').length).toBe(7);

      dialogs()[0].querySelector<HTMLButtonElement>('mat-dialog-actions button')!.click();
      fixture.detectChanges();
      flush();

      expect(dialogs().length).toBe(0);
    }));
  }

  it('updates cards in place, without creating them again', () => {
    const { cards, receive } = view();
    receive('liveTwins', allTwins());
    const before = cards();

    receive('liveTwins', [twin('VacuumGripper01', { state: 'RUNNING' }, { height: 77 })]);
    receive('activity', [{ machineName: 'VacuumGripper01', running: [true] }]);

    const after = cards();
    expect(after.length).toBe(6);
    after.forEach((card, index) => expect(card).toBe(before[index]));
    expect(after[3].textContent).toContain('RUNNING');
    expect(after[3].textContent).toContain('77 mm');
    expect(after[3].textContent).toContain('Running in 1 of the last 1 s');
    expect(after[2].textContent).toContain('No activity samples yet');
  });

  it('says that the connection is lost, keeps the last values marked as outdated, and recovers', () => {
    const { text, cards, receive, fixture, element } = view();
    sockets.latest.open();
    receive('liveTwins', allTwins());

    sockets.latest.drop();
    fixture.detectChanges();

    expect(element.querySelector('[role="alert"]')?.textContent).toContain('Connection to the backend lost');
    expect(cards().length).toBe(6);
    expect(element.querySelector('.live-data')?.classList).toContain('outdated');
    // The schematic keeps the last states and is marked with the cards.
    expect(element.querySelectorAll('.live-data.outdated app-line-schematic .node[data-state="IDLE"]').length)
      .toBe(6);

    sockets.latest.open();
    fixture.detectChanges();

    expect(text()).not.toContain('lost');
    expect(element.querySelector('.live-data')?.classList).not.toContain('outdated');
    fixture.destroy();
    TestBed.resetTestingModule(); // stops the pending reconnect
  });
  // ---- During a run -----------------------------------------------------------

  /** The view with live twins, the high bay running, and no run yet; and what it shows. */
  function watching() {
    const shown = view();
    sockets.latest.open();
    shown.receive('liveTwins', allTwins().map((t) =>
      t.machineName === 'HighBay01' ? twin('HighBay01', { state: 'RUNNING' }, { height: 7 }) : t));
    shown.receive('activity', MACHINES.map((machineName) =>
      ({ machineName, running: [machineName === 'HighBay01'], simulated: null })));
    shown.receive('run', idleRun());
    const { element } = shown;
    const label = () => element.querySelector('.source')!.textContent!.replace(/\s+/g, ' ').trim();
    const states = () => shown.cards().map((card) => card.querySelector('.state')!.textContent!.trim());
    const nodeStates = () => MACHINES.map((name) =>
      element.querySelector(`.node[data-machine="${name}"]`)!.getAttribute('data-state'));
    const card = (name: string) => shown.cards()[MACHINES.indexOf(name as never)].textContent!.replace(/\s+/g, ' ');
    const packages = () => Array.from(element.querySelectorAll('svg .package'))
      .map((drawn) => drawn.getAttribute('data-package'));
    return { ...shown, label, states, nodeStates, card, packages };
  }

  /** A run in which the sorting line runs with package 4. */
  function run(runId = 3) {
    return activeRun({
      runId,
      machines: simulatedMachines({
        SortingLine01: { state: 'RUNNING', stateName: 'Running', heldPackage: { id: 4, colour: 'BLUE' } }
      })
    });
  }

  const LIVE_STATES = ['IDLE', 'IDLE', 'IDLE', 'IDLE', 'IDLE', 'RUNNING'];
  const SIMULATED_STATES = ['RUNNING', 'IDLE', 'IDLE', 'IDLE', 'IDLE', 'IDLE'];

  it('shows live twins and says so while no run is active', () => {
    const { label, states, element } = watching();

    expect(label()).toBe('Showing live twins: the current state of the production line.');
    expect(element.querySelector('.source')!.getAttribute('data-source')).toBe('live');
    expect(states()).toEqual(LIVE_STATES);
    expect(element.querySelector('.package, .legend')).toBeNull();
  });

  it('shows only the simulated twins once a run is active, in the same cards, and says so', () => {
    const { receive, label, states, nodeStates, card, packages, cards, element, text } = watching();
    const before = cards();

    receive('run', run());

    expect(label()).toBe('Showing simulated twins of run 3: the simulation, not the real line.');
    expect(element.querySelector('.source')!.getAttribute('data-source')).toBe('simulated');
    expect(text()).not.toContain('live twins');
    expect(states()).toEqual(SIMULATED_STATES);
    expect(nodeStates()).toEqual(SIMULATED_STATES);
    expect(card('SortingLine01')).toContain('State nameRunning');
    expect(card('SortingLine01')).toContain('Package4, BLUE');
    expect(card('HighBay01')).not.toContain('counts');
    expect(packages()).toEqual(['4']);
    expect(element.querySelector('.legend')!.textContent).toContain('SortingLine01');
    cards().forEach((shown, index) => expect(shown).toBe(before[index]));
  });

  it('is not changed by live messages during a run, and shows them once it has ended', () => {
    const { receive, label, states, nodeStates, card, cards, element } = watching();
    const before = cards();
    receive('run', run());

    receive('liveTwins', [twin('HighBay01', { state: 'IDLE' }, { height: 99 }),
      twin('ConveyorBelt01', { state: 'RUNNING' })]);

    expect(states()).toEqual(SIMULATED_STATES);
    expect(nodeStates()).toEqual(SIMULATED_STATES);
    expect(card('HighBay01')).not.toContain('99');

    receive('run', idleRun());

    expect(label()).toContain('Showing live twins');
    expect(states()).toEqual(['IDLE', 'IDLE', 'RUNNING', 'IDLE', 'IDLE', 'IDLE']);
    expect(nodeStates()).toEqual(states());
    expect(card('HighBay01')).toContain('99 counts');
    expect(element.querySelector('.package, .legend')).toBeNull();
    cards().forEach((shown, index) => expect(shown).toBe(before[index]));
  });

  it('charts the activity of the twins it shows, and never that of another run', () => {
    const { receive, card } = watching();
    const activity = (live: boolean[], simulated: { runId: number; running: boolean[] } | null) =>
      MACHINES.map((machineName) => ({ machineName, running: live, simulated }));
    receive('activity', activity([true, true, true], null));

    // The run is shown before its first sample has arrived.
    receive('run', run(3));
    expect(card('SortingLine01')).toContain('No activity samples yet');

    receive('activity', activity([true, true, true, true], { runId: 3, running: [true, false] }));
    expect(card('SortingLine01')).toContain('Running in 1 of the last 2 s');

    // The next run begins before the backend has sent anything of it.
    receive('run', run(4));
    expect(card('SortingLine01')).toContain('No activity samples yet');
    receive('activity', activity([true, true, true, true, true], { runId: 4, running: [true] }));
    expect(card('SortingLine01')).toContain('Running in 1 of the last 1 s');

    // After the run the live samples are there at once, without waiting for another message.
    receive('run', idleRun());
    expect(card('SortingLine01')).toContain('Running in 5 of the last 5 s');
  });

  it('follows the run: states and packages change with every message', () => {
    const { receive, states, packages, element } = watching();
    receive('run', run());

    receive('run', activeRun({
      machines: simulatedMachines({ VacuumGripper02: { state: 'RUNNING', heldPackage: { id: 4, colour: 'BLUE' } } })
    }));

    expect(states()).toEqual(['IDLE', 'RUNNING', 'IDLE', 'IDLE', 'IDLE', 'IDLE']);
    expect(packages()).toEqual(['4']);
    expect(element.querySelector('.legend')!.textContent).toContain('VacuumGripper02');
  });

  it('keeps showing the simulated twins, as such and marked as outdated, while the connection is lost', () => {
    const { receive, label, states, fixture, element } = watching();
    receive('run', run());

    sockets.latest.drop();
    fixture.detectChanges();

    expect(label()).toContain('simulated twins of run 3');
    expect(states()).toEqual(SIMULATED_STATES);
    expect(element.querySelector('[role="alert"]')!.textContent).toContain('may be outdated');
    expect(element.querySelector('.live-data')!.classList).toContain('outdated');
    fixture.destroy();
    TestBed.resetTestingModule(); // stops the pending reconnect
  });
});
