import { TestBed } from '@angular/core/testing';

import { PLOTLY_LOADER } from '../chart/plotly-chart.component';
import { twin } from '../live/fake-socket.testing';
import { simulatedMachines } from '../simulation/run.testing';
import { MachineCardComponent } from './machine-card.component';
import { ShownTwin } from './shown-twin';

describe('MachineCardComponent', () => {
  let react: jasmine.Spy;

  beforeEach(() => {
    react = jasmine.createSpy('react').and.resolveTo(undefined);
    TestBed.configureTestingModule({
      providers: [{ provide: PLOTLY_LOADER, useValue: () => Promise.resolve({ react, purge: () => {} }) }]
    });
  });

  function card(value: ShownTwin, samples: boolean[] = []) {
    const fixture = TestBed.createComponent(MachineCardComponent);
    fixture.componentRef.setInput('twin', value);
    fixture.componentRef.setInput('samples', samples);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const text = (selector: string) => element.querySelector(selector)?.textContent?.replace(/\s+/g, ' ').trim();
    const summary = () => Array.from(element.querySelectorAll('.line'))
      .map((line) => `${line.querySelector('dt')?.textContent}: ${line.querySelector('dd')?.textContent}`);
    return { fixture, element, text, summary };
  }

  it('shows the machine name and its state as text', () => {
    const { text, element } = card(twin('HighBay01', { state: 'RUNNING' }));

    expect(text('mat-card-title')).toBe('HighBay01');
    expect(text('.state')).toBe('RUNNING');
    expect(element.querySelector('.state')?.getAttribute('data-state')).toBe('RUNNING');
  });

  it('asks for its details once for a click anywhere on it, also on its button', () => {
    const { fixture, element } = card(twin('HighBay01'));
    const asked: string[] = [];
    fixture.componentInstance.details.subscribe((machine) => asked.push(machine));
    const button = element.querySelector<HTMLButtonElement>('mat-card-title button')!;
    expect(button.type).toBe('button');
    expect(button.getAttribute('aria-haspopup')).toBe('dialog');

    button.click();
    expect(asked).toEqual(['HighBay01']);

    element.querySelector<HTMLElement>('.summary dd')!.click();
    element.querySelector<HTMLElement>('figcaption')!.click();
    expect(asked).toEqual(['HighBay01', 'HighBay01', 'HighBay01']);
  });

  it('shows a vacuum gripper with one-decimal degrees and millimetres', () => {
    for (const name of ['VacuumGripper01', 'VacuumGripper02'] as const) {
      const { summary } = card(twin(name, {}, { rotation: 343.5294117647059, height: 54, forward: 0 }));

      expect(summary()).toEqual(['Rotation: 343.5°', 'Height: 54 mm', 'Forward: 0 mm']);
    }
  });

  it('shows whole and almost whole turns as 0.0 degrees', () => {
    expect(card(twin('VacuumGripper01')).summary()[0]).toBe('Rotation: 0.0°');
    expect(card(twin('VacuumGripper01', {}, { rotation: 359.97 })).summary()[0]).toBe('Rotation: 0.0°');
    expect(card(twin('VacuumGripper01', {}, { rotation: 359.94 })).summary()[0]).toBe('Rotation: 359.9°');
  });

  it('shows a sorting line with unset values as "none"', () => {
    expect(card(twin('SortingLine01')).summary())
      .toEqual(['Conveyor: stopped', 'Colour: none', 'Ejected to: none']);
    expect(card(twin('SortingLine01', {},
      { conveyorRunning: true, colorPresent: 'RED', ejectedToBranch: 'MIDDLE' })).summary())
      .toEqual(['Conveyor: running', 'Colour: RED', 'Ejected to: MIDDLE']);
  });

  it('shows a conveyor belt', () => {
    expect(card(twin('ConveyorBelt01')).summary()).toEqual(['Conveyor: stopped', 'Direction forward: no']);
    expect(card(twin('ConveyorBelt01', {}, { forward: true, conveyorRunning: true })).summary())
      .toEqual(['Conveyor: running', 'Direction forward: yes']);
  });

  it('shows a multi-processing station', () => {
    expect(card(twin('MultiProcessing01')).summary()).toEqual(
      ['Gripper: none', 'Turntable at: none', 'Oven sensor: no', 'Oven light: off', 'Compressor: off']);
    expect(card(twin('MultiProcessing01', {}, {
      gripperPosition: 'OVEN', turntablePosVacuum: true, turntablePosSaw: true, sensOven: true, ovenLight: true,
      compressorOn: true
    })).summary()).toEqual(
      ['Gripper: OVEN', 'Turntable at: vacuum, saw', 'Oven sensor: yes', 'Oven light: on', 'Compressor: on']);
    expect(card(twin('MultiProcessing01', {}, { turntablePosBelt: true })).summary()[1])
      .toBe('Turntable at: belt');
  });

  it('shows a high bay with its raw counts and what is moving', () => {
    expect(card(twin('HighBay01')).summary()).toEqual(
      ['Horizontal: 0 counts', 'Height: 0 counts', 'Cantilever moving: none', 'Conveyor moving: none']);
    expect(card(twin('HighBay01', {}, {
      horizontal: 2.5, height: -41, cantileverForward: true, cantileverBackward: true, cantileverUp: true,
      cantileverDown: true, conveyorForward: true, conveyorBackward: true
    })).summary()).toEqual(['Horizontal: 2.5 counts', 'Height: -41 counts',
      'Cantilever moving: forward, backward, up, down', 'Conveyor moving: forward, backward']);
  });

  it('charts the activity with the newest sample at the right edge and says how often it ran', async () => {
    const { text } = card(twin('HighBay01'), [false, true, true]);
    await Promise.resolve();

    expect(text('figcaption')).toBe('Running in 2 of the last 3 s');
    const trace = react.calls.mostRecent().args[1][0];
    expect(trace.x).toEqual([57, 58, 59]);
    expect(trace.y).toEqual([0, 1, 1]);
    expect(react.calls.mostRecent().args[2].xaxis.range).toEqual([0, 59]);
  });

  it('says so while there are no samples', () => {
    expect(card(twin('HighBay01')).text('figcaption')).toBe('No activity samples yet');
  });

  it('redraws the chart for new samples only, not for every twin change', async () => {
    const samples = [true];
    const { fixture, text, summary } = card(twin('HighBay01'), samples);
    await Promise.resolve();
    react.calls.reset();

    fixture.componentRef.setInput('twin', twin('HighBay01', {}, { height: 7 }));
    fixture.detectChanges();

    expect(summary()[1]).toBe('Height: 7 counts');
    expect(react).not.toHaveBeenCalled();

    fixture.componentRef.setInput('samples', [true, false]);
    fixture.detectChanges();

    expect(react).toHaveBeenCalledTimes(1);
    expect(text('figcaption')).toBe('Running in 1 of the last 2 s');
  });
  it('shows a simulated twin with its state, Table 4.2 state name and held package', () => {
    const gripper = simulatedMachines({
      VacuumGripper01: { state: 'RUNNING', stateName: 'ConveyorToMultiIncoming', heldPackage: { id: 4, colour: 'BLUE' } }
    })[3];

    const { text, summary, element } = card(gripper);

    expect(text('mat-card-title')).toBe('VacuumGripper01');
    expect(text('.state')).toBe('RUNNING');
    expect(element.querySelector('.state')?.getAttribute('data-state')).toBe('RUNNING');
    // Nothing of the live attributes, which a simulated twin does not have.
    expect(summary()).toEqual(['State name: ConveyorToMultiIncoming', 'Package: 4, BLUE']);
  });

  it('says "none" for a simulated twin without a package, and keeps its place when switched', () => {
    const { fixture, summary, element, text } = card(twin('HighBay01'));
    const drawn = element.querySelector('mat-card');

    fixture.componentRef.setInput('twin',
      simulatedMachines({ HighBay01: { state: 'OVERHEATED', stateName: 'StoringPacket' } })[5]);
    fixture.detectChanges();

    expect(summary()).toEqual(['State name: StoringPacket', 'Package: none']);
    expect(text('.state')).toBe('OVERHEATED');
    expect(element.querySelector('mat-card')).toBe(drawn);

    fixture.componentRef.setInput('twin', twin('HighBay01'));
    fixture.detectChanges();
    expect(summary()[0]).toBe('Horizontal: 0 counts');
  });
});
