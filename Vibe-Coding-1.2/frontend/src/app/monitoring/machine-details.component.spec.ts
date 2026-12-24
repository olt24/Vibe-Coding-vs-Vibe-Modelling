import { OverlayContainer } from '@angular/cdk/overlay';
import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { FakeSockets, allTwins, twin } from '../live/fake-socket.testing';
import { SOCKET_FACTORY } from '../live/live-connection.service';
import { MachineName } from '../live/live.model';
import { activeRun, idleRun, simulatedMachines } from '../simulation/run.testing';
import { MachineDetailsComponent } from './machine-details.component';

// SRS Table 3.1, typed here a second time on purpose: the dialog is checked against this, not against
// the list it is built from.
const SORTING_LINE = ['conveyorRunning', 'colorPresent', 'ejectedToBranch'];
const VACUUM_GRIPPER = ['rotation', 'height', 'forward'];
const CONVEYOR_BELT = ['forward', 'conveyorRunning'];
const MULTI_PROCESSING = ['gripperPosition', 'turntablePosVacuum', 'turntablePosBelt', 'turntablePosSaw',
  'sensOven', 'ovenLight', 'compressorOn'];
const HIGH_BAY = ['cantileverForward', 'cantileverBackward', 'cantileverUp', 'cantileverDown',
  'conveyorForward', 'conveyorBackward', 'horizontal', 'height'];

const TABLE_3_1: [string, MachineName, string[]][] = [
  ['sorting line', 'SortingLine01', SORTING_LINE],
  ['vacuum gripper', 'VacuumGripper01', VACUUM_GRIPPER],
  ['vacuum gripper', 'VacuumGripper02', VACUUM_GRIPPER],
  ['conveyor belt', 'ConveyorBelt01', CONVEYOR_BELT],
  ['multi-processing station', 'MultiProcessing01', MULTI_PROCESSING],
  ['high bay', 'HighBay01', HIGH_BAY]
];

describe('MachineDetailsComponent', () => {
  let sockets: FakeSockets;

  beforeEach(() => {
    sockets = new FakeSockets();
    TestBed.configureTestingModule({
      imports: [MatDialogModule],
      providers: [provideNoopAnimations(), { provide: SOCKET_FACTORY, useValue: sockets.factory }]
    });
  });

  afterEach(() => {
    TestBed.inject(MatDialog).closeAll();
    TestBed.inject(OverlayContainer).ngOnDestroy();
  });

  /** Opens the details of a machine over a connection that has already delivered the twins. */
  function open(machine: MachineName) {
    const render = () => TestBed.inject(ApplicationRef).tick();
    TestBed.inject(MatDialog).open(MachineDetailsComponent, { data: machine });
    sockets.latest.open();
    sockets.latest.send('liveTwins', allTwins());
    render();
    const element = () => document.querySelector('app-machine-details') as HTMLElement;
    const texts = (selector: string) =>
      Array.from(element().querySelectorAll(selector)).map((node) => node.textContent!.trim());
    const values = () => Object.fromEntries(
      texts('.attribute dt').map((name, index) => [name, texts('.attribute dd')[index]]));
    const receive = (...twins: unknown[]) => {
      sockets.latest.send('liveTwins', twins);
      render();
    };
    /** The simulated part, each line as "label: value". */
    const simulated = () => Array.from(element().querySelectorAll('.simulated .line')).map((line) =>
      Array.from(line.children).map((child) => child.textContent!.replace(/\s+/g, ' ').trim()).join(': '));
    const run = (data: unknown) => {
      sockets.latest.send('run', data);
      render();
    };
    return { element, texts, values, receive, render, simulated, run };
  }

  /** A run in which this machine has overheated once and has heat level 7. */
  function heatedRun(machine: MachineName) {
    return activeRun({
      machines: simulatedMachines({
        [machine]: {
          state: 'RUNNING', stateName: 'StoringPacket', heldPackage: { id: 12, colour: 'WHITE' }, heatLevel: 7,
          overloadPercent: 35, overheatingCounter: 1
        }
      })
    });
  }

  for (const [type, machine, attributes] of TABLE_3_1) {
    it(`lists the name, the state and every attribute of the ${type} ${machine}`, () => {
      const { texts } = open(machine);

      expect(texts('h2')).toEqual([machine]);
      expect(texts('.state')).toEqual(['IDLE']);
      expect(texts('.attribute dt')).toEqual(attributes);
      // Every one has a value of its own, also while all are false, 0 or unset.
      for (const value of texts('.attribute dd')) {
        expect(value).toMatch(/^(false|none|0\.0°|0 mm|0 counts)$/);
      }
    });
  }

  it('shows changes of its machine while it stays open', () => {
    const { element, texts, values, receive } = open('MultiProcessing01');
    const opened = element();

    receive(twin('MultiProcessing01', { state: 'RUNNING' }, { gripperPosition: 'OVEN', ovenLight: true }));

    expect(element()).toBe(opened);
    expect(texts('.state')).toEqual(['RUNNING']);
    expect(values()['gripperPosition']).toBe('OVEN');
    expect(values()['ovenLight']).toBe('true');
    expect(values()['sensOven']).toBe('false');

    // Another machine's change leaves it alone.
    receive(twin('HighBay01', { state: 'OVERHEATED' }));
    expect(texts('.state')).toEqual(['RUNNING']);
    expect(texts('h2')).toEqual(['MultiProcessing01']);
  });

  it('says itself that its values may be outdated while the connection is lost', () => {
    const { element, texts, render } = open('HighBay01');
    expect(element().querySelector('[role="alert"]')).toBeNull();

    sockets.latest.drop();
    render();

    expect(element().querySelector('[role="alert"]')!.textContent).toContain('may be outdated');
    expect(element().querySelector('.values')!.classList).toContain('outdated');
    expect(texts('.attribute dt')).toEqual(HIGH_BAY);

    sockets.latest.open();
    render();

    expect(element().querySelector('[role="alert"]')).toBeNull();
    expect(element().querySelector('.values')!.classList).not.toContain('outdated');
  });
  it('shows no overload or overheating counter without a run', () => {
    const { element, run } = open('HighBay01');

    run(idleRun());

    expect(element().querySelector('.simulated, .overload, .overheating-counter, .live-state')).toBeNull();
    expect(element().textContent).not.toContain('Overload');
  });

  it('shows the simulated twin with overload and overheating counter during a run', () => {
    const { element, simulated, run, texts } = open('HighBay01');

    run(heatedRun('HighBay01'));

    expect(element().querySelector('.simulated h3')!.textContent).toBe('Simulated twin of run 3');
    expect(simulated()).toEqual(['State: RUNNING', 'State name: StoringPacket', 'Held package: 12, WHITE',
      'Overload: 35 % (heat level 7)', 'Overheating counter: 1']);
    expect(texts('.state')).toEqual(['RUNNING']);
  });

  it('lists every Table 3.1 attribute during a run as live values, the live state included', () => {
    const { element, texts, values, receive, run, simulated } = open('HighBay01');
    run(heatedRun('HighBay01'));

    expect(texts('h3')).toEqual(['Simulated twin of run 3', 'Attributes (live values)']);
    expect(texts('.attribute dt')).toEqual(HIGH_BAY);
    expect(texts('.live-state span')).toEqual(['state', 'IDLE']);
    const before = simulated();

    receive(twin('HighBay01', { state: 'OVERHEATED' }, { height: 41 }));

    expect(values()['height']).toBe('41 counts');
    expect(texts('.live-state span')).toEqual(['state', 'OVERHEATED']);
    expect(simulated()).toEqual(before);
    // The live part follows the simulated one in the dialog.
    const parts = Array.from(element().querySelectorAll('.simulated, .live-state, dl'));
    expect(parts.map((part) => part.tagName)).toEqual(['SECTION', 'P', 'DL']);
  });

  it('follows the run while open, from its start to its end', () => {
    const { element, simulated, run, texts } = open('VacuumGripper01');
    const opened = element();
    expect(element().querySelector('.simulated')).toBeNull();

    run(heatedRun('VacuumGripper01'));
    expect(simulated().length).toBe(5);

    run(activeRun({
      machines: simulatedMachines({ VacuumGripper01: { state: 'OVERHEATED', overheatingCounter: 2 } })
    }));
    expect(simulated()).toEqual(['State: OVERHEATED', 'State name: WaitingIncoming', 'Held package: none',
      'Overload: 0 % (heat level 0)', 'Overheating counter: 2']);

    run(idleRun());

    expect(element()).toBe(opened);
    expect(element().querySelector('.simulated, .overload, .overheating-counter, .live-state')).toBeNull();
    expect(texts('.state')).toEqual(['IDLE']);
    expect(texts('h3')).toEqual(['Attributes (live values)']);
    expect(texts('.attribute dt')).toEqual(VACUUM_GRIPPER);
  });
});
