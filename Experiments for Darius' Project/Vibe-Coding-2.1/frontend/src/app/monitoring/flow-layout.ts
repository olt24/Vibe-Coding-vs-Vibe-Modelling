/** Where the machine flow draws the machines and their connections (SRS 1.3, MON-4). */

export const NODE_WIDTH = 190;
export const NODE_HEIGHT = 76;
export const VIEW_BOX = '0 0 1110 306';

/** Top left corners by machine ID: the main direction in a row, multi-processing below gripper #2. */
export const FLOW_NODES = [
  { machineId: 'SortingLine01', x: 10, y: 20 },
  { machineId: 'VacuumGripper01', x: 235, y: 20 },
  { machineId: 'ConveyorBelt01', x: 460, y: 20 },
  { machineId: 'VacuumGripper02', x: 685, y: 20 },
  { machineId: 'MultiProcessing01', x: 685, y: 210 },
  { machineId: 'HighBay01', x: 910, y: 20 }
];

export interface FlowEdge {
  from: string;
  to: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

const ROW_MIDDLE = 58;

/** The path of a workpiece; gripper #2 handles it twice. */
export const FLOW_EDGES: FlowEdge[] = [
  { from: 'SortingLine01', to: 'VacuumGripper01', x1: 200, y1: ROW_MIDDLE, x2: 235, y2: ROW_MIDDLE },
  { from: 'VacuumGripper01', to: 'ConveyorBelt01', x1: 425, y1: ROW_MIDDLE, x2: 460, y2: ROW_MIDDLE },
  { from: 'ConveyorBelt01', to: 'VacuumGripper02', x1: 650, y1: ROW_MIDDLE, x2: 685, y2: ROW_MIDDLE },
  { from: 'VacuumGripper02', to: 'MultiProcessing01', x1: 745, y1: 96, x2: 745, y2: 210 },
  { from: 'MultiProcessing01', to: 'VacuumGripper02', x1: 815, y1: 210, x2: 815, y2: 96 },
  { from: 'VacuumGripper02', to: 'HighBay01', x1: 875, y1: ROW_MIDDLE, x2: 910, y2: ROW_MIDDLE }
];

/**
 * Corner points of the arrowhead at the end of a connection. Drawn as a shape, because SVG markers referred
 * to by `url(#id)` do not resolve under the application's base address.
 */
export function arrowHead(edge: FlowEdge): string {
  const length = Math.hypot(edge.x2 - edge.x1, edge.y2 - edge.y1);
  const dx = (edge.x2 - edge.x1) / length;
  const dy = (edge.y2 - edge.y1) / length;
  const backX = edge.x2 - 11 * dx;
  const backY = edge.y2 - 11 * dy;
  return `${edge.x2},${edge.y2} ${backX - 6 * dy},${backY + 6 * dx} ${backX + 6 * dy},${backY - 6 * dx}`;
}
