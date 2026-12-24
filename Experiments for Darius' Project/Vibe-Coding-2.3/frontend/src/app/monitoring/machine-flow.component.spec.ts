import { ApplicationRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { BehaviorSubject } from 'rxjs';
import { LiveDataService } from '../core/live-data.service';
import { Machine } from '../core/models';
import { ALL_STATES, stateColor } from '../shared/state-colors';
import { MachineFlowComponent } from './machine-flow.component';

const LINE: [string, string, string][] = [
  ['SortingLine01', 'SortingLine', 'SortingLine #1'],
  ['VacuumGripper01', 'VacuumGripper', 'VacuumGripper #1'],
  ['ConveyorBelt01', 'ConveyorBelt', 'ConveyorBelt #1'],
  ['VacuumGripper02', 'VacuumGripper', 'VacuumGripper #2'],
  ['MultiProcessing01', 'MultiProcessingwithOven', 'MultiProcessingwithOven #1'],
  ['HighBay01', 'HighBay', 'HighBay #1'],
];

function machines(states: Record<string, string> = {}): Machine[] {
  return LINE.map(([machineId, name, displayName], i) => ({
    id: i + 1, machineId, lineIndex: i, registrationIndex: i, name, displayName, mqttTopic: 't',
    state: states[machineId] ?? 'INITIALIZED_IDLE', temperature: 50, rpm: 100, co2PerEvent: 1, electricityKwhPerEvent: 1,
    lastMaintenance: 'Never', maintenanceDue: 'Unknown',
  }));
}

describe('MachineFlowComponent', () => {
  let machines$: BehaviorSubject<Machine[]>;
  let fixture: ComponentFixture<MachineFlowComponent>;
  let root: HTMLElement;

  beforeEach(() => {
    machines$ = new BehaviorSubject<Machine[]>(machines());
    TestBed.configureTestingModule({
      imports: [MachineFlowComponent],
      providers: [provideNoopAnimations(), { provide: LiveDataService, useValue: { machines$ } }],
    });
    fixture = TestBed.createComponent(MachineFlowComponent);
    fixture.detectChanges();
    root = fixture.nativeElement;
  });

  afterEach(() => {
    document.querySelectorAll('mat-dialog-container').forEach((e) => e.remove());
  });

  const nodes = () => Array.from(root.querySelectorAll('[data-testid="flow-node"]'));
  const edges = () => Array.from(root.querySelectorAll('[data-testid="flow-edge"]')).map((e) => e.getAttribute('data-edge'));

  it('draws six machine nodes', () => {
    expect(nodes().length).toBe(6);
    expect(nodes().map((n) => n.getAttribute('data-machine'))).toEqual(LINE.map((l) => l[0]));
    expect(nodes()[0].textContent).toContain('SortingLine #1');
  });

  it('draws six edges, with gripper #2 having two inputs and two outputs', () => {
    const e = edges();
    expect(e.length).toBe(6);
    const into = (to: string) => e.filter((id) => id!.endsWith('-' + to));
    expect(e).toEqual(['sorting-gripper1', 'gripper1-belt', 'belt-gripper2', 'gripper2-multi', 'multi-gripper2', 'gripper2-highbay']);
    expect(into('gripper2')).toEqual(['belt-gripper2', 'multi-gripper2']);
    expect(e.filter((id) => id!.startsWith('gripper2-'))).toEqual(['gripper2-multi', 'gripper2-highbay']);
  });

  it('gives every edge an arrowhead and distinct, non-degenerate coordinates', () => {
    const lines = Array.from(root.querySelectorAll('[data-testid="flow-edge"]'));
    for (const l of lines) {
      expect(l.getAttribute('marker-end')).toBe('url(#arrow)');
      const length = Math.hypot(+l.getAttribute('x2')! - +l.getAttribute('x1')!, +l.getAttribute('y2')! - +l.getAttribute('y1')!);
      expect(length).toBeGreaterThan(20);
    }
    const keys = lines.map((l) => ['x1', 'y1', 'x2', 'y2'].map((a) => l.getAttribute(a)).join(','));
    expect(new Set(keys).size).toBe(6);
  });

  it('colours each node by its state', () => {
    machines$.next(machines({ SortingLine01: 'RUNNING', HighBay01: 'ERROR' }));
    fixture.detectChanges();
    const fill = (i: number) => nodes()[i].querySelector('rect')!.getAttribute('fill');
    expect(fill(0)).toBe(stateColor('RUNNING').fill);
    expect(fill(1)).toBe(stateColor('INITIALIZED_IDLE').fill);
    expect(fill(5)).toBe(stateColor('ERROR').fill);
    expect(nodes()[5].getAttribute('data-state')).toBe('ERROR');
    expect(nodes()[5].textContent).toContain('Error');
  });

  it('changes a node colour when its state changes', () => {
    const before = nodes()[2].querySelector('rect')!.getAttribute('fill');
    machines$.next(machines({ ConveyorBelt01: 'ERROR' }));
    fixture.detectChanges();
    expect(nodes()[2].querySelector('rect')!.getAttribute('fill')).not.toBe(before);
  });

  it('shows a legend with the seven states and their colours', () => {
    const entries = Array.from(root.querySelectorAll('[data-testid="legend-entry"]'));
    expect(entries.length).toBe(7);
    const swatches = entries.map((e) => (e.querySelector('.swatch') as HTMLElement).style.background);
    expect(new Set(swatches).size).toBe(7);
    expect(entries[6].textContent).toContain('Error');
    expect(ALL_STATES.length).toBe(7);
  });

  it('opens the details of the selected node', () => {
    (nodes()[5] as unknown as SVGGElement).dispatchEvent(new MouseEvent('click', { bubbles: true }));
    TestBed.inject(ApplicationRef).tick();
    expect(document.querySelector('[data-testid="details-title"]')!.textContent).toContain('HighBay #1');
  });

  it('does not draw a machine that has no place in the flow', () => {
    machines$.next([...machines(), { ...machines()[0], id: 99, machineId: 'Extra01', displayName: 'Extra #1' }]);
    fixture.detectChanges();
    expect(nodes().length).toBe(6);
  });
});
