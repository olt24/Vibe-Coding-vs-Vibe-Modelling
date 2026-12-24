import { ComponentFixture, discardPeriodicTasks, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

import { FakeSockets, twin } from '../live/fake-socket.spec';
import { LiveConnection, SOCKET_FACTORY } from '../live/live-connection.service';
import { SimulatedMachine } from '../live/live.model';
import { NO_RUN, runStatus, simulatedMachines } from '../simulation/run-status.spec';
import { INITIAL } from './machine-attributes.spec';
import { MachineDetailsComponent } from './machine-details.component';

/** The attributes the dialog must list, per type: SRS Table 3.1. */
const TYPES: [string, string, string[]][] = [
  ['sorting line', 'SortingLine01', ['conveyorRunning', 'colorPresent', 'ejectedToBranch']],
  ['vacuum gripper', 'VacuumGripper01', ['rotation', 'height', 'forward']],
  ['conveyor belt', 'ConveyorBelt01', ['forward', 'conveyorRunning']],
  [
    'multi-processing station', 'MultiProcessing01',
    ['gripperPosition', 'turntablePosVacuum', 'turntablePosBelt', 'turntablePosSaw', 'sensOven', 'ovenLight',
      'compressorOn'],
  ],
  [
    'high bay', 'HighBay01',
    ['cantileverForward', 'cantileverBackward', 'cantileverUp', 'cantileverDown', 'conveyorForward',
      'conveyorBackward', 'horizontal', 'height'],
  ],
];

describe('MachineDetailsComponent', () => {
  let sockets: FakeSockets;
  let fixture: ComponentFixture<MachineDetailsComponent>;
  let element: HTMLElement;

  /** Must run inside fakeAsync. */
  function open(machineName: string): void {
    sockets = new FakeSockets();
    TestBed.configureTestingModule({
      providers: [
        { provide: SOCKET_FACTORY, useValue: sockets.factory },
        { provide: MAT_DIALOG_DATA, useValue: { machineName } },
      ],
    });
    fixture = TestBed.createComponent(MachineDetailsComponent);
    element = fixture.nativeElement;
    fixture.detectChanges();
  }

  function receive(...twins: ReturnType<typeof twin>[]): void {
    sockets.last.receive({ type: 'liveTwins', data: twins });
    fixture.detectChanges();
  }

  function close(): void {
    TestBed.inject(LiveConnection).ngOnDestroy();
    discardPeriodicTasks();
  }

  const names = () => Array.from(element.querySelectorAll('tbody th')).map((cell) => cell.textContent?.trim());
  const values = () => Array.from(element.querySelectorAll('tbody td')).map((cell) => cell.textContent?.trim());
  const state = () => element.querySelector('.state')?.textContent?.trim();

  for (const [type, machine, attributes] of TYPES) {
    it(`lists the name, the state and every attribute of a ${type}`, fakeAsync(() => {
      open(machine);

      receive(twin(machine, INITIAL[machine]));

      expect(element.querySelector('h2')?.textContent).toBe(machine);
      expect(state()).toBe('IDLE');
      expect(names()).toEqual(attributes);
      // Initial values are false, 0 or none, and every one of them is shown.
      expect(values().length).toBe(attributes.length);
      for (const value of values()) {
        expect(value).toMatch(/^(false|none|0\.0°|0 mm|0 counts)$/);
      }
      close();
    }));
  }

  it('follows the twin while it is open', fakeAsync(() => {
    open('MultiProcessing01');
    receive(twin('MultiProcessing01', INITIAL['MultiProcessing01']));
    const rows = Array.from(element.querySelectorAll('tbody tr'));

    receive(
      twin('MultiProcessing01', { ...INITIAL['MultiProcessing01'], gripperPosition: 'OVEN', sensOven: true }, 'RUNNING'),
    );

    expect(state()).toBe('RUNNING');
    expect(element.querySelector('.state')?.getAttribute('data-state')).toBe('RUNNING');
    expect(values()).toEqual(['OVEN', 'false', 'false', 'false', 'true', 'false', 'false']);
    // Updated, not rebuilt.
    expect(Array.from(element.querySelectorAll('tbody tr')).every((row, i) => row === rows[i])).toBeTrue();
    close();
  }));

  it('is not changed by other machines', fakeAsync(() => {
    open('ConveyorBelt01');
    receive(twin('ConveyorBelt01', INITIAL['ConveyorBelt01']));

    receive(twin('HighBay01', INITIAL['HighBay01'], 'RUNNING'));

    expect(state()).toBe('IDLE');
    expect(names()).toEqual(['forward', 'conveyorRunning']);
    close();
  }));

  it('says so when there is no data yet', fakeAsync(() => {
    open('HighBay01');

    expect(element.textContent).toContain('No data from this machine yet.');
    expect(element.querySelector('table')).toBeNull();
    close();
  }));

  it('says that its values may be out of date while the connection is lost', fakeAsync(() => {
    open('ConveyorBelt01');
    receive(twin('ConveyorBelt01', INITIAL['ConveyorBelt01']));
    expect(element.textContent).not.toContain('out of date');

    sockets.last.drop();
    fixture.detectChanges();

    expect(element.textContent).toContain('Connection to the backend lost. These values may be out of date.');
    expect(names().length).toBe(2);

    tick(1000);
    receive(twin('ConveyorBelt01', INITIAL['ConveyorBelt01']));
    expect(element.textContent).not.toContain('out of date');
    close();
  }));

  // ---- During a run ----

  function receiveRun(status: unknown): void {
    sockets.last.receive({ type: 'run', data: status });
    fixture.detectChanges();
  }

  const field = (name: string) => element.querySelector(`[data-field="${name}"]`)?.textContent?.trim();
  const caption = () => element.querySelector('caption')?.textContent?.trim();
  const liveGripper = (height: number, state = 'IDLE') =>
    twin('VacuumGripper01', { ...INITIAL['VacuumGripper01'], height }, state);
  const gripper = (values: Partial<SimulatedMachine>) =>
    runStatus({ machines: simulatedMachines({ VacuumGripper01: values }) });

  it('shows the simulated state, state name, package, overload and counter during a run', fakeAsync(() => {
    open('VacuumGripper01');
    receive(liveGripper(54));

    receiveRun(
      gripper({
        state: 'RUNNING', stateName: 'ConveyorToMultiIncoming', heldPackage: { id: 12, colour: 'BLUE' },
        heatLevel: 7, overloadPercentage: 35, overheatingCounter: 2,
      }),
    );

    expect(element.querySelector('.state-line')?.textContent).toContain('Simulated state');
    expect(state()).toBe('RUNNING');
    expect(element.querySelector('.simulated h3')?.textContent).toBe('Simulated, run 3');
    expect(['state-name', 'held-package', 'overload', 'overheating-counter'].map(field)).toEqual([
      'ConveyorToMultiIncoming', '12 (BLUE)', '35 %', '2',
    ]);
    close();
  }));

  it('shows an overload of 0 %, a counter of 0 and no package as such', fakeAsync(() => {
    open('VacuumGripper01');

    receiveRun(gripper({}));

    expect(['held-package', 'overload', 'overheating-counter'].map(field)).toEqual(['none', '0 %', '0']);
    expect(element.textContent).toContain('No live data from this machine yet.');
    close();
  }));

  it('shows every attribute with its live value under a heading that says so', fakeAsync(() => {
    open('VacuumGripper01');
    receive(liveGripper(54, 'RUNNING'));
    receiveRun(gripper({ state: 'IDLE' }));

    expect(caption()).toBe('Live values of the real line, not simulated');
    expect(names()).toEqual(['rotation', 'height', 'forward']);
    expect(values()).toEqual(['0.0°', '54 mm', '0 mm']);
    // The state is the simulated one, although the live machine is running.
    expect(state()).toBe('IDLE');
    close();
  }));

  it('changes live values with live messages and simulated values with the run only', fakeAsync(() => {
    open('VacuumGripper01');
    receive(liveGripper(1));
    receiveRun(gripper({ stateName: 'Idle2', overloadPercentage: 10 }));

    receive(liveGripper(2, 'RUNNING'));

    expect(values()[1]).toBe('2 mm');
    expect(['state-name', 'overload'].map(field)).toEqual(['Idle2', '10 %']);
    expect(state()).toBe('IDLE');

    receiveRun(gripper({ state: 'OVERHEATED', stateName: 'Idle3', overloadPercentage: 0, overheatingCounter: 1 }));

    expect(['state-name', 'overload', 'overheating-counter'].map(field)).toEqual(['Idle3', '0 %', '1']);
    expect(state()).toBe('OVERHEATED');
    expect(values()[1]).toBe('2 mm');
    close();
  }));

  it('returns to the live twin when the run ends, with no overload or counter', fakeAsync(() => {
    open('VacuumGripper01');
    receive(liveGripper(54, 'RUNNING'));
    receiveRun(gripper({ heatLevel: 7, overloadPercentage: 35 }));
    receive(liveGripper(60, 'RUNNING'));

    receiveRun(runStatus({ running: false, machines: simulatedMachines() }));

    expect(element.querySelector('.simulated')).toBeNull();
    expect(field('overload')).toBeUndefined();
    expect(element.textContent).not.toContain('Overheating counter');
    expect(element.querySelector('.state-line')?.textContent).not.toContain('Simulated');
    expect(state()).toBe('RUNNING');
    expect(caption()).toBe('Live values');
    expect(values()[1]).toBe('60 mm');
    close();
  }));

  it('shows no overload and no counter without a run', fakeAsync(() => {
    open('VacuumGripper01');
    receive(liveGripper(54));
    receiveRun(NO_RUN);

    expect(element.querySelector('.simulated')).toBeNull();
    expect(caption()).toBe('Live values');
    close();
  }));
});
