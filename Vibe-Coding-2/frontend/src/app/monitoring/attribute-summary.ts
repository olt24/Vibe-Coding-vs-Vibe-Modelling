import { AttributeValue, Twin } from '../live/twin.model';

export interface SummaryItem {
  readonly label: string;
  readonly value: string;
}

const NONE = 'none';

/** A short summary of a twin's attributes (SRS MON-1), by the type of its machine. */
export function summarize(twin: Twin): SummaryItem[] {
  const a = twin.attributes;
  switch (twin.machineName) {
    case 'SortingLine01':
      return [
        item('Conveyor running', yesNo(a['conveyorRunning'])),
        item('Colour present', enumeration(a['colorPresent'])),
        item('Ejected to branch', enumeration(a['ejectedToBranch'])),
      ];
    case 'VacuumGripper01':
    case 'VacuumGripper02':
      return [
        item('Rotation', degrees(a['rotation'])),
        item('Height', `${a['height']} mm`),
        item('Forward', `${a['forward']} mm`),
      ];
    case 'ConveyorBelt01':
      return [item('Forward', yesNo(a['forward'])), item('Conveyor running', yesNo(a['conveyorRunning']))];
    case 'MultiProcessing01':
      return [
        item('Gripper', enumeration(a['gripperPosition'])),
        item('Turntable at', names(a, { turntablePosVacuum: 'vacuum', turntablePosBelt: 'belt', turntablePosSaw: 'saw' })),
        item('Active', names(a, { sensOven: 'oven sensor', ovenLight: 'oven light', compressorOn: 'compressor' })),
      ];
    case 'HighBay01':
      return [
        item('Horizontal', `${a['horizontal']} counts`),
        item('Height', `${a['height']} counts`),
        item('Cantilever', names(a, {
          cantileverForward: 'forward',
          cantileverBackward: 'backward',
          cantileverUp: 'up',
          cantileverDown: 'down',
        })),
        item('Conveyor', names(a, { conveyorForward: 'forward', conveyorBackward: 'backward' })),
      ];
  }
}

function item(label: string, value: string): SummaryItem {
  return { label, value };
}

function yesNo(value: AttributeValue): string {
  return value ? 'yes' : 'no';
}

function enumeration(value: AttributeValue): string {
  return value === null ? NONE : String(value);
}

/** One decimal. An angle just below 360 must not read as 360.0. */
export function degrees(value: AttributeValue): string {
  const text = Number(value).toFixed(1);
  return `${text === '360.0' ? '0.0' : text}°`;
}

/** The names of those flags that are true. */
function names(attributes: Twin['attributes'], flags: Record<string, string>): string {
  const active = Object.entries(flags).filter(([attribute]) => attributes[attribute] === true);
  return active.length ? active.map(([, name]) => name).join(', ') : NONE;
}
