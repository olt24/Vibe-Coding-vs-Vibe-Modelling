import { ChangeDetectionStrategy, Component, Input, OnChanges } from '@angular/core';

import { MachineName, TwinState } from '../live/live.model';
import { PlacedPackage, ShownTwin } from './shown-twin';

interface Node {
  machine: MachineName;
  x: number;
  y: number;
}

interface Edge {
  id: string;
  from: MachineName;
  to: MachineName;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  labelX: number;
  labelY: number;
  labelAnchor: 'start' | 'middle' | 'end';
}

/** A machine's node as drawn; `state` is null while nothing is known about the machine. */
export interface SchematicNode extends Node {
  state: TwinState | null;
  /** The package to draw at the machine; always null for live twins. */
  held: PlacedPackage | null;
}

const NODE_WIDTH = 160;
// A row each for the name, the state and a package. Live twins get the same height, so nothing jumps
// when the view switches.
const NODE_HEIGHT = 82;

// The path of SRS Figure 2, laid out sideways. VacuumGripper01 is drawn once; packages visit it twice.
const NODES: readonly Node[] = [
  { machine: 'SortingLine01', x: 4, y: 16 },
  { machine: 'VacuumGripper02', x: 214, y: 16 },
  { machine: 'ConveyorBelt01', x: 424, y: 16 },
  { machine: 'VacuumGripper01', x: 634, y: 16 },
  { machine: 'MultiProcessing01', x: 634, y: 172 },
  { machine: 'HighBay01', x: 844, y: 16 }
];

/** The six transfer edges of SRS Table 4.1, each drawn from its source to its target. */
const EDGES: readonly Edge[] = [
  across('E1', 'SortingLine01', 'VacuumGripper02', 164),
  across('E2', 'VacuumGripper02', 'ConveyorBelt01', 374),
  across('E3', 'ConveyorBelt01', 'VacuumGripper01', 584),
  {
    id: 'E4', from: 'VacuumGripper01', to: 'MultiProcessing01',
    x1: 684, y1: 98, x2: 684, y2: 172, labelX: 674, labelY: 139, labelAnchor: 'end'
  },
  {
    id: 'E5', from: 'MultiProcessing01', to: 'VacuumGripper01',
    x1: 744, y1: 172, x2: 744, y2: 98, labelX: 754, labelY: 139, labelAnchor: 'start'
  },
  across('E6', 'VacuumGripper01', 'HighBay01', 794)
];

/** An edge to the right between neighbours in the row. */
function across(id: string, from: MachineName, to: MachineName, x1: number): Edge {
  return { id, from, to, x1, y1: 57, x2: x1 + 50, y2: 57, labelX: x1 + 23, labelY: 48, labelAnchor: 'middle' };
}

/**
 * The line along the package path, each machine coloured by its state. With simulated twins it also draws
 * the packages in the line and, beside it, a legend naming them (MON-2).
 */
@Component({
  selector: 'app-line-schematic',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './line-schematic.component.html',
  styleUrl: './line-schematic.component.css'
})
export class LineSchematicComponent implements OnChanges {
  @Input({ required: true }) twins: readonly ShownTwin[] = [];
  /** The packages in the simulated line; null for live twins, whose packages are unknown. */
  @Input() packages: readonly PlacedPackage[] | null = null;

  readonly edges = EDGES;
  readonly nodeWidth = NODE_WIDTH;
  readonly nodeHeight = NODE_HEIGHT;
  nodes: SchematicNode[] = [];

  ngOnChanges(): void {
    const states = new Map(this.twins.map((twin) => [twin.machineName, twin.state]));
    this.nodes = NODES.map((node) => ({
      ...node,
      state: states.get(node.machine) ?? null,
      held: this.packages?.find((placed) => placed.machine === node.machine) ?? null
    }));
  }
}
