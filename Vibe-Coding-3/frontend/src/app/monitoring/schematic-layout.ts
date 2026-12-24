/**
 * Where the machines and transfer edges of SRS Figure 2 are drawn, in the units of the schematic's
 * view box. `VacuumGripper01` appears once: every package passes it twice (E3 and E4, E5 and E6).
 */

export const VIEW_WIDTH = 680;
export const VIEW_HEIGHT = 420;
export const NODE_WIDTH = 190;
export const NODE_HEIGHT = 60;

/** The top left corner of each machine: the first three in a left column, the others in a right one. */
export const NODE_POSITIONS: Readonly<Record<string, { x: number; y: number }>> = {
  SortingLine01: { x: 20, y: 20 },
  VacuumGripper02: { x: 20, y: 130 },
  ConveyorBelt01: { x: 20, y: 240 },
  VacuumGripper01: { x: 470, y: 240 },
  MultiProcessing01: { x: 470, y: 350 },
  HighBay01: { x: 470, y: 20 },
};

export interface TransferEdge {
  id: string;
  from: string;
  to: string;
  /** A straight line from the border of the source to the border of the target. */
  start: readonly [number, number];
  end: readonly [number, number];
  label: { x: number; y: number; anchor: 'start' | 'middle' | 'end' };
}

export const TRANSFER_EDGES: readonly TransferEdge[] = [
  {
    id: 'E1', from: 'SortingLine01', to: 'VacuumGripper02',
    start: [115, 80], end: [115, 130], label: { x: 125, y: 110, anchor: 'start' },
  },
  {
    id: 'E2', from: 'VacuumGripper02', to: 'ConveyorBelt01',
    start: [115, 190], end: [115, 240], label: { x: 125, y: 220, anchor: 'start' },
  },
  {
    id: 'E3', from: 'ConveyorBelt01', to: 'VacuumGripper01',
    start: [210, 270], end: [470, 270], label: { x: 340, y: 262, anchor: 'middle' },
  },
  {
    id: 'E4', from: 'VacuumGripper01', to: 'MultiProcessing01',
    start: [535, 300], end: [535, 350], label: { x: 525, y: 330, anchor: 'end' },
  },
  {
    id: 'E5', from: 'MultiProcessing01', to: 'VacuumGripper01',
    start: [595, 350], end: [595, 300], label: { x: 605, y: 330, anchor: 'start' },
  },
  {
    id: 'E6', from: 'VacuumGripper01', to: 'HighBay01',
    start: [565, 240], end: [565, 80], label: { x: 575, y: 165, anchor: 'start' },
  },
];

/**
 * A package is a tag with its ID on the top edge of its machine, near the right corner, clear of the
 * machine's texts and of the edges.
 */
export const TAG_HEIGHT = 20;
export const TAG_INSET = 4;

/** Wide enough for the ID: a run of 365 days can create six digits. */
export function tagWidth(id: number): number {
  return Math.max(24, 10 + 8 * String(id).length);
}

const ARROW_LENGTH = 10;
const ARROW_HALF_WIDTH = 5;

/**
 * The corners of an edge's arrow head, tip first. Drawn as shapes of their own: an SVG marker would
 * need `url(#...)`, which the page's base address breaks on every path but `/`.
 */
export function arrowHead(edge: TransferEdge): [number, number][] {
  const [x, y] = edge.end;
  const length = Math.hypot(x - edge.start[0], y - edge.start[1]);
  const alongX = (x - edge.start[0]) / length;
  const alongY = (y - edge.start[1]) / length;
  const backX = x - ARROW_LENGTH * alongX;
  const backY = y - ARROW_LENGTH * alongY;
  return [
    [x, y],
    [backX - ARROW_HALF_WIDTH * alongY, backY + ARROW_HALF_WIDTH * alongX],
    [backX + ARROW_HALF_WIDTH * alongY, backY - ARROW_HALF_WIDTH * alongX],
  ];
}
