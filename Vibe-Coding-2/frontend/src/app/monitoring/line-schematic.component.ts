import { Component, Input, OnChanges } from '@angular/core';

import { HeldPackage } from '../live/run.model';
import { MachineName, TwinState } from '../live/twin.model';

/** What the schematic needs to know about a machine. */
export interface SchematicMachine {
  readonly machineName: MachineName;
  readonly state: TwinState;
  readonly heldPackage?: HeldPackage | null;
}

/** A package in the line and the machine that holds it. */
interface PlacedPackage extends HeldPackage {
  readonly machineName: MachineName;
}

interface Point {
  readonly x: number;
  readonly y: number;
}

const NODE_WIDTH = 180;
const NODE_HEIGHT = 56;

/**
 * Where a node shows its package, at the right end of the line of its state: wide
 * enough for six digits, as the longest run has 525,600 packages.
 */
const MARKER = { x: 122, y: 33, width: 52, height: 18 };

/** The top left corners of the machines, laid out as in SRS Figure 2. */
const POSITIONS: Record<MachineName, Point> = {
  SortingLine01: { x: 20, y: 8 },
  VacuumGripper02: { x: 20, y: 104 },
  ConveyorBelt01: { x: 20, y: 200 },
  VacuumGripper01: { x: 320, y: 200 },
  MultiProcessing01: { x: 320, y: 296 },
  HighBay01: { x: 320, y: 8 },
};

interface Edge {
  /** Its place along the package path, from 1. */
  readonly step: number;
  readonly from: MachineName;
  readonly to: MachineName;
  readonly line: string;
  readonly head: string;
  readonly label: Point;
}

/** A straight transfer from one point to another, with an arrowhead at its end. */
function edge(step: number, from: MachineName, to: MachineName, start: Point, end: Point, label: Point): Edge {
  const length = Math.hypot(end.x - start.x, end.y - start.y);
  const along = { x: (end.x - start.x) / length, y: (end.y - start.y) / length };
  const base = { x: end.x - 10 * along.x, y: end.y - 10 * along.y };
  const corner = (side: number) => `${base.x - side * 5 * along.y},${base.y + side * 5 * along.x}`;
  return {
    step,
    from,
    to,
    line: `M${start.x},${start.y} L${base.x},${base.y}`,
    head: `${end.x},${end.y} ${corner(1)} ${corner(-1)}`,
    label,
  };
}

/** The six transfers of SRS Figure 2, in the order of the package path. */
const EDGES: readonly Edge[] = [
  edge(1, 'SortingLine01', 'VacuumGripper02', { x: 110, y: 64 }, { x: 110, y: 104 }, { x: 124, y: 85 }),
  edge(2, 'VacuumGripper02', 'ConveyorBelt01', { x: 110, y: 160 }, { x: 110, y: 200 }, { x: 124, y: 181 }),
  edge(3, 'ConveyorBelt01', 'VacuumGripper01', { x: 200, y: 228 }, { x: 320, y: 228 }, { x: 260, y: 217 }),
  edge(4, 'VacuumGripper01', 'MultiProcessing01', { x: 380, y: 256 }, { x: 380, y: 296 }, { x: 366, y: 277 }),
  edge(5, 'MultiProcessing01', 'VacuumGripper01', { x: 440, y: 296 }, { x: 440, y: 256 }, { x: 454, y: 277 }),
  edge(6, 'VacuumGripper01', 'HighBay01', { x: 410, y: 200 }, { x: 410, y: 64 }, { x: 424, y: 133 }),
];

/**
 * The line along the package path, each machine coloured by its state. It shows
 * whichever twins it is given, and the packages they hold only when asked to.
 */
@Component({
  selector: 'app-line-schematic',
  standalone: true,
  templateUrl: './line-schematic.component.html',
  styleUrl: './line-schematic.component.css',
})
export class LineSchematicComponent implements OnChanges {
  @Input({ required: true }) machines: readonly SchematicMachine[] = [];
  /** Draws each held package, with a legend; live twins have none (MON-2). */
  @Input() showPackages = false;

  /** The packages in the line, oldest first. */
  packages: readonly PlacedPackage[] = [];

  readonly edges = EDGES;
  readonly positions = POSITIONS;
  readonly nodeWidth = NODE_WIDTH;
  readonly nodeHeight = NODE_HEIGHT;
  readonly marker = MARKER;

  ngOnChanges(): void {
    this.packages = this.machines
      .flatMap(({ machineName, heldPackage }) =>
        this.showPackages && heldPackage ? [{ ...heldPackage, machineName }] : [])
      .sort((a, b) => a.id - b.id);
  }

  /** The middle of the line of the state, which makes room for a package. */
  stateX(machine: SchematicMachine): number {
    return (this.showPackages && machine.heldPackage ? MARKER.x : NODE_WIDTH) / 2;
  }
}
