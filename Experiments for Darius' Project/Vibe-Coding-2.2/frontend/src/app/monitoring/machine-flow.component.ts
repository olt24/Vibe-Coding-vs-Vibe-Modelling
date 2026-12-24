import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { LiveDataService } from '../core/live-data.service';
import { Machine } from '../core/models';
import { MachineDetailsDialogComponent } from '../shared/machine-details-dialog.component';
import { STATES, stateColor, stateTextColor } from '../shared/state-colors';

const NODE_WIDTH = 180;
const NODE_HEIGHT = 64;

/** Where each machine is drawn. VacuumGripper #2 appears once although the workpiece passes it twice. */
const NODES: { id: string; x: number; y: number }[] = [
  { id: 'SortingLine01', x: 10, y: 150 },
  { id: 'VacuumGripper01', x: 215, y: 150 },
  { id: 'ConveyorBelt01', x: 420, y: 150 },
  { id: 'VacuumGripper02', x: 625, y: 150 },
  { id: 'MultiProcessing01', x: 900, y: 40 },
  { id: 'HighBay01', x: 900, y: 260 },
];

/** The six connections of the flow; gripper #2 has two inputs (belt, multi-processing) and two outputs. */
const EDGES: { from: string; to: string; d: string }[] = [
  { from: 'SortingLine01', to: 'VacuumGripper01', d: 'M190,182 L215,182' },
  { from: 'VacuumGripper01', to: 'ConveyorBelt01', d: 'M395,182 L420,182' },
  { from: 'ConveyorBelt01', to: 'VacuumGripper02', d: 'M600,182 L625,182' },
  { from: 'VacuumGripper02', to: 'MultiProcessing01', d: 'M805,160 C850,160 860,80 900,80' },
  { from: 'MultiProcessing01', to: 'VacuumGripper02', d: 'M900,98 C860,98 850,176 805,176' },
  { from: 'VacuumGripper02', to: 'HighBay01', d: 'M805,200 C850,200 860,280 900,280' },
];

/** MON-4: the six machines as a connected flow, each coloured by its state; selecting one opens its details. */
@Component({
  selector: 'app-machine-flow',
  standalone: true,
  imports: [MatDialogModule],
  template: `
    <h1>Machine flow</h1>
    <svg class="flow" viewBox="0 0 1100 360" role="img" aria-label="Machine flow" data-testid="flow">
      <defs>
        <marker id="flow-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="11"
                markerHeight="11" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#555" />
        </marker>
      </defs>
      @for (e of edges; track e.from + '>' + e.to) {
        <path data-testid="flow-edge" [attr.data-from]="e.from" [attr.data-to]="e.to" [attr.d]="e.d" fill="none"
              stroke="#555" stroke-width="2" marker-end="url(#flow-arrow)" />
      }
      @for (n of nodes(); track n.machine.machineId) {
        <g data-testid="flow-node" [attr.data-machine]="n.machine.machineId" role="button" tabindex="0"
           [attr.aria-label]="n.machine.displayName + ', ' + n.machine.state" class="node"
           (click)="open(n.machine)" (keydown.enter)="open(n.machine)"
           (keydown.space)="open(n.machine); $event.preventDefault()">
          <rect [attr.x]="n.x" [attr.y]="n.y" [attr.width]="width" [attr.height]="height" rx="10"
                [attr.fill]="color(n.machine.state)" stroke="#333" stroke-width="1.5" />
          <text [attr.x]="n.x + width / 2" [attr.y]="n.y + 27" text-anchor="middle" [attr.font-size]="nameSize(n.machine)" font-weight="600"
                [attr.fill]="textColor(n.machine.state)" data-testid="flow-name">{{ n.machine.displayName }}</text>
          <text [attr.x]="n.x + width / 2" [attr.y]="n.y + 48" text-anchor="middle" font-size="12"
                [attr.fill]="textColor(n.machine.state)" data-testid="flow-state">{{ n.machine.state }}</text>
        </g>
      }
    </svg>
    <ul class="legend" data-testid="flow-legend">
      @for (s of states; track s) {
        <li data-testid="legend-item" [attr.data-state]="s">
          <span class="swatch" [style.background]="color(s)"></span>{{ s }}
        </li>
      }
    </ul>
  `,
  styles: [
    `
      .flow { width: 100%; max-width: 1100px; height: auto; background: #fafafa; border: 1px solid #ddd; border-radius: 8px; }
      .node { cursor: pointer; }
      .node:focus { outline: none; }
      .node:focus rect { stroke: #1a237e; stroke-width: 3; }
      .legend { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 8px 20px; font-size: 13px; }
      .legend li { display: flex; align-items: center; gap: 6px; }
      .swatch { display: inline-block; width: 16px; height: 16px; border: 1px solid #333; border-radius: 3px; }
    `,
  ],
})
export class MachineFlowComponent {
  private readonly live = inject(LiveDataService);
  private readonly dialog = inject(MatDialog);

  readonly width = NODE_WIDTH;
  readonly height = NODE_HEIGHT;
  readonly edges = EDGES;
  readonly states = STATES;
  readonly color = stateColor;
  readonly textColor = stateTextColor;

  private readonly machines = toSignal(this.live.machines$, { initialValue: [] as Machine[] });
  /** A node is drawn once its machine has been loaded. */
  readonly nodes = computed(() =>
    NODES.flatMap((n) => {
      const machine = this.machines().find((m) => m.machineId === n.id);
      return machine ? [{ ...n, machine }] : [];
    }),
  );

  constructor() {
    this.live.connect();
  }

  /** Long names such as MultiProcessingwithOven #1 get a smaller font so that they stay inside their node. */
  nameSize(m: Machine): number {
    return m.displayName.length > 22 ? 11 : 14;
  }

  open(m: Machine): void {
    MachineDetailsDialogComponent.open(this.dialog, m.machineId);
  }
}
