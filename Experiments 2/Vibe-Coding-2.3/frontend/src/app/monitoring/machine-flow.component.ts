import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { LiveDataService } from '../core/live-data.service';
import { Machine } from '../core/models';
import { openMachineDetails } from '../shared/machine-details-dialog.component';
import { stateLabel } from '../shared/machine-icons';
import { ALL_STATES, stateColor } from '../shared/state-colors';

interface Position {
  x: number;
  y: number;
}

interface Edge {
  id: string;
  from: string;
  to: string;
  /** Vertical offset so that two opposite connections stay apart. */
  offset: number;
}

const WIDTH = 210;
const HEIGHT = 70;

/** Where each machine is drawn: a row, with the high bay below gripper #2. */
const LAYOUT: Record<string, Position> = {
  SortingLine01: { x: 10, y: 40 },
  VacuumGripper01: { x: 280, y: 40 },
  ConveyorBelt01: { x: 550, y: 40 },
  VacuumGripper02: { x: 820, y: 40 },
  MultiProcessing01: { x: 1090, y: 40 },
  HighBay01: { x: 820, y: 220 },
};

/** Six connections: gripper #2 has two inputs (belt, multi-processing) and two outputs. */
const EDGES: Edge[] = [
  { id: 'sorting-gripper1', from: 'SortingLine01', to: 'VacuumGripper01', offset: 0 },
  { id: 'gripper1-belt', from: 'VacuumGripper01', to: 'ConveyorBelt01', offset: 0 },
  { id: 'belt-gripper2', from: 'ConveyorBelt01', to: 'VacuumGripper02', offset: 0 },
  { id: 'gripper2-multi', from: 'VacuumGripper02', to: 'MultiProcessing01', offset: -12 },
  { id: 'multi-gripper2', from: 'MultiProcessing01', to: 'VacuumGripper02', offset: 12 },
  { id: 'gripper2-highbay', from: 'VacuumGripper02', to: 'HighBay01', offset: 0 },
];

interface Line {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/** The machine flow (MON-4): inline SVG, each machine coloured by its state. */
@Component({
  selector: 'app-machine-flow',
  standalone: true,
  imports: [AsyncPipe, MatDialogModule],
  template: `
    <h1 data-testid="view-title">Machine Flow</h1>
    <svg viewBox="0 0 1320 330" width="100%" role="img" aria-label="Machine flow" data-testid="flow-svg">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#555" />
        </marker>
      </defs>
      @for (e of lines; track e.id) {
        <line data-testid="flow-edge" [attr.data-edge]="e.id" [attr.x1]="e.x1" [attr.y1]="e.y1" [attr.x2]="e.x2" [attr.y2]="e.y2"
              stroke="#555" stroke-width="2.5" marker-end="url(#arrow)" />
      }
      @for (m of machines$ | async; track m.id) {
        @if (position(m); as p) {
          <g class="node" data-testid="flow-node" [attr.data-machine]="m.machineId" [attr.data-state]="m.state"
             tabindex="0" role="button" (click)="open(m)" (keydown.enter)="open(m)">
            <rect [attr.x]="p.x" [attr.y]="p.y" [attr.width]="width" [attr.height]="height" rx="8"
                  [attr.fill]="fill(m)" stroke="#333" stroke-width="1.5" />
            <text [attr.x]="p.x + width / 2" [attr.y]="p.y + 30" text-anchor="middle" font-weight="bold" font-size="14"
                  [attr.fill]="textColor(m)">{{ m.displayName }}</text>
            <text [attr.x]="p.x + width / 2" [attr.y]="p.y + 52" text-anchor="middle" font-size="13"
                  [attr.fill]="textColor(m)">{{ label(m) }}</text>
          </g>
        }
      }
    </svg>
    <ul class="legend" data-testid="flow-legend">
      @for (s of states; track s) {
        <li data-testid="legend-entry"><span class="swatch" [style.background]="color(s)"></span>{{ stateText(s) }}</li>
      }
    </ul>
  `,
  styles: [
    `
      .node { cursor: pointer; }
      .node:focus rect { stroke: #000; stroke-width: 3; }
      .legend { display: flex; flex-wrap: wrap; gap: 16px; list-style: none; padding: 0; }
      .swatch { display: inline-block; width: 14px; height: 14px; margin-right: 6px; border: 1px solid #333; vertical-align: middle; }
    `,
  ],
})
export class MachineFlowComponent {
  private readonly live = inject(LiveDataService);
  private readonly dialog = inject(MatDialog);

  readonly machines$ = this.live.machines$;
  readonly width = WIDTH;
  readonly height = HEIGHT;
  readonly states = ALL_STATES;
  readonly lines: Line[] = EDGES.map((e) => line(e));

  position(m: Machine): Position | undefined {
    return LAYOUT[m.machineId];
  }

  fill(m: Machine): string {
    return stateColor(m.state).fill;
  }

  textColor(m: Machine): string {
    return stateColor(m.state).text;
  }

  color(state: string): string {
    return stateColor(state).fill;
  }

  label(m: Machine): string {
    return stateLabel(m.state);
  }

  stateText(state: string): string {
    return stateLabel(state);
  }

  open(m: Machine): void {
    openMachineDetails(this.dialog, m.machineId);
  }
}

/** A line between the edges of two nodes (horizontal or vertical neighbours). */
function line(e: Edge): Line {
  const a = LAYOUT[e.from];
  const b = LAYOUT[e.to];
  if (a.y === b.y) {
    const y = a.y + HEIGHT / 2 + e.offset;
    return b.x > a.x
      ? { id: e.id, x1: a.x + WIDTH, y1: y, x2: b.x - 2, y2: y }
      : { id: e.id, x1: a.x, y1: y, x2: b.x + WIDTH + 2, y2: y };
  }
  const x = a.x + WIDTH / 2 + e.offset;
  return { id: e.id, x1: x, y1: a.y + HEIGHT, x2: x, y2: b.y - 2 };
}
