import { TestBed } from '@angular/core/testing';

import { allTwins, twin } from '../live/fake-socket.testing';
import { MACHINES, MachineName } from '../live/live.model';
import { simulatedMachines } from '../simulation/run.testing';
import { LineSchematicComponent } from './line-schematic.component';
import { PlacedPackage, ShownTwin, placedPackages } from './shown-twin';

const GREY = 'rgb(224, 224, 224)';
const GREEN = 'rgb(200, 230, 201)';
const RED = 'rgb(255, 205, 210)';

describe('LineSchematicComponent', () => {
  function schematic(twins: ShownTwin[], packages: readonly PlacedPackage[] | null = null) {
    const fixture = TestBed.createComponent(LineSchematicComponent);
    fixture.componentRef.setInput('twins', twins);
    fixture.componentRef.setInput('packages', packages);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const nodes = () => Array.from(element.querySelectorAll<SVGGElement>('.node'));
    const node = (machine: MachineName) => element.querySelector<SVGGElement>(`.node[data-machine="${machine}"]`)!;
    const fill = (machine: MachineName) => getComputedStyle(node(machine).querySelector('rect')!).fill;
    const stateText = (machine: MachineName) => node(machine).querySelector('.node-state')!.textContent!.trim();
    const update = (next: ShownTwin[], nextPackages: readonly PlacedPackage[] | null = null) => {
      fixture.componentRef.setInput('twins', next);
      fixture.componentRef.setInput('packages', nextPackages);
      fixture.detectChanges();
    };
    /** The packages drawn: each with the machine it is drawn at. */
    const drawn = () => Array.from(element.querySelectorAll<SVGGElement>('svg .package')).map((group) =>
      [group.closest('.node')!.getAttribute('data-machine'), group.getAttribute('data-package'),
        group.getAttribute('data-colour'), group.querySelector('text')!.textContent!.trim()]);
    const legend = () => Array.from(element.querySelectorAll('.legend li'))
      .map((item) => item.textContent!.replace(/\s+/g, ' ').trim());
    return { element, nodes, node, fill, stateText, update, drawn, legend };
  }

  /** The simulated line with these packages, as the monitoring view hands it over. */
  function line(held: Partial<Record<MachineName, [number, 'RED' | 'BLUE' | 'WHITE']>>) {
    const machines = simulatedMachines(Object.fromEntries(Object.entries(held).map(
      ([machine, [id, colour]]) => [machine, { heldPackage: { id, colour } }])));
    return [machines, placedPackages(machines)] as const;
  }

  it('draws each of the six machines once, with its name, as SVG', () => {
    const { nodes, element } = schematic(allTwins());

    const names = nodes().map((node) => node.querySelector('.name')!.textContent!.trim());
    expect(names.slice().sort()).toEqual([...MACHINES].sort());
    for (const created of Array.from(element.querySelectorAll('svg *'))) {
      expect(created.namespaceURI).toBe('http://www.w3.org/2000/svg');
    }
  });

  it('draws the six transfer edges, each from its source to its target', () => {
    const { element, node } = schematic(allTwins());
    const edges = Array.from(element.querySelectorAll('.edge'));

    expect(edges.map((edge) => [edge.getAttribute('data-edge'), edge.getAttribute('data-from'),
      edge.getAttribute('data-to'), edge.querySelector('.edge-label')!.textContent!.trim()])).toEqual([
      ['E1', 'SortingLine01', 'VacuumGripper02', 'E1'],
      ['E2', 'VacuumGripper02', 'ConveyorBelt01', 'E2'],
      ['E3', 'ConveyorBelt01', 'VacuumGripper01', 'E3'],
      ['E4', 'VacuumGripper01', 'MultiProcessing01', 'E4'],
      ['E5', 'MultiProcessing01', 'VacuumGripper01', 'E5'],
      ['E6', 'VacuumGripper01', 'HighBay01', 'E6']
    ]);

    // What is drawn agrees: the line starts at the source's node and its arrow ends at the target's.
    for (const edge of edges) {
      const line = edge.querySelector('line')!;
      const number = (name: string) => Number(line.getAttribute(name));
      const touches = (machine: string, x: number, y: number) => {
        const box = node(machine as MachineName).querySelector('rect')!.getBBox();
        return x >= box.x && x <= box.x + box.width && y >= box.y && y <= box.y + box.height;
      };
      const label = edge.getAttribute('data-edge')!;
      expect(touches(edge.getAttribute('data-from')!, number('x1'), number('y1'))).withContext(label).toBeTrue();
      expect(touches(edge.getAttribute('data-to')!, number('x2'), number('y2'))).withContext(label).toBeTrue();
      expect(line.getAttribute('marker-end')).toBe('url(#schematic-arrow)');
    }
  });

  it('colours each node by its state, grey, green or red, and writes the state', () => {
    const twins = allTwins();
    twins[0] = twin('SortingLine01', { state: 'RUNNING' });
    twins[5] = twin('HighBay01', { state: 'OVERHEATED' });

    const { fill, stateText } = schematic(twins);

    expect([fill('SortingLine01'), stateText('SortingLine01')]).toEqual([GREEN, 'RUNNING']);
    expect([fill('VacuumGripper01'), stateText('VacuumGripper01')]).toEqual([GREY, 'IDLE']);
    expect([fill('HighBay01'), stateText('HighBay01')]).toEqual([RED, 'OVERHEATED']);
  });

  it('changes the node of a changing machine in place and leaves the others', () => {
    const twins = allTwins();
    const { nodes, fill, stateText, update } = schematic(twins);
    const before = nodes();

    update(twins.map((t) => (t.machineName === 'ConveyorBelt01' ? twin('ConveyorBelt01', { state: 'RUNNING' }) : t)));

    nodes().forEach((node, index) => expect(node).toBe(before[index]));
    expect([fill('ConveyorBelt01'), stateText('ConveyorBelt01')]).toEqual([GREEN, 'RUNNING']);
    expect(fill('VacuumGripper02')).toBe(GREY);
  });

  it('claims no state for a machine it has no twin of', () => {
    const { node, fill, stateText } = schematic([twin('HighBay01')]);

    expect(node('SortingLine01').hasAttribute('data-state')).toBeFalse();
    expect(stateText('SortingLine01')).toBe('');
    expect(fill('SortingLine01')).toBe('none');
  });

  it('draws nothing but machines and edges, so no packages and no legend', () => {
    const { element } = schematic(allTwins());

    const drawn = Array.from(element.querySelector('svg')!.children).map((child) => child.getAttribute('class'));
    expect(drawn.filter((name) => name === 'node').length).toBe(6);
    expect(drawn.filter((name) => name === 'edge').length).toBe(6);
    expect(drawn.filter((name) => name !== null).length).toBe(12);
    expect(element.textContent!.toLowerCase()).not.toContain('package id');
    expect(element.querySelector('circle, .package, .legend')).toBeNull();
  });
  it('draws each package at the machine holding it, in its colour with its ID, and names it in the legend', () => {
    const [machines, packages] = line({
      SortingLine01: [525599, 'WHITE'], VacuumGripper01: [5, 'RED'], MultiProcessing01: [4, 'BLUE']
    });

    const { drawn, legend, node, element } = schematic(machines, packages);

    expect(drawn()).toEqual([
      ['SortingLine01', '525599', 'WHITE', 'Package 525599'],
      ['VacuumGripper01', '5', 'RED', 'Package 5'],
      ['MultiProcessing01', '4', 'BLUE', 'Package 4']
    ]);
    expect(legend()).toEqual([
      'Package 525599 · WHITE · SortingLine01',
      'Package 5 · RED · VacuumGripper01',
      'Package 4 · BLUE · MultiProcessing01'
    ]);
    const circle = (machine: MachineName) => getComputedStyle(node(machine).querySelector('.package circle')!);
    expect(circle('VacuumGripper01').fill).toBe('rgb(211, 47, 47)');
    expect(circle('MultiProcessing01').fill).toBe('rgb(21, 101, 192)');
    // White would hardly show on a light machine without its outline.
    expect(circle('SortingLine01').fill).toBe('rgb(255, 255, 255)');
    expect(circle('SortingLine01').stroke).toBe('rgb(33, 33, 33)');
    const swatches = Array.from(element.querySelectorAll<HTMLElement>('.legend .swatch'));
    expect(swatches.map((swatch) => getComputedStyle(swatch).backgroundColor))
      .toEqual(['rgb(255, 255, 255)', 'rgb(211, 47, 47)', 'rgb(21, 101, 192)']);
    expect(node('SortingLine01').querySelector('.package title')!.textContent)
      .toBe('Package 525599, WHITE, at SortingLine01');
  });

  it('keeps every package, also the longest, within its machine', () => {
    const [machines, packages] = line(Object.fromEntries(MACHINES.map((name) => [name, [525599, 'WHITE']])));

    const { node } = schematic(machines, packages);

    for (const machine of MACHINES) {
      const box = node(machine).querySelector('rect')!.getBBox();
      for (const part of ['.package circle', '.package text', '.node-state', '.name']) {
        const inner = node(machine).querySelector<SVGGraphicsElement>(part)!.getBBox();
        expect(inner.x >= box.x && inner.y >= box.y && inner.x + inner.width <= box.x + box.width
          && inner.y + inner.height <= box.y + box.height).withContext(machine + ' ' + part).toBeTrue();
      }
    }
  });

  it('moves a package with the line and drops it once it is completed', () => {
    const { drawn, legend, update } = schematic(...line({ VacuumGripper01: [0, 'RED'] }));

    update(...line({ HighBay01: [0, 'RED'], SortingLine01: [1, 'BLUE'] }));

    expect(drawn().map(([machine, id]) => machine + ' ' + id)).toEqual(['SortingLine01 1', 'HighBay01 0']);
    expect(legend()).toEqual(['Package 1 · BLUE · SortingLine01', 'Package 0 · RED · HighBay01']);

    update(...line({ SortingLine01: [1, 'BLUE'] }));

    expect(drawn().map(([, id]) => id)).toEqual(['1']);
    expect(legend()).toEqual(['Package 1 · BLUE · SortingLine01']);
  });

  it('says that no package is in an empty simulated line', () => {
    const { drawn, legend } = schematic(...line({}));

    expect(drawn()).toEqual([]);
    expect(legend()).toEqual(['No package is in the line.']);
  });

  it('draws neither packages nor a legend for live twins, also after a run', () => {
    const { element, update } = schematic(...line({ SortingLine01: [0, 'RED'] }));

    update(allTwins(), null);

    expect(element.querySelector('.package, .legend')).toBeNull();
  });
});
