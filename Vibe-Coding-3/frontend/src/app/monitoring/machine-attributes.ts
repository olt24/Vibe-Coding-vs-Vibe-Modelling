/**
 * The type-specific attributes of SRS Table 3.1, in the table's order. The list is written here, and not
 * taken from the received data, so that a value that is missing shows as such instead of vanishing.
 */

import { LiveTwin } from '../live/live.model';

/** How a value is written: as true or false, as an option or "none", or as a number with its unit. */
export type AttributeKind = 'boolean' | 'option' | 'degrees' | 'millimetres' | 'counts';

export interface AttributeRow {
  name: string;
  value: string;
}

type Attributes = readonly (readonly [string, AttributeKind])[];

const SORTING_LINE: Attributes = [
  ['conveyorRunning', 'boolean'],
  ['colorPresent', 'option'],
  ['ejectedToBranch', 'option'],
];

const VACUUM_GRIPPER: Attributes = [
  ['rotation', 'degrees'],
  ['height', 'millimetres'],
  ['forward', 'millimetres'],
];

const CONVEYOR_BELT: Attributes = [
  ['forward', 'boolean'],
  ['conveyorRunning', 'boolean'],
];

const MULTI_PROCESSING: Attributes = [
  ['gripperPosition', 'option'],
  ['turntablePosVacuum', 'boolean'],
  ['turntablePosBelt', 'boolean'],
  ['turntablePosSaw', 'boolean'],
  ['sensOven', 'boolean'],
  ['ovenLight', 'boolean'],
  ['compressorOn', 'boolean'],
];

const HIGH_BAY: Attributes = [
  ['cantileverForward', 'boolean'],
  ['cantileverBackward', 'boolean'],
  ['cantileverUp', 'boolean'],
  ['cantileverDown', 'boolean'],
  ['conveyorForward', 'boolean'],
  ['conveyorBackward', 'boolean'],
  ['horizontal', 'counts'],
  ['height', 'counts'],
];

export const ATTRIBUTES_BY_MACHINE: Readonly<Record<string, Attributes>> = {
  SortingLine01: SORTING_LINE,
  VacuumGripper02: VACUUM_GRIPPER,
  ConveyorBelt01: CONVEYOR_BELT,
  VacuumGripper01: VACUUM_GRIPPER,
  MultiProcessing01: MULTI_PROCESSING,
  HighBay01: HIGH_BAY,
};

const MISSING = '–';

function format(value: unknown, kind: AttributeKind): string {
  if (kind === 'boolean') {
    return typeof value === 'boolean' ? String(value) : MISSING;
  }
  if (kind === 'option') {
    if (value === null) {
      return 'none';
    }
    return typeof value === 'string' ? value : MISSING;
  }
  if (typeof value !== 'number') {
    return MISSING;
  }
  switch (kind) {
    case 'degrees':
      return `${value.toFixed(1)}°`;
    case 'millimetres':
      return `${value} mm`;
    default:
      return `${value} counts`;
  }
}

/** Every attribute of the machine's type with its current value; false, 0 and unset ones included. */
export function attributeRows(twin: LiveTwin): AttributeRow[] {
  return (ATTRIBUTES_BY_MACHINE[twin.machineName] ?? []).map(([name, kind]) => ({
    name,
    value: format(twin.attributes[name], kind),
  }));
}
