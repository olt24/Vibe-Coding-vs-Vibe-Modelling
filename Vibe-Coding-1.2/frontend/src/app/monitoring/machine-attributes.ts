import { AttributeValue, MachineName, Twin } from '../live/live.model';

type Unit = 'degrees' | 'mm' | 'counts';

interface Attribute {
  name: string;
  unit?: Unit;
}

export interface DetailLine {
  name: string;
  value: string;
}

const VACUUM_GRIPPER: readonly Attribute[] = [
  { name: 'rotation', unit: 'degrees' },
  { name: 'height', unit: 'mm' },
  { name: 'forward', unit: 'mm' }
];

/** The attributes of SRS Table 3.1 for each machine, under their exact names and in the table's order. */
const ATTRIBUTES: Record<MachineName, readonly Attribute[]> = {
  SortingLine01: named('conveyorRunning', 'colorPresent', 'ejectedToBranch'),
  VacuumGripper02: VACUUM_GRIPPER,
  ConveyorBelt01: named('forward', 'conveyorRunning'),
  VacuumGripper01: VACUUM_GRIPPER,
  MultiProcessing01: named('gripperPosition', 'turntablePosVacuum', 'turntablePosBelt', 'turntablePosSaw',
    'sensOven', 'ovenLight', 'compressorOn'),
  HighBay01: [
    ...named('cantileverForward', 'cantileverBackward', 'cantileverUp', 'cantileverDown', 'conveyorForward',
      'conveyorBackward'),
    { name: 'horizontal', unit: 'counts' },
    { name: 'height', unit: 'counts' }
  ]
};

function named(...names: string[]): Attribute[] {
  return names.map((name) => ({ name }));
}

/**
 * Every attribute of the twin's machine with its current value. False, 0 and "none" are values like any
 * other; "unknown" marks a listed attribute that the twin does not hold.
 */
export function detailLines(twin: Twin): DetailLine[] {
  return (ATTRIBUTES[twin.machineName] ?? []).map(({ name, unit }) => ({
    name,
    value: formatValue(twin.attributes[name], unit)
  }));
}

function formatValue(value: AttributeValue | undefined, unit: Unit | undefined): string {
  if (value === undefined) {
    return 'unknown';
  }
  if (value === null) {
    return orNone(value);
  }
  switch (unit) {
    case 'degrees':
      return degrees(value);
    case 'mm':
      return `${value} mm`;
    case 'counts':
      return `${value} counts`;
    default:
      return String(value);
  }
}

/** One decimal. An angle just under 360 rounds to a full turn, which is shown as 0. */
export function degrees(value: AttributeValue | undefined): string {
  const text = Number(value).toFixed(1);
  return `${text === '360.0' ? '0.0' : text}°`;
}

export function orNone(value: AttributeValue | undefined): string {
  return value === null || value === undefined ? 'none' : String(value);
}
