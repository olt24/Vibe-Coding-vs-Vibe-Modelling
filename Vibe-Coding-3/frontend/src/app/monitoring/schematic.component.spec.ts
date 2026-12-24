import { ComponentFixture, TestBed } from '@angular/core/testing';

import { allTwins, twin } from '../live/fake-socket.spec';
import { LiveTwin, MACHINES } from '../live/live.model';
import { SchematicComponent } from './schematic.component';
import { ShownPackage } from './shown-twins';

describe('SchematicComponent', () => {
  let fixture: ComponentFixture<SchematicComponent>;
  let element: HTMLElement;

  function show(twins: LiveTwin[]): void {
    fixture = TestBed.createComponent(SchematicComponent);
    // In the document, so that styles apply and shapes have sizes.
    element = fixture.nativeElement;
    element.style.cssText = 'display: block; width: 680px';
    document.body.appendChild(element);
    update(twins);
  }

  function update(twins: LiveTwin[]): void {
    fixture.componentRef.setInput('twins', twins);
    fixture.detectChanges();
  }

  afterEach(() => element?.remove());

  const nodes = () => Array.from(element.querySelectorAll<SVGGElement>('.node'));
  const node = (name: string) => element.querySelector<SVGGElement>(`.node[data-machine="${name}"]`)!;
  const colour = (name: string) => getComputedStyle(node(name).querySelector('rect')!).fill;
  const words = (name: string) => Array.from(node(name).querySelectorAll('text')).map((t) => t.textContent?.trim());

  it('draws each of the six machines once, VacuumGripper01 included', () => {
    show(allTwins());

    expect(nodes().map((n) => n.getAttribute('data-machine'))).toEqual([...MACHINES]);
    const written = Array.from(element.querySelectorAll('.node .name')).map((t) => t.textContent?.trim());
    expect(written.filter((name) => name === 'VacuumGripper01').length).toBe(1);
  });

  it('joins them with the six transfer edges of SRS Figure 2', () => {
    show(allTwins());

    const edges = Array.from(element.querySelectorAll('.edge')).map(
      (e) => `${e.getAttribute('data-edge')} ${e.getAttribute('data-from')}>${e.getAttribute('data-to')}`,
    );
    expect(edges).toEqual([
      'E1 SortingLine01>VacuumGripper02',
      'E2 VacuumGripper02>ConveyorBelt01',
      'E3 ConveyorBelt01>VacuumGripper01',
      'E4 VacuumGripper01>MultiProcessing01',
      'E5 MultiProcessing01>VacuumGripper01',
      'E6 VacuumGripper01>HighBay01',
    ]);
    expect(Array.from(element.querySelectorAll('.edge text')).map((t) => t.textContent?.trim())).toEqual([
      'E1', 'E2', 'E3', 'E4', 'E5', 'E6',
    ]);
  });

  // Checked from what is drawn, not from the layout data.
  it('draws every edge from the border of its source to an arrow tip on the border of its target', () => {
    show(allTwins());
    const box = (name: string) => {
      const [x, y] = node(name).getAttribute('transform')!.match(/-?\d+(\.\d+)?/g)!.map(Number);
      const rect = node(name).querySelector('rect')!;
      return { left: x, top: y, right: x + Number(rect.getAttribute('width')), bottom: y + Number(rect.getAttribute('height')) };
    };
    const onBorder = ([x, y]: number[], name: string) => {
      const b = box(name);
      const inside = x >= b.left && x <= b.right && y >= b.top && y <= b.bottom;
      return inside && (x === b.left || x === b.right || y === b.top || y === b.bottom);
    };

    for (const edge of Array.from(element.querySelectorAll('.edge'))) {
      const line = edge.querySelector('line')!;
      const start = [Number(line.getAttribute('x1')), Number(line.getAttribute('y1'))];
      const end = [Number(line.getAttribute('x2')), Number(line.getAttribute('y2'))];
      const corners = edge.querySelector('polygon')!.getAttribute('points')!.split(' ').map((p) => p.split(',').map(Number));
      const id = edge.getAttribute('data-edge');

      expect(onBorder(start, edge.getAttribute('data-from')!)).withContext(`${id} starts at its source`).toBeTrue();
      expect(onBorder(end, edge.getAttribute('data-to')!)).withContext(`${id} ends at its target`).toBeTrue();
      expect(corners[0]).withContext(`${id} arrow tip`).toEqual(end);
      // The rest of the head lies back towards the source: the arrow points at the target.
      for (const corner of corners.slice(1)) {
        const towardsSource = (corner[0] - end[0]) * (start[0] - end[0]) + (corner[1] - end[1]) * (start[1] - end[1]);
        expect(towardsSource).withContext(`${id} points forwards`).toBeGreaterThan(0);
      }
    }
  });

  it('lays out machines and edge labels without overlaps, inside the picture', () => {
    show(allTwins());
    const picture = element.querySelector('svg')!.getBoundingClientRect();
    const shapes = [
      ...Array.from(element.querySelectorAll('.node rect')),
      ...Array.from(element.querySelectorAll('.edge text')),
    ].map((shape) => shape.getBoundingClientRect());

    shapes.forEach((a, i) => {
      expect(a.left >= picture.left && a.right <= picture.right && a.top >= picture.top && a.bottom <= picture.bottom)
        .withContext(`shape ${i} inside`).toBeTrue();
      shapes.slice(i + 1).forEach((b, j) => {
        const overlap = a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
        expect(overlap).withContext(`shapes ${i} and ${i + j + 1}`).toBeFalse();
      });
    });
    // A machine's name fits into its box.
    for (const n of nodes()) {
      const rect = n.querySelector('rect')!.getBoundingClientRect();
      for (const text of Array.from(n.querySelectorAll('text'))) {
        const t = text.getBoundingClientRect();
        expect(t.left >= rect.left && t.right <= rect.right).withContext(text.textContent!).toBeTrue();
      }
    }
  });

  it('colours IDLE grey, RUNNING green and OVERHEATED red, with the state written out', () => {
    show([
      twin('SortingLine01', {}, 'IDLE'),
      twin('VacuumGripper02', {}, 'RUNNING'),
      twin('ConveyorBelt01', {}, 'OVERHEATED'),
    ]);

    expect(colour('SortingLine01')).toBe('rgb(97, 97, 97)');
    expect(colour('VacuumGripper02')).toBe('rgb(46, 125, 50)');
    expect(colour('ConveyorBelt01')).toBe('rgb(198, 40, 40)');
    expect(words('SortingLine01')).toEqual(['SortingLine01', 'IDLE']);
    expect(words('VacuumGripper02')).toEqual(['VacuumGripper02', 'RUNNING']);
    expect(words('ConveyorBelt01')).toEqual(['ConveyorBelt01', 'OVERHEATED']);
  });

  it('claims no state for a machine without a twin', () => {
    show([]);

    for (const name of MACHINES) {
      expect(node(name).hasAttribute('data-state')).toBeFalse();
      expect(words(name)).toEqual([name]);
      expect(colour(name)).toBe('rgb(255, 255, 255)');
    }
  });

  it('changes colours in place when states change, and draws no packages', () => {
    show(allTwins());
    const before = nodes();

    update(allTwins().map((t) => (t.machineName === 'HighBay01' ? { ...t, state: 'RUNNING' } : t)));

    expect(nodes().every((n, i) => n === before[i])).toBeTrue();
    expect(colour('HighBay01')).toBe('rgb(46, 125, 50)');
    expect(colour('SortingLine01')).toBe('rgb(97, 97, 97)');
    // Only machines and edges: nothing stands for a package.
    expect(element.querySelectorAll('svg circle, svg [data-package]').length).toBe(0);
    expect(element.querySelectorAll('svg rect').length).toBe(6);
  });

  it('is named for screen readers without hiding its texts from them', () => {
    show(allTwins());

    const svg = element.querySelector('svg')!;
    expect(svg.getAttribute('role')).toBe('group');
    expect(svg.getAttribute('aria-label')).toContain('package path');
  });

  // ---- Packages ----

  function showPackages(packages: ShownPackage[] | null): void {
    fixture.componentRef.setInput('packages', packages);
    fixture.detectChanges();
  }

  const tags = () => Array.from(element.querySelectorAll<SVGGElement>('.package'));
  const drawn = () =>
    tags().map((tag) => `${tag.getAttribute('data-package')} ${tag.getAttribute('data-colour')} ${tag.getAttribute('data-machine')}`);
  const legend = () =>
    Array.from(element.querySelectorAll('.legend li')).map((line) => line.textContent?.replace(/\s+/g, ' ').trim());
  const three: ShownPackage[] = [
    { id: 4, colour: 'RED', machineName: 'MultiProcessing01' },
    { id: 7, colour: 'BLUE', machineName: 'VacuumGripper01' },
    { id: 8, colour: 'WHITE', machineName: 'SortingLine01' },
  ];
  const box = (element_: Element) => element_.getBoundingClientRect();
  const overlap = (a: DOMRect, b: DOMRect) =>
    a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

  it('draws each package on its machine, with its ID, in its colour', () => {
    show(allTwins());

    showPackages(three);

    expect(drawn()).toEqual(['4 RED MultiProcessing01', '7 BLUE VacuumGripper01', '8 WHITE SortingLine01']);
    expect(tags().map((tag) => tag.querySelector('text')!.textContent?.trim())).toEqual(['4', '7', '8']);
    expect(tags().map((tag) => getComputedStyle(tag.querySelector('rect')!).fill)).toEqual([
      'rgb(211, 47, 47)', 'rgb(21, 101, 192)', 'rgb(255, 255, 255)',
    ]);
    for (const tag of tags()) {
      const own = box(node(tag.getAttribute('data-machine')!).querySelector('rect')!);
      expect(overlap(box(tag), own)).withContext(tag.getAttribute('data-package')!).toBeTrue();
    }
    expect(tags()[2].querySelector('title')?.textContent).toBe('Package 8, WHITE, at SortingLine01');
  });

  it('keeps every tag, also with a long ID, inside the picture, on its machine only and off all texts', () => {
    show(allTwins());

    showPackages(MACHINES.map((machineName, i) => ({ id: 525_594 + i, colour: 'WHITE', machineName })));

    const picture = box(element.querySelector('svg')!);
    const texts = Array.from(element.querySelectorAll('.node > text, .edge text')).map(box);
    tags().forEach((tag, i) => {
      const own = box(tag.querySelector('rect')!);
      expect(own.left >= picture.left && own.right <= picture.right && own.top >= picture.top
        && own.bottom <= picture.bottom).withContext(`tag ${i} inside`).toBeTrue();
      expect(texts.some((text) => overlap(own, text))).withContext(`tag ${i} over a text`).toBeFalse();
      for (const other of nodes().filter((n) => n.getAttribute('data-machine') !== MACHINES[i])) {
        expect(overlap(own, box(other.querySelector('rect')!))).withContext(`tag ${i} on another machine`).toBeFalse();
      }
      const id = box(tag.querySelector('text')!);
      expect(id.left >= own.left && id.right <= own.right).withContext(`ID ${i} fits`).toBeTrue();
    });
  });

  it('names exactly the drawn packages in a legend beside the picture, in order of ID', () => {
    show(allTwins());
    // Without the test's own display rule, so that the component lays itself out.
    element.style.cssText = 'width: 1100px';

    showPackages(three);

    expect(element.querySelector('.legend h3')?.textContent).toBe('Packages in the line');
    expect(legend()).toEqual([
      'Package 4 · RED · MultiProcessing01',
      'Package 7 · BLUE · VacuumGripper01',
      'Package 8 · WHITE · SortingLine01',
    ]);
    expect(Array.from(element.querySelectorAll('.legend li')).map((li) => li.getAttribute('data-package'))).toEqual(
      tags().map((tag) => tag.getAttribute('data-package')),
    );
    expect(box(element.querySelector('.legend')!).left)
      .withContext('beside the picture')
      .toBeGreaterThanOrEqual(box(element.querySelector('svg')!).right);
  });

  it('moves a package to its next machine and removes a completed one from both', () => {
    show(allTwins());
    showPackages(three);
    const tag = tags()[1];

    // Package 7 goes on to the high bay, and package 4 has left the line.
    showPackages([{ id: 7, colour: 'BLUE', machineName: 'HighBay01' }, three[2]]);

    expect(drawn()).toEqual(['7 BLUE HighBay01', '8 WHITE SortingLine01']);
    expect(tags()[0]).withContext('moved, not drawn anew').toBe(tag);
    expect(legend()).toEqual(['Package 7 · BLUE · HighBay01', 'Package 8 · WHITE · SortingLine01']);
  });

  it('says so when no package is in the line', () => {
    show(allTwins());

    showPackages([]);

    expect(tags().length).toBe(0);
    expect(element.querySelector('.legend p')?.textContent).toBe('No package is in the line.');
  });

  it('has no legend and no packages without a run, also after one', () => {
    show(allTwins());
    expect(element.querySelector('.legend')).toBeNull();
    showPackages(three);

    showPackages(null);

    expect(element.querySelector('.legend')).toBeNull();
    expect(tags().length).toBe(0);
  });
});
