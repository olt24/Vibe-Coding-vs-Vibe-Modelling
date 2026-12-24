import { LiveTwin } from '../live/live.model';

export interface SummaryLine {
  label: string;
  value: string;
}

const MISSING = '–';

/** The short summary of a card, by machine. Zero, "off" and unset values are shown, not left out. */
export function summarize(twin: LiveTwin): SummaryLine[] {
  const attributes = twin.attributes;
  const line = (label: string, value: string): SummaryLine => ({ label, value });
  const option = (name: string) => (attributes[name] === null ? 'none' : String(attributes[name] ?? MISSING));
  const flag = (name: string, on: string, off: string) => (attributes[name] === true ? on : off);
  const numberWith = (name: string, unit: string, format = (value: number) => String(value)) => {
    const value = attributes[name];
    return typeof value === 'number' ? `${format(value)}${unit}` : MISSING;
  };
  /** The labels of the flags that are set, or the given word if none is. */
  const active = (flags: [string, string][], none: string) =>
    flags.filter(([name]) => attributes[name] === true).map(([, label]) => label).join(', ') || none;

  switch (twin.machineName) {
    case 'SortingLine01':
      return [
        line('Conveyor', flag('conveyorRunning', 'running', 'stopped')),
        line('Colour', option('colorPresent')),
        line('Ejected to', option('ejectedToBranch')),
      ];
    case 'VacuumGripper01':
    case 'VacuumGripper02':
      return [
        line('Rotation', numberWith('rotation', '°', (degrees) => degrees.toFixed(1))),
        line('Height', numberWith('height', ' mm')),
        line('Forward', numberWith('forward', ' mm')),
      ];
    case 'ConveyorBelt01':
      return [
        line('Conveyor', flag('conveyorRunning', 'running', 'stopped')),
        line('Forward', flag('forward', 'yes', 'no')),
      ];
    case 'MultiProcessing01':
      return [
        line('Gripper', option('gripperPosition')),
        line(
          'Turntable at',
          active(
            [
              ['turntablePosVacuum', 'vacuum'],
              ['turntablePosBelt', 'belt'],
              ['turntablePosSaw', 'saw'],
            ],
            'none',
          ),
        ),
        line('Oven sensor', flag('sensOven', 'on', 'off')),
        line('Oven light', flag('ovenLight', 'on', 'off')),
        line('Compressor', flag('compressorOn', 'on', 'off')),
      ];
    case 'HighBay01':
      return [
        line('Horizontal', numberWith('horizontal', ' counts')),
        line('Height', numberWith('height', ' counts')),
        line(
          'Cantilever',
          active(
            [
              ['cantileverForward', 'forward'],
              ['cantileverBackward', 'backward'],
              ['cantileverUp', 'up'],
              ['cantileverDown', 'down'],
            ],
            'off',
          ),
        ),
        line(
          'Conveyor',
          active(
            [
              ['conveyorForward', 'forward'],
              ['conveyorBackward', 'backward'],
            ],
            'off',
          ),
        ),
      ];
    default:
      return [];
  }
}
