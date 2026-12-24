import { ApplicationRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { FakeSocket } from '../core/testing';
import { line } from '../core/testing-line';
import { STATE_COLOURS } from '../shared/state-colours';
import { arrowHead } from './flow-layout';
import { MachineFlowComponent } from './machine-flow.component';

describe('MachineFlowComponent', () => {
  let socket: FakeSocket;
  let fixture: ComponentFixture<MachineFlowComponent>;

  beforeEach(() => {
    socket = new FakeSocket();
    TestBed.configureTestingModule({ providers: [socket.providers(), provideNoopAnimations()] });
    fixture = TestBed.createComponent(MachineFlowComponent);
    fixture.detectChanges();
    socket.openAndLoad(line());
    render();
  });

  afterEach(() => TestBed.inject(MatDialog).closeAll());

  function render(): void {
    fixture.detectChanges();
    TestBed.inject(ApplicationRef).tick();
  }

  const element = () => fixture.nativeElement as HTMLElement;
  const node = (machineId: string) => element().querySelector<SVGGElement>(`.node[data-machine="${machineId}"]`)!;
  const dialogTitle = () => document.querySelector('mat-dialog-container h2')?.textContent?.trim();

  it('draws each of the six machines once, as SVG', () => {
    const nodes = element().querySelectorAll('.node');

    expect(nodes.length).toBe(6);
    expect(new Set(Array.from(nodes, n => n.getAttribute('data-machine'))).size).toBe(6);
    expect(nodes[0].querySelector('rect')?.namespaceURI).toBe('http://www.w3.org/2000/svg');
  });

  it('connects them along the way of a workpiece', () => {
    expect(Array.from(element().querySelectorAll('.edge'), edge => edge.getAttribute('data-edge'))).toEqual([
      'SortingLine01>VacuumGripper01',
      'VacuumGripper01>ConveyorBelt01',
      'ConveyorBelt01>VacuumGripper02',
      'VacuumGripper02>MultiProcessing01',
      'MultiProcessing01>VacuumGripper02',
      'VacuumGripper02>HighBay01'
    ]);
  });

  it('points the arrowheads in the direction of their connection', () => {
    expect(arrowHead({ from: 'a', to: 'b', x1: 0, y1: 0, x2: 100, y2: 0 })).toBe('100,0 89,6 89,-6');
  });

  it('colours each machine by its state and follows changes', () => {
    const fill = () => node('HighBay01').querySelector('rect')?.getAttribute('fill');
    expect(fill()).toBe(STATE_COLOURS.STOPPED);

    socket.push({ type: 'machine', data: line({ HighBay01: 'ERROR' })[5] });
    render();

    expect(fill()).toBe(STATE_COLOURS.ERROR);
    expect(node('HighBay01').querySelector('.state')?.textContent).toBe('ERROR');
  });

  it('opens the details on a click', () => {
    node('VacuumGripper02').dispatchEvent(new MouseEvent('click', { bubbles: true }));
    render();

    expect(dialogTitle()).toBe('VacuumGripper #2');
  });

  for (const key of ['Enter', ' ']) {
    it(`opens the details with the ${key === ' ' ? 'space' : 'Enter'} key`, () => {
      node('SortingLine01').dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      render();

      expect(dialogTitle()).toBe('SortingLine #1');
    });
  }
});
