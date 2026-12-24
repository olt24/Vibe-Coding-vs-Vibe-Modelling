import { Machine } from '../core/models';
import { stateLabel } from './machine-icons';

export interface DetailRow {
  label: string;
  value: string;
}

export function yesNo(value: unknown): string {
  return value === true ? 'yes' : 'no';
}

/** One value for a pair of signals; if both are true the first named wins (I-6). */
export function axis(first: unknown, second: unknown, firstText: string, secondText: string): string {
  if (first === true) {
    return firstText;
  }
  return second === true ? secondText : 'none';
}

export function degrees(value: unknown): string {
  return `${Number(value).toFixed(2)} °`;
}

export function millimetres(value: unknown): string {
  return `${Number(value)} mm`;
}

function booleans(m: Machine, labels: [string, string][]): DetailRow[] {
  return labels.map(([attribute, label]) => ({ label, value: yesNo(m[attribute]) }));
}

/** The rows of the machine details (MON-3), in readable form. */
export function describeMachine(m: Machine): DetailRow[] {
  const rows: DetailRow[] = [
    { label: 'Display name', value: m.displayName },
    { label: 'State', value: stateLabel(m.state) },
    { label: 'Temperature', value: `${Number(m.temperature).toFixed(2)} °C` },
    { label: 'RPM', value: `${m.rpm}` },
    { label: 'Last maintenance', value: m.lastMaintenance },
    { label: 'Maintenance due', value: m.maintenanceDue },
  ];
  switch (m.name) {
    case 'SortingLine':
      rows.push(
        ...booleans(m, [
          ['conveyorRunning', 'Conveyor running'],
          ['compressorRunning', 'Compressor running'],
          ['actRedEjector', 'Red ejector'],
        ]),
      );
      break;
    case 'VacuumGripper':
      rows.push(
        { label: 'Vertical axis', value: axis(m['actVerticalUp'], m['actVerticalDown'], 'up', 'down') },
        { label: 'Rotation axis', value: axis(m['actRotRight'], m['actRotLeft'], 'right', 'left') },
        { label: 'Arm axis', value: axis(m['actArmOut'], m['actArmIn'], 'out', 'in') },
        ...booleans(m, [
          ['compressorOn', 'Compressor on'],
          ['valve', 'Valve'],
        ]),
        { label: 'Rotation', value: degrees(m['rotation']) },
        { label: 'Height', value: millimetres(m['height']) },
        { label: 'Forward', value: millimetres(m['forward']) },
      );
      break;
    case 'ConveyorBelt':
      rows.push(
        { label: 'Direction', value: m['forward'] === true ? 'forward' : 'backward' },
        ...booleans(m, [['conveyorRunning', 'Conveyor running']]),
      );
      break;
    case 'MultiProcessingwithOven':
      rows.push(
        ...booleans(m, [
          ['conveyorRunning', 'Conveyor running'],
          ['actOvenInward', 'Oven inward'],
          ['sensOven', 'Oven sensor'],
          ['ovenLight', 'Oven light'],
          ['actGripperToOven', 'Gripper to oven'],
          ['sensTurntablePosVacuum', 'Turntable at vacuum'],
          ['actRotClockwise', 'Turntable clockwise'],
          ['sensTurntablePosSaw', 'Turntable at saw'],
          ['actSaw', 'Saw'],
          ['conveyorForward', 'Conveyor forward'],
          ['compressor', 'Compressor'],
        ]),
      );
      break;
    case 'HighBay':
      rows.push(
        ...booleans(m, [
          ['actDown', 'Down'],
          ['actUp', 'Up'],
          ['actCantileverForward', 'Cantilever forward'],
          ['actCantileverBackward', 'Cantilever backward'],
        ]),
      );
      break;
  }
  return rows;
}
