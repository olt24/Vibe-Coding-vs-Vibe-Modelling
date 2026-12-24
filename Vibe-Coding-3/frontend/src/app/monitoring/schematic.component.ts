import { ChangeDetectionStrategy, Component, Input, OnChanges } from '@angular/core';

import { MACHINES, MachineState } from '../live/live.model';
import {
  NODE_HEIGHT,
  NODE_POSITIONS,
  NODE_WIDTH,
  TAG_HEIGHT,
  TAG_INSET,
  TRANSFER_EDGES,
  VIEW_HEIGHT,
  VIEW_WIDTH,
  arrowHead,
  tagWidth,
} from './schematic-layout';
import { ShownPackage } from './shown-twins';

interface SchematicNode {
  name: string;
  x: number;
  y: number;
  /** Null until a twin of the machine has arrived. */
  state: MachineState | null;
}

interface PackageTag extends ShownPackage {
  x: number;
  y: number;
  width: number;
}

/**
 * The line along the package path (SRS Figure 2), each machine coloured by its state. Given the
 * packages of a run, it draws each at its machine and names them in a legend beside the picture
 * (SRS MON-2).
 */
@Component({
  selector: 'app-schematic',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="picture"><div class="scroll">
      <svg [attr.viewBox]="viewBox" role="group" aria-label="Schematic of the line along the package path">
        <g class="edges">
          @for (edge of edges; track edge.id) {
            <g class="edge" [attr.data-edge]="edge.id" [attr.data-from]="edge.from" [attr.data-to]="edge.to">
              <title>{{ edge.id }}: {{ edge.from }} to {{ edge.to }}</title>
              <line
                [attr.x1]="edge.start[0]" [attr.y1]="edge.start[1]"
                [attr.x2]="edge.end[0]" [attr.y2]="edge.end[1]" />
              <polygon [attr.points]="edge.arrow" />
              <text [attr.x]="edge.label.x" [attr.y]="edge.label.y" [attr.text-anchor]="edge.label.anchor">
                {{ edge.id }}
              </text>
            </g>
          }
        </g>
        @for (node of nodes; track node.name) {
          <g class="node" [attr.data-machine]="node.name" [attr.data-state]="node.state"
             [attr.transform]="'translate(' + node.x + ',' + node.y + ')'">
            <rect [attr.width]="width" [attr.height]="height" rx="8" />
            <text class="name" [attr.x]="width / 2" [attr.y]="node.state ? 26 : 35">{{ node.name }}</text>
            @if (node.state) {
              <text class="state-text" [attr.x]="width / 2" y="46">{{ node.state }}</text>
            }
          </g>
        }
        <!-- Last, so that no machine covers a tag. -->
        @for (tag of tags; track tag.id) {
          <g class="package" [attr.data-package]="tag.id" [attr.data-colour]="tag.colour"
             [attr.data-machine]="tag.machineName" [attr.transform]="'translate(' + tag.x + ',' + tag.y + ')'">
            <title>Package {{ tag.id }}, {{ tag.colour }}, at {{ tag.machineName }}</title>
            <rect [attr.width]="tag.width" [attr.height]="tagHeight" rx="10" />
            <text [attr.x]="tag.width / 2" y="14">{{ tag.id }}</text>
          </g>
        }
      </svg>
    </div></div>
    @if (packages) {
      <section class="legend" aria-labelledby="package-legend">
        <h3 id="package-legend">Packages in the line</h3>
        @if (packages.length) {
          <ul>
            @for (entry of packages; track entry.id) {
              <li [attr.data-package]="entry.id">
                <span class="swatch" [attr.data-colour]="entry.colour" aria-hidden="true"></span>
                Package {{ entry.id }} · {{ entry.colour }} · {{ entry.machineName }}
              </li>
            }
          </ul>
        } @else {
          <p>No package is in the line.</p>
        }
      </section>
    }
  `,
  styles: `
    /* The legend stands beside the picture, and below it where there is no room. */
    :host { display: flex; flex-wrap: wrap; gap: 16px 32px; align-items: flex-start; }
    .picture { flex: 1 1 520px; min-width: 0; max-width: 680px; }
    .legend { flex: 0 1 320px; min-width: 240px; }
    .legend h3 { margin: 0 0 8px; font-size: 14px; font-weight: 500; }
    .legend ul { list-style: none; margin: 0; padding: 0; font-variant-numeric: tabular-nums; }
    .legend li { display: flex; align-items: center; gap: 8px; line-height: 1.8; }
    .legend p { margin: 0; }
    .swatch { flex: none; width: 12px; height: 12px; border-radius: 50%; border: 1px solid #212121; }
    .swatch[data-colour='RED'] { background: var(--package-red); }
    .swatch[data-colour='BLUE'] { background: var(--package-blue); }
    .swatch[data-colour='WHITE'] { background: var(--package-white); }
    /* On a narrow screen the schematic scrolls rather than becoming unreadably small. */
    .scroll { overflow-x: auto; }
    svg { display: block; width: 100%; min-width: 520px; max-width: 680px; }
    text { font-family: Roboto, "Helvetica Neue", Arial, sans-serif; }
    .edge line { stroke: #757575; stroke-width: 2; }
    .edge polygon { fill: #757575; }
    .edge text { fill: rgba(0, 0, 0, 0.6); font-size: 12px; }
    .node text { text-anchor: middle; }
    .name { font-size: 15px; }
    .state-text { font-size: 12px; font-weight: 700; }
    /* Without a twin: an outline, which claims no state. */
    .node rect { fill: #fff; stroke: #9e9e9e; stroke-dasharray: 4 3; }
    .node text { fill: rgba(0, 0, 0, 0.87); }
    .node[data-state] rect { stroke: none; }
    .node[data-state] text { fill: #fff; }
    .node[data-state='IDLE'] rect { fill: var(--state-idle); }
    .node[data-state='RUNNING'] rect { fill: var(--state-running); }
    .node[data-state='OVERHEATED'] rect { fill: var(--state-overheated); }
    /* A light rim with a dark shadow stands out on every state colour and on the white page. */
    .package rect { stroke: #fff; stroke-width: 2; filter: drop-shadow(0 0 1px #000); }
    .package text { fill: #fff; font-size: 12px; font-weight: 700; text-anchor: middle; }
    .package[data-colour='RED'] rect { fill: var(--package-red); }
    .package[data-colour='BLUE'] rect { fill: var(--package-blue); }
    .package[data-colour='WHITE'] rect { fill: var(--package-white); }
    .package[data-colour='WHITE'] text { fill: #212121; }
  `,
})
export class SchematicComponent implements OnChanges {
  @Input() twins: readonly { machineName: string; state: MachineState }[] = [];
  /** The packages of a run, in order of ID; null without a run, and then there is no legend. */
  @Input() packages: readonly ShownPackage[] | null = null;

  readonly viewBox = `0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`;
  readonly width = NODE_WIDTH;
  readonly height = NODE_HEIGHT;
  readonly edges = TRANSFER_EDGES.map((edge) => ({ ...edge, arrow: arrowHead(edge).join(' ') }));

  readonly tagHeight = TAG_HEIGHT;

  nodes: SchematicNode[] = this.nodesFor([]);
  tags: PackageTag[] = [];

  ngOnChanges(): void {
    this.nodes = this.nodesFor(this.twins);
    this.tags = (this.packages ?? []).map((entry) => {
      const node = NODE_POSITIONS[entry.machineName];
      const width = tagWidth(entry.id);
      return { ...entry, width, x: node.x + NODE_WIDTH - TAG_INSET - width, y: node.y - TAG_HEIGHT / 2 };
    });
  }

  private nodesFor(twins: SchematicComponent['twins']): SchematicNode[] {
    return MACHINES.map((name) => ({
      name,
      ...NODE_POSITIONS[name],
      state: twins.find((twin) => twin.machineName === name)?.state ?? null,
    }));
  }
}
