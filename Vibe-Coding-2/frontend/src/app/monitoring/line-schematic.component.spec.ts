import { ComponentFixture, TestBed } from '@angular/core/testing';

import { allTwins, simulatedMachines, twin } from '../live/fake-socket.testing';
import { PackageColour } from '../live/run.model';
import { MACHINE_NAMES, Twin, TwinState } from '../live/twin.model';
import { LineSchematicComponent } from './line-schematic.component';

const GREY = 'rgb(158, 158, 158)';
const GREEN = 'rgb(46, 125, 50)';
const RED = 'rgb(198, 40, 40)';

describe('LineSchematicComponent', () => {
  let fixture: ComponentFixture<LineSchematicComponent>;
  let schematic: HTMLElement;

  function show(machines: Twin[]): void {
    fixture.componentRef.setInput('machines', machines);
    fixture.detectChanges();
  }

  beforeEach(() => {
    fixture = TestBed.createComponent(LineSchematicComponent);
    schematic = fixture.nativeElement;
    // Computed styles exist only in the document.
    document.body.appendChild(schematic);
    show(allTwins());
  });

  afterEach(() => schematic.remove());

  const nodes = () => Array.from(schematic.querySelectorAll<SVGGElement>('.node'));
  const node = (machine: string) => schematic.querySelector<SVGGElement>(`.node[data-machine="${machine}"]`)!;
  const fill = (machine: string) => getComputedStyle(node(machine).querySelector('rect')!).fill;
  const texts = (element: Element) => Array.from(element.querySelectorAll('text'), (t) => t.textContent?.trim());

  it('shows each of the six machines once, with its state as text', () => {
    expect(nodes().map(texts)).toEqual(MACHINE_NAMES.map((name) => [name, 'IDLE']));
  });

  it('connects them along the package path, with VacuumGripper01 passed twice', () => {
    const edges = Array.from(schematic.querySelectorAll('.edge'));

    expect(edges.map((e) => [...texts(e), e.getAttribute('data-from'), e.getAttribute('data-to')])).toEqual([
      ['1', 'SortingLine01', 'VacuumGripper02'],
      ['2', 'VacuumGripper02', 'ConveyorBelt01'],
      ['3', 'ConveyorBelt01', 'VacuumGripper01'],
      ['4', 'VacuumGripper01', 'MultiProcessing01'],
      ['5', 'MultiProcessing01', 'VacuumGripper01'],
      ['6', 'VacuumGripper01', 'HighBay01'],
    ]);
  });

  it('starts each transfer at its source and points its arrow at its target', () => {
    for (const element of Array.from(schematic.querySelectorAll('.edge'))) {
      const box = (attribute: string) => node(element.getAttribute(attribute)!).querySelector('rect')!.getBoundingClientRect();
      const toScreen = (x: number, y: number) =>
        new DOMPoint(x, y).matrixTransform((element as SVGGElement).getScreenCTM()!);
      const start = element.querySelector('path')!.getPointAtLength(0);
      const [x, y] = element.querySelector('polygon')!.getAttribute('points')!.split(' ')[0].split(',').map(Number);
      const touches = (point: DOMPoint, rect: DOMRect) =>
        point.x >= rect.left - 1 && point.x <= rect.right + 1 && point.y >= rect.top - 1 && point.y <= rect.bottom + 1;
      const label = element.getAttribute('data-from') + ' to ' + element.getAttribute('data-to');

      expect(touches(toScreen(start.x, start.y), box('data-from'))).withContext(`${label}: start`).toBeTrue();
      expect(touches(toScreen(x, y), box('data-to'))).withContext(`${label}: arrow tip`).toBeTrue();
    }
  });

  it('colours IDLE grey, RUNNING green and OVERHEATED red, and writes the state', () => {
    show([
      twin('SortingLine01'),
      twin('VacuumGripper02', { state: 'RUNNING' }),
      twin('ConveyorBelt01', { state: 'OVERHEATED' }),
    ]);

    expect(['SortingLine01', 'VacuumGripper02', 'ConveyorBelt01'].map(fill)).toEqual([GREY, GREEN, RED]);
    expect(texts(node('VacuumGripper02'))).toEqual(['VacuumGripper02', 'RUNNING']);
    expect(texts(node('ConveyorBelt01'))).toEqual(['ConveyorBelt01', 'OVERHEATED']);
  });

  it('changes the nodes in place when states change', () => {
    const before = nodes();

    show(allTwins().map((t) => (t.machineName === 'HighBay01' ? twin('HighBay01', { state: 'RUNNING' }) : t)));

    expect(nodes().every((n, i) => n === before[i])).toBeTrue();
    expect(MACHINE_NAMES.map(fill)).toEqual([GREY, GREY, GREY, GREY, GREY, GREEN]);

    show(allTwins());
    expect(fill('HighBay01')).toBe(GREY);
  });

  it('draws no package, whatever the twins report', () => {
    const drawn = () => schematic.querySelectorAll('svg *').length;
    const empty = drawn();

    show(allTwins().map((t) => (t.machineName === 'SortingLine01'
      ? twin('SortingLine01', { attributes: { colorPresent: 'RED', ejectedToBranch: 'MIDDLE' } })
      : t)));

    expect(drawn()).toBe(empty);
    expect(schematic.querySelector('circle')).toBeNull();
  });
});

describe('LineSchematicComponent with packages', () => {
  let fixture: ComponentFixture<LineSchematicComponent>;
  let schematic: HTMLElement;

  function show(
    changes: Parameters<typeof simulatedMachines>[0],
    showPackages = true,
  ): void {
    fixture.componentRef.setInput('machines', simulatedMachines(changes));
    fixture.componentRef.setInput('showPackages', showPackages);
    fixture.detectChanges();
  }

  const holding = (id: number, colour: PackageColour, state: TwinState = 'IDLE') =>
    ({ state, heldPackage: { id, colour } });

  beforeEach(() => {
    fixture = TestBed.createComponent(LineSchematicComponent);
    schematic = fixture.nativeElement;
    schematic.style.width = '900px';
    document.body.appendChild(schematic);
  });

  afterEach(() => schematic.remove());

  const markers = () => Array.from(schematic.querySelectorAll<SVGGElement>('.package'), (marker) =>
    [marker.getAttribute('data-machine'), marker.getAttribute('data-colour'), marker.textContent!.trim()]);
  const legend = () => Array.from(schematic.querySelectorAll('.legend li'), (item) =>
    item.textContent!.replace(/\s+/g, ' ').trim());
  const box = (selector: string) => schematic.querySelector(selector)!.getBoundingClientRect();

  it('draws each package at its machine in its colour and names it in the legend, oldest first', () => {
    show({
      SortingLine01: holding(7, 'RED'),
      ConveyorBelt01: holding(6, 'BLUE'),
      HighBay01: holding(4, 'WHITE'),
    });

    expect(markers()).toEqual([
      ['HighBay01', 'WHITE', '4'], ['ConveyorBelt01', 'BLUE', '6'], ['SortingLine01', 'RED', '7'],
    ]);
    expect(legend()).toEqual([
      'Package 4 · WHITE · HighBay01', 'Package 6 · BLUE · ConveyorBelt01', 'Package 7 · RED · SortingLine01',
    ]);
    const style = (selector: string) => getComputedStyle(schematic.querySelector(selector)!);
    const colours = { RED: 'rgb(229, 57, 53)', BLUE: 'rgb(21, 101, 192)', WHITE: 'rgb(255, 255, 255)' };
    for (const [colour, rgb] of Object.entries(colours)) {
      expect(style(`.package[data-colour="${colour}"] .body`).fill).withContext(colour).toBe(rgb);
      expect(style(`.swatch[data-colour="${colour}"]`).backgroundColor).withContext(colour).toBe(rgb);
      expect(style(`.package[data-colour="${colour}"] text`).fill)
        .toBe(colour === 'WHITE' ? 'rgb(0, 0, 0)' : 'rgb(255, 255, 255)');
    }
    expect(style('.package .body').stroke).toBe('rgb(0, 0, 0)');
    expect(style('.package .halo').stroke).toBe('rgb(255, 255, 255)');
  });

  it('draws each marker on its node, clear of the name and the state, with room for six digits', () => {
    show(Object.fromEntries(MACHINE_NAMES.map((name, i) => [name, holding(524_999 - i, 'RED', 'OVERHEATED')])));
    const overlap = (a: DOMRect, b: DOMRect) =>
      a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

    for (const name of MACHINE_NAMES) {
      const node = `.node[data-machine="${name}"]`;
      const marker = `.package[data-machine="${name}"]`;
      const body = box(`${marker} .body`);
      const rect = box(`${node} rect`);
      expect(body.left).toBeGreaterThanOrEqual(rect.left);
      expect(body.right).toBeLessThanOrEqual(rect.right);
      expect(body.bottom).toBeLessThanOrEqual(rect.bottom);
      for (const text of ['.name', '.state-label']) {
        expect(overlap(box(`${marker} .halo`), box(`${node} ${text}`))).withContext(`${name} ${text}`).toBeFalse();
      }
      const id = box(`${marker} text`);
      expect(id.left).withContext(name).toBeGreaterThanOrEqual(body.left);
      expect(id.right).withContext(name).toBeLessThanOrEqual(body.right);
    }
  });

  it('moves a package with its legend entry, and drops it when it is completed', () => {
    show({ VacuumGripper01: holding(3, 'BLUE'), SortingLine01: holding(4, 'RED') });
    const nodeCount = schematic.querySelectorAll('.node').length;

    show({ MultiProcessing01: holding(3, 'BLUE'), SortingLine01: holding(4, 'RED') });
    expect(markers()).toEqual([['MultiProcessing01', 'BLUE', '3'], ['SortingLine01', 'RED', '4']]);
    expect(legend()).toEqual(['Package 3 · BLUE · MultiProcessing01', 'Package 4 · RED · SortingLine01']);

    show({ SortingLine01: holding(4, 'RED') });
    expect(markers()).toEqual([['SortingLine01', 'RED', '4']]);
    expect(legend()).toEqual(['Package 4 · RED · SortingLine01']);
    expect(schematic.querySelectorAll('.node').length).toBe(nodeCount);
  });

  it('says that the line holds no package', () => {
    show({});

    expect(markers()).toEqual([]);
    expect(schematic.querySelector('.legend')!.textContent).toContain('No packages in the line.');
  });

  it('draws no package and no legend unless it is asked to', () => {
    show({ SortingLine01: holding(7, 'RED') }, false);

    expect(markers()).toEqual([]);
    expect(schematic.querySelector('.legend')).toBeNull();
    const state = schematic.querySelector('.node[data-machine="SortingLine01"] .state-label')!;
    expect(state.getAttribute('x')).toBe('90');
  });

  it('puts the legend beside the schematic where there is room, and below it otherwise', () => {
    show({ SortingLine01: holding(7, 'RED') });
    expect(box('.legend').left).toBeGreaterThanOrEqual(box('svg').right);

    schematic.style.width = '360px';
    expect(box('.legend').top).toBeGreaterThanOrEqual(box('svg').bottom);
  });
});
