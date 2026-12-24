import { Machine } from '../core/models';

/** One line of the machine details (MON-3). */
export interface DetailRow {
  label: string;
  value: string;
}

/** The Font Awesome 4.7 icon class of a machine type. */
export function machineIcon(type: string): string {
  switch (type) {
    case 'ConveyorBelt':
      return 'fa-exchange';
    case 'HighBay':
      return 'fa-archive';
    case 'MultiProcessingwithOven':
      return 'fa-fire';
    case 'SortingLine':
      return 'fa-random';
    case 'VacuumGripper':
      return 'fa-hand-grab-o';
    default:
      return 'fa-cog';
  }
}

const yesNo = (value: unknown): string => (value === true ? 'yes' : 'no');

/** One value per axis from its two signals; if both are true the first one named wins (I-6). */
const axis = (first: unknown, second: unknown, firstName: string, secondName: string): string =>
  first === true ? firstName : second === true ? secondName : 'none';

const flags = (m: Machine, entries: [string, string][]): DetailRow[] =>
  entries.map(([label, key]) => ({ label, value: yesNo(m[key]) }));

/** The attributes of the machine's type in the order of Table 3.1, formatted for reading. */
function typeRows(m: Machine): DetailRow[] {
  switch (m.name) {
    case 'ConveyorBelt':
      return [
        { label: 'Direction', value: m['forward'] === true ? 'forward' : 'backward' },
        ...flags(m, [['Conveyor running', 'conveyorRunning']]),
      ];
    case 'SortingLine':
      return flags(m, [
        ['Conveyor running', 'conveyorRunning'],
        ['Compressor running', 'compressorRunning'],
        ['Red ejector', 'actRedEjector'],
      ]);
    case 'VacuumGripper':
      return [
        { label: 'Vertical axis', value: axis(m['actVerticalUp'], m['actVerticalDown'], 'up', 'down') },
        { label: 'Rotation axis', value: axis(m['actRotRight'], m['actRotLeft'], 'right', 'left') },
        { label: 'Arm axis', value: axis(m['actArmOut'], m['actArmIn'], 'out', 'in') },
        ...flags(m, [
          ['Compressor on', 'compressorOn'],
          ['Valve', 'valve'],
        ]),
        { label: 'Rotation', value: `${Number(m['rotation']).toFixed(2)}°` },
        { label: 'Height', value: `${m['height']} mm` },
        { label: 'Forward', value: `${m['forward']} mm` },
      ];
    case 'MultiProcessingwithOven':
      return flags(m, [
        ['Conveyor running', 'conveyorRunning'],
        ['Oven inward', 'actOvenInward'],
        ['Oven sensor', 'sensOven'],
        ['Oven light', 'ovenLight'],
        ['Gripper to oven', 'actGripperToOven'],
        ['Turntable at vacuum', 'sensTurntablePosVacuum'],
        ['Rotating clockwise', 'actRotClockwise'],
        ['Turntable at saw', 'sensTurntablePosSaw'],
        ['Saw', 'actSaw'],
        ['Conveyor forward', 'conveyorForward'],
        ['Compressor', 'compressor'],
      ]);
    case 'HighBay':
      return flags(m, [
        ['Down', 'actDown'],
        ['Up', 'actUp'],
        ['Cantilever forward', 'actCantileverForward'],
        ['Cantilever backward', 'actCantileverBackward'],
      ]);
    default:
      return [];
  }
}

/** All rows of the machine details dialog (MON-3). */
export function machineDetailRows(m: Machine): DetailRow[] {
  return [
    { label: 'Display name', value: m.displayName },
    { label: 'State', value: m.state },
    { label: 'Temperature', value: `${m.temperature.toFixed(2)} °C` },
    { label: 'RPM', value: String(m.rpm) },
    { label: 'Last maintenance', value: m.lastMaintenance },
    { label: 'Maintenance due', value: m.maintenanceDue },
    ...typeRows(m),
  ];
}
