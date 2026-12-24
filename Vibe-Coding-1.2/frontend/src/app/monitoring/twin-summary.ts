import { AttributeValue, Twin } from '../live/live.model';
import { degrees, orNone } from './machine-attributes';
import { ShownTwin, describePackage, isSimulated } from './shown-twin';

export interface SummaryLine {
  label: string;
  value: string;
}

const line = (label: string, value: string): SummaryLine => ({ label, value });

/**
 * The short summary that a card shows: of a live twin's attributes, or of a simulated twin, which has
 * none, its Table 4.2 state name and held package (PLAN.md I-8).
 */
export function summarize(twin: ShownTwin): SummaryLine[] {
  return isSimulated(twin)
    ? [line('State name', twin.stateName), line('Package', describePackage(twin.heldPackage))]
    : summarizeAttributes(twin);
}

function summarizeAttributes(twin: Twin): SummaryLine[] {
  const a = twin.attributes;
  switch (twin.machineName) {
    case 'SortingLine01':
      return [
        line('Conveyor', running(a['conveyorRunning'])),
        line('Colour', orNone(a['colorPresent'])),
        line('Ejected to', orNone(a['ejectedToBranch']))
      ];
    case 'VacuumGripper01':
    case 'VacuumGripper02':
      return [
        line('Rotation', degrees(a['rotation'])),
        line('Height', `${a['height']} mm`),
        line('Forward', `${a['forward']} mm`)
      ];
    case 'ConveyorBelt01':
      return [
        line('Conveyor', running(a['conveyorRunning'])),
        line('Direction forward', yesNo(a['forward']))
      ];
    case 'MultiProcessing01':
      return [
        line('Gripper', orNone(a['gripperPosition'])),
        line('Turntable at', listed(a, {
          turntablePosVacuum: 'vacuum', turntablePosBelt: 'belt', turntablePosSaw: 'saw'
        })),
        line('Oven sensor', yesNo(a['sensOven'])),
        line('Oven light', onOff(a['ovenLight'])),
        line('Compressor', onOff(a['compressorOn']))
      ];
    case 'HighBay01':
      return [
        line('Horizontal', `${a['horizontal']} counts`),
        line('Height', `${a['height']} counts`),
        line('Cantilever moving', listed(a, {
          cantileverForward: 'forward', cantileverBackward: 'backward', cantileverUp: 'up', cantileverDown: 'down'
        })),
        line('Conveyor moving', listed(a, { conveyorForward: 'forward', conveyorBackward: 'backward' }))
      ];
    default:
      return [];
  }
}

function running(value: AttributeValue | undefined): string {
  return value === true ? 'running' : 'stopped';
}

function yesNo(value: AttributeValue | undefined): string {
  return value === true ? 'yes' : 'no';
}

function onOff(value: AttributeValue | undefined): string {
  return value === true ? 'on' : 'off';
}

/** The names of the boolean attributes that are true, or "none". */
function listed(attributes: Twin['attributes'], names: Record<string, string>): string {
  const active = Object.entries(names)
    .filter(([attribute]) => attributes[attribute] === true)
    .map(([, name]) => name);
  return active.length ? active.join(', ') : 'none';
}
