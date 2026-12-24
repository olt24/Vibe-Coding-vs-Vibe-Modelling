import { AttributeValue, MachineName, Twin } from '../live/twin.model';
import { degrees } from './attribute-summary';

interface Attribute {
  readonly name: string;
  readonly unit?: 'degrees' | 'mm' | 'counts';
}

const flags = (...names: string[]): Attribute[] => names.map((name) => ({ name }));

const VACUUM_GRIPPER: readonly Attribute[] = [
  { name: 'rotation', unit: 'degrees' },
  { name: 'height', unit: 'mm' },
  { name: 'forward', unit: 'mm' },
];

/** The attributes of every machine's twin, in the order of SRS Table 3.1. */
const MACHINE_ATTRIBUTES: Record<MachineName, readonly Attribute[]> = {
  SortingLine01: flags('conveyorRunning', 'colorPresent', 'ejectedToBranch'),
  VacuumGripper02: VACUUM_GRIPPER,
  ConveyorBelt01: flags('forward', 'conveyorRunning'),
  VacuumGripper01: VACUUM_GRIPPER,
  MultiProcessing01: flags('gripperPosition', 'turntablePosVacuum', 'turntablePosBelt', 'turntablePosSaw',
    'sensOven', 'ovenLight', 'compressorOn'),
  HighBay01: [
    ...flags('cantileverForward', 'cantileverBackward', 'cantileverUp', 'cantileverDown',
      'conveyorForward', 'conveyorBackward'),
    { name: 'horizontal', unit: 'counts' },
    { name: 'height', unit: 'counts' },
  ],
};

export interface AttributeRow {
  readonly name: string;
  readonly value: string;
}

/** Every attribute of the twin's machine with its value; none is left out for its value. */
export function attributeRows(twin: Twin): AttributeRow[] {
  return MACHINE_ATTRIBUTES[twin.machineName].map(({ name, unit }) => ({
    name,
    value: format(twin.attributes[name] ?? null, unit),
  }));
}

function format(value: AttributeValue, unit: Attribute['unit']): string {
  if (value === null) {
    return 'none';
  }
  switch (unit) {
    case 'degrees':
      return degrees(value);
    case 'mm':
    case 'counts':
      return `${value} ${unit}`;
    default:
      return String(value);
  }
}
