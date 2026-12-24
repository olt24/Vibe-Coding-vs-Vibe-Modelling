import { Machine } from '../core/models';

/** One value of a machine's details, ready to show. */
export interface Attribute {
  label: string;
  value: string;
}

export function yesNo(value: boolean): string {
  return value ? 'yes' : 'no';
}

/** A gripper axis as one value. If both signals are on, the first direction wins. */
export function axis(first: boolean, firstName: string, second: boolean, secondName: string): string {
  if (first) {
    return firstName;
  }
  return second ? secondName : 'none';
}

/** Everything the details of a machine show below its display name (SRS MON-3). */
export function machineAttributes(machine: Machine): Attribute[] {
  return [
    attribute('State', machine.state),
    attribute('Temperature', `${machine.temperature.toFixed(2)} °C`),
    attribute('RPM', String(machine.rpm)),
    attribute('Last maintenance', machine.lastMaintenance),
    attribute('Maintenance due', machine.maintenanceDue),
    ...typeAttributes(machine)
  ];
}

function typeAttributes(machine: Machine): Attribute[] {
  switch (machine.name) {
    case 'SortingLine':
      return [
        flag('Conveyor running', machine.conveyorRunning),
        flag('Compressor running', machine.compressorRunning),
        flag('Red ejector', machine.actRedEjector)
      ];
    case 'VacuumGripper':
      return [
        attribute('Vertical movement', axis(machine.actVerticalUp, 'up', machine.actVerticalDown, 'down')),
        attribute('Rotation movement', axis(machine.actRotRight, 'right', machine.actRotLeft, 'left')),
        attribute('Arm movement', axis(machine.actArmOut, 'out', machine.actArmIn, 'in')),
        flag('Compressor on', machine.compressorOn),
        flag('Valve', machine.valve),
        attribute('Rotation', `${machine.rotation.toFixed(2)}°`),
        attribute('Height', `${machine.height} mm`),
        attribute('Forward', `${machine.forward} mm`)
      ];
    case 'ConveyorBelt':
      return [
        attribute('Conveyor direction', machine.forward ? 'forward' : 'backward'),
        flag('Conveyor running', machine.conveyorRunning)
      ];
    case 'MultiProcessingwithOven':
      return [
        flag('Conveyor running', machine.conveyorRunning),
        flag('Oven inward', machine.actOvenInward),
        flag('Oven sensor', machine.sensOven),
        flag('Oven light', machine.ovenLight),
        flag('Gripper to oven', machine.actGripperToOven),
        flag('Turntable at vacuum', machine.sensTurntablePosVacuum),
        flag('Rotating clockwise', machine.actRotClockwise),
        flag('Turntable at saw', machine.sensTurntablePosSaw),
        flag('Saw', machine.actSaw),
        flag('Conveyor forward', machine.conveyorForward),
        flag('Compressor', machine.compressor)
      ];
    case 'HighBay':
      return [
        flag('Moving down', machine.actDown),
        flag('Moving up', machine.actUp),
        flag('Cantilever forward', machine.actCantileverForward),
        flag('Cantilever backward', machine.actCantileverBackward)
      ];
  }
}

function attribute(label: string, value: string): Attribute {
  return { label, value };
}

function flag(label: string, value: boolean): Attribute {
  return attribute(label, yesNo(value));
}
