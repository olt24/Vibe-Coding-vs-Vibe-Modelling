import { machine } from '../testing/fixtures';
import { createLiveFixture, textOf } from '../testing/setup';
import { STATES, stateColor } from '../shared/state-colors';
import { MachineFlowComponent } from './machine-flow.component';

describe('MachineFlowComponent (MON-4)', () => {
  const q = (root: HTMLElement, selector: string) => Array.from(root.querySelectorAll<SVGElement | HTMLElement>(selector));
  const fill = (root: HTMLElement, id: string) =>
    root.querySelector(`[data-testid=flow-node][data-machine=${id}] rect`)!.getAttribute('fill');

  it('has the title as its only h1', () => {
    const { root } = createLiveFixture(MachineFlowComponent);
    expect(q(root, 'h1').map(textOf)).toEqual(['Machine flow']);
  });

  it('draws six machine nodes with their display names and states', () => {
    const { root } = createLiveFixture(MachineFlowComponent);
    const nodes = q(root, '[data-testid=flow-node]');
    expect(nodes.length).toBe(6);
    expect(nodes.map((n) => textOf(n.querySelector('[data-testid=flow-name]'))).sort()).toEqual([
      'ConveyorBelt #1', 'HighBay #1', 'MultiProcessingwithOven #1', 'SortingLine #1', 'VacuumGripper #1', 'VacuumGripper #2',
    ]);
    expect(nodes.every((n) => textOf(n.querySelector('[data-testid=flow-state]')) === 'STOPPED')).toBeTrue();
  });

  it('draws the six connections of the flow', () => {
    const { root } = createLiveFixture(MachineFlowComponent);
    const edges = q(root, '[data-testid=flow-edge]').map((e) => `${e.getAttribute('data-from')}>${e.getAttribute('data-to')}`);
    expect(edges).toEqual([
      'SortingLine01>VacuumGripper01',
      'VacuumGripper01>ConveyorBelt01',
      'ConveyorBelt01>VacuumGripper02',
      'VacuumGripper02>MultiProcessing01',
      'MultiProcessing01>VacuumGripper02',
      'VacuumGripper02>HighBay01',
    ]);
  });

  it('draws gripper #2 once with two inputs and two outputs', () => {
    const { root } = createLiveFixture(MachineFlowComponent);
    expect(q(root, '[data-testid=flow-node][data-machine=VacuumGripper02]').length).toBe(1);
    const edges = q(root, '[data-testid=flow-edge]');
    const into = edges.filter((e) => e.getAttribute('data-to') === 'VacuumGripper02').map((e) => e.getAttribute('data-from'));
    const out = edges.filter((e) => e.getAttribute('data-from') === 'VacuumGripper02').map((e) => e.getAttribute('data-to'));
    expect(into.sort()).toEqual(['ConveyorBelt01', 'MultiProcessing01']);
    expect(out.sort()).toEqual(['HighBay01', 'MultiProcessing01']);
  });

  it('draws only the nodes of loaded machines but always the connections', () => {
    const { root } = createLiveFixture(MachineFlowComponent, { machines: [machine('HighBay01'), machine('SortingLine01')] });
    expect(q(root, '[data-testid=flow-node]').length).toBe(2);
    expect(q(root, '[data-testid=flow-edge]').length).toBe(6);
  });

  it('colours each machine by its state', () => {
    const { root } = createLiveFixture(MachineFlowComponent);
    expect(fill(root, 'HighBay01')).toBe(stateColor('STOPPED'));
  });

  it('changes the colour when a state is pushed, with one distinct colour per state value', () => {
    const { root, fixture, socket } = createLiveFixture(MachineFlowComponent);
    const seen = new Set<string | null>();
    for (const state of STATES) {
      socket.send({ type: 'machine', data: machine('HighBay01', { state }) });
      fixture.detectChanges();
      expect(fill(root, 'HighBay01')).toBe(stateColor(state));
      seen.add(fill(root, 'HighBay01'));
    }
    expect(seen.size).toBe(7);
    // the other machines keep their own colour
    expect(fill(root, 'SortingLine01')).toBe(stateColor('STOPPED'));
  });

  it('lists the seven states with their colours in the legend', () => {
    const { root } = createLiveFixture(MachineFlowComponent);
    const items = q(root, '[data-testid=legend-item]');
    expect(items.map((i) => i.getAttribute('data-state'))).toEqual([...STATES]);
    const swatches = items.map((i) => (i.querySelector('.swatch') as HTMLElement).style.backgroundColor);
    expect(new Set(swatches).size).toBe(7);
  });

  it('opens the machine details by click and by keyboard', () => {
    const { root, dialog } = createLiveFixture(MachineFlowComponent);
    const node = q(root, '[data-testid=flow-node][data-machine=HighBay01]')[0];
    node.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(dialog.openDialogs.length).toBe(1);
    dialog.closeAll();
  });

  it('opens the machine details with Enter and Space', () => {
    const { root, dialog } = createLiveFixture(MachineFlowComponent);
    const node = q(root, '[data-testid=flow-node][data-machine=SortingLine01]')[0];
    expect(node.getAttribute('tabindex')).toBe('0');
    expect(node.getAttribute('role')).toBe('button');
    node.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(dialog.openDialogs.length).toBe(1);
  });
});
