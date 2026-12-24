import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { map } from 'rxjs';

import { LiveDataService } from '../core/live-data.service';
import { Machine, MachineState } from '../core/models';
import { MachineDetails } from '../shared/machine-details.service';
import { STATE_COLOURS } from '../shared/state-colours';
import { FLOW_EDGES, FLOW_NODES, NODE_HEIGHT, NODE_WIDTH, VIEW_BOX, arrowHead } from './flow-layout';

/** Machine flow at /monitoring/flow (SRS MON-4). */
@Component({
  selector: 'app-machine-flow',
  standalone: true,
  imports: [AsyncPipe],
  template: `
    <h1>Machine flow</h1>

    <svg [attr.viewBox]="viewBox" role="group" aria-label="Flow of a workpiece through the line">
      @for (edge of edges; track edge.from + edge.to) {
        <g class="edge" [attr.data-edge]="edge.from + '>' + edge.to">
          <line [attr.x1]="edge.x1" [attr.y1]="edge.y1" [attr.x2]="edge.x2" [attr.y2]="edge.y2" />
          <polygon [attr.points]="edge.head" />
        </g>
      }
      @for (node of nodes$ | async; track node.machine.machineId) {
        <g class="node" role="button" tabindex="0"
           [attr.data-machine]="node.machine.machineId"
           [attr.data-state]="node.machine.state"
           [attr.aria-label]="node.machine.displayName + ', ' + node.machine.state"
           [attr.transform]="'translate(' + node.x + ' ' + node.y + ')'"
           (click)="open(node.machine)"
           (keydown.enter)="open(node.machine)"
           (keydown.space)="$event.preventDefault(); open(node.machine)">
          <rect rx="8" [attr.width]="width" [attr.height]="height" [attr.fill]="colours[node.machine.state]" />
          <text class="name" [attr.x]="width / 2" y="32">{{ node.machine.displayName }}</text>
          <text class="state" [attr.x]="width / 2" y="56">{{ node.machine.state }}</text>
        </g>
      }
    </svg>

    <ul class="legend" aria-label="Colours of the states">
      @for (state of states; track state) {
        <li><span class="swatch" [style.background]="colours[state]"></span>{{ state }}</li>
      }
    </ul>
  `,
  styles: [`
    svg { width: 100%; max-width: 1110px; display: block; }
    .edge line { stroke: #546e7a; stroke-width: 3; }
    .edge polygon { fill: #546e7a; }
    .node { cursor: pointer; outline: none; }
    .node rect { stroke: #455a64; stroke-width: 1; }
    .node:hover rect, .node:focus-visible rect { stroke: #3f51b5; stroke-width: 4; }
    text { text-anchor: middle; fill: #212121; }
    .name { font-size: 13px; font-weight: 500; }
    .state { font-size: 12px; }
    .legend { display: flex; flex-wrap: wrap; gap: 8px 20px; list-style: none; padding: 0; font-size: 13px; }
    .legend li { display: flex; align-items: center; gap: 6px; }
    .swatch { width: 16px; height: 16px; border: 1px solid #455a64; border-radius: 3px; }
  `]
})
export class MachineFlowComponent {
  private readonly details = inject(MachineDetails);

  readonly viewBox = VIEW_BOX;
  readonly width = NODE_WIDTH;
  readonly height = NODE_HEIGHT;
  readonly colours = STATE_COLOURS;
  readonly states = Object.keys(STATE_COLOURS) as MachineState[];
  readonly edges = FLOW_EDGES.map(edge => ({ ...edge, head: arrowHead(edge) }));

  /** The machines that have a place in the drawing, with that place. */
  readonly nodes$ = inject(LiveDataService).machines$.pipe(
    map(machines =>
      FLOW_NODES.flatMap(place => {
        const machine = machines.find(candidate => candidate.machineId === place.machineId);
        return machine ? [{ ...place, machine }] : [];
      })
    )
  );

  open(machine: Machine): void {
    this.details.open(machine.machineId);
  }
}
