import { ApplicationRef } from '@angular/core';
import { discardPeriodicTasks, fakeAsync, flush, TestBed, tick } from '@angular/core/testing';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { activeRunStatus, allTwins, FakeSocket, fakeSockets, simulatedMachines, twin } from '../live/fake-socket.testing';
import { LiveConnectionService } from '../live/live-connection.service';
import { MachineName, Twin } from '../live/twin.model';
import { MachineDetailsComponent } from './machine-details.component';

/** SRS Table 3.1 for each of the five machine types, with the initial values. */
const SORTING_LINE = ['conveyorRunning: false', 'colorPresent: none', 'ejectedToBranch: none'];
const VACUUM_GRIPPER = ['rotation: 0.0°', 'height: 0 mm', 'forward: 0 mm'];
const CONVEYOR_BELT = ['forward: false', 'conveyorRunning: false'];
const MULTI_PROCESSING = [
  'gripperPosition: none', 'turntablePosVacuum: false', 'turntablePosBelt: false', 'turntablePosSaw: false',
  'sensOven: false', 'ovenLight: false', 'compressorOn: false',
];
const HIGH_BAY = [
  'cantileverForward: false', 'cantileverBackward: false', 'cantileverUp: false', 'cantileverDown: false',
  'conveyorForward: false', 'conveyorBackward: false', 'horizontal: 0 counts', 'height: 0 counts',
];

describe('MachineDetailsComponent', () => {
  let sockets: FakeSocket[];

  function open(machineName: MachineName, twins: Twin[] = allTwins()): void {
    const fake = fakeSockets();
    sockets = fake.sockets;
    TestBed.configureTestingModule({ imports: [MatDialogModule], providers: [fake.provider, provideNoopAnimations()] });
    TestBed.inject(LiveConnectionService);
    receive(twins);
    TestBed.inject(MatDialog).open(MachineDetailsComponent, { data: { machineName } });
    render();
  }

  function render(): void {
    TestBed.inject(ApplicationRef).tick();
    tick();
  }

  function receive(twins: Twin[]): void {
    sockets.at(-1)!.send('liveTwins', twins);
    render();
  }

  function close(): void {
    // First, as its reconnect timers would never let flush() finish.
    TestBed.inject(LiveConnectionService).ngOnDestroy();
    TestBed.inject(MatDialog).closeAll();
    render();
    flush();
    discardPeriodicTasks();
  }

  const dialog = () => document.querySelector<HTMLElement>('app-machine-details')!;
  const rows = () => Array.from(dialog().querySelectorAll('dl div'), (row) =>
    `${row.querySelector('dt')?.textContent?.trim()}: ${row.querySelector('dd')?.textContent?.trim()}`);
  const state = () => dialog().querySelector('.state-text')?.textContent?.trim();
  const notice = () => dialog().querySelector('[role="status"]')?.textContent?.trim();

  const source = () => dialog().querySelector('.source')!.textContent!.replace(/\s+/g, ' ').trim();
  const rowsOf = (list: string) => Array.from(dialog().querySelectorAll(`dl.${list} div`), (row) =>
    `${row.querySelector('dt')?.textContent?.trim()}: ${row.querySelector('dd')?.textContent?.trim()}`);

  function receiveRun(run: unknown): void {
    sockets.at(-1)!.send('run', run);
    render();
  }

  /** Run 3 with a heated gripper that holds package 12. */
  const heatedRun = () => activeRunStatus({
    machines: simulatedMachines({
      VacuumGripper01: {
        state: 'OVERHEATED',
        stateName: 'IdleToConveyor',
        heldPackage: { id: 12, colour: 'WHITE' },
        heatLevel: 7,
        overloadPercent: 35,
        overheatingCounter: 2,
      },
    }),
  });

  it('shows the simulated twin during a run, with its live attributes under their own heading', fakeAsync(() => {
    open('VacuumGripper01', [twin('VacuumGripper01', { state: 'RUNNING', attributes: { height: 54 } })]);

    receiveRun(heatedRun());

    expect(source()).toBe('Simulated twin of run 3');
    expect(state()).toBe('OVERHEATED');
    expect(rowsOf('simulation')).toEqual([
      'State name: IdleToConveyor', 'Held package: 12 (WHITE)', 'Overload: 35 %', 'Overheating counter: 2',
    ]);
    expect(dialog().querySelector('h3')!.textContent).toBe('Live values');
    expect(rowsOf('attributes')).toEqual(['rotation: 0.0°', 'height: 54 mm', 'forward: 0 mm']);
    // The heading stands between the two.
    const order = Array.from(dialog().querySelectorAll('dl, h3'), (element) => element.className || element.tagName);
    expect(order).toEqual(['simulation', 'H3', 'attributes']);
    close();
  }));

  it('follows live values and the run separately while open', fakeAsync(() => {
    open('VacuumGripper01');
    receiveRun(heatedRun());

    receive([twin('VacuumGripper01', { attributes: { height: 99 } })]);

    expect(rowsOf('attributes')).toContain('height: 99 mm');
    expect(rowsOf('simulation')).toContain('Overload: 35 %');
    expect(state()).toBe('OVERHEATED');

    receiveRun(activeRunStatus());

    expect(rowsOf('simulation')).toEqual([
      'State name: Idle', 'Held package: none', 'Overload: 0 %', 'Overheating counter: 0',
    ]);
    expect(rowsOf('attributes')).toContain('height: 99 mm');
    close();
  }));

  it('changes over when a run starts or ends while it is open', fakeAsync(() => {
    open('VacuumGripper01', [twin('VacuumGripper01', { state: 'RUNNING' })]);
    expect(source()).toBe('Live twin');

    receiveRun(heatedRun());
    expect(source()).toBe('Simulated twin of run 3');

    receiveRun({ ...heatedRun(), running: false });

    expect(source()).toBe('Live twin');
    expect(state()).toBe('RUNNING');
    expect(dialog().querySelector('dl.simulation')).toBeNull();
    expect(dialog().querySelector('h3')).toBeNull();
    expect(dialog().textContent).not.toContain('Overload');
    expect(dialog().textContent).not.toContain('Overheating');
    close();
  }));

  const initial: [MachineName, string[]][] = [
    ['SortingLine01', SORTING_LINE],
    ['VacuumGripper02', VACUUM_GRIPPER],
    ['ConveyorBelt01', CONVEYOR_BELT],
    ['VacuumGripper01', VACUUM_GRIPPER],
    ['MultiProcessing01', MULTI_PROCESSING],
    ['HighBay01', HIGH_BAY],
  ];
  for (const [machineName, expected] of initial) {
    it(`names ${machineName}, its state and every attribute, with false, 0 and none shown`, fakeAsync(() => {
      open(machineName);

      expect(dialog().querySelector('h2')?.textContent?.trim()).toBe(machineName);
      expect(dialog().textContent).toContain('Live twin');
      expect(state()).toBe('IDLE');
      expect(rows()).toEqual(expected);
      close();
    }));
  }

  const set: [MachineName, Twin['attributes'], string[]][] = [
    ['SortingLine01', { conveyorRunning: true, colorPresent: 'BLUE', ejectedToBranch: 'LEFT' },
      ['conveyorRunning: true', 'colorPresent: BLUE', 'ejectedToBranch: LEFT']],
    ['VacuumGripper01', { rotation: 124.70588235294053, height: 54, forward: 124 },
      ['rotation: 124.7°', 'height: 54 mm', 'forward: 124 mm']],
    ['ConveyorBelt01', { forward: true, conveyorRunning: true }, ['forward: true', 'conveyorRunning: true']],
    ['MultiProcessing01', { gripperPosition: 'OVEN', turntablePosSaw: true, compressorOn: true },
      ['gripperPosition: OVEN', 'turntablePosVacuum: false', 'turntablePosBelt: false', 'turntablePosSaw: true',
        'sensOven: false', 'ovenLight: false', 'compressorOn: true']],
    ['HighBay01', { cantileverUp: true, horizontal: 1500, height: -12.5 },
      ['cantileverForward: false', 'cantileverBackward: false', 'cantileverUp: true', 'cantileverDown: false',
        'conveyorForward: false', 'conveyorBackward: false', 'horizontal: 1500 counts', 'height: -12.5 counts']],
  ];
  for (const [machineName, attributes, expected] of set) {
    it(`shows the current values of ${machineName}`, fakeAsync(() => {
      open(machineName, allTwins().map((t) => (t.machineName === machineName ? twin(machineName, { attributes }) : t)));

      expect(rows()).toEqual(expected);
      close();
    }));
  }

  it('shows changes of its machine while open, and only of its machine', fakeAsync(() => {
    open('ConveyorBelt01');
    const element = dialog();

    receive([twin('ConveyorBelt01', { state: 'RUNNING', attributes: { conveyorRunning: true } })]);

    expect(state()).toBe('RUNNING');
    expect(rows()).toEqual(['forward: false', 'conveyorRunning: true']);

    receive([twin('SortingLine01', { state: 'OVERHEATED', attributes: { conveyorRunning: false } })]);

    expect(state()).toBe('RUNNING');
    expect(rows()).toEqual(['forward: false', 'conveyorRunning: true']);
    expect(dialog()).toBe(element);
    close();
  }));

  it('says when its values may be out of date, until current ones are there again', fakeAsync(() => {
    open('HighBay01');
    expect(notice()).toBe('');

    sockets[0].drop();
    render();

    expect(notice()).toContain('Connection to the backend lost. Reconnecting…');
    expect(notice()).toContain('The values shown may be out of date.');
    expect(dialog().querySelector('.values')?.classList).toContain('stale');
    expect(rows().length).toBe(8);

    tick(1000);
    expect(sockets.length).toBe(2);
    expect(notice()).toContain('lost');
    receive(allTwins().map((t) =>
      t.machineName === 'HighBay01' ? twin('HighBay01', { attributes: { horizontal: 7 } }) : t));

    expect(notice()).toBe('');
    expect(dialog().querySelector('.values')?.classList).not.toContain('stale');
    expect(rows()).toContain('horizontal: 7 counts');
    close();
  }));
});
