import { Machine, MachineState } from './models';
import { base, gripper } from './testing';

/** The six machines of the line as the delivered configuration registers them. */
export function line(states: Partial<Record<string, MachineState>> = {}): Machine[] {
  const at = (machineId: string, lineIndex: number, registrationIndex: number, displayName: string) =>
    ({ ...base(machineId, lineIndex, displayName, states[machineId]), registrationIndex });
  return [
    { ...at('SortingLine01', 0, 3, 'SortingLine #1'), name: 'SortingLine', conveyorRunning: false,
      compressorRunning: false, actRedEjector: false },
    gripper({ ...at('VacuumGripper01', 1, 4, 'VacuumGripper #1') }),
    { ...at('ConveyorBelt01', 2, 0, 'ConveyorBelt #1'), name: 'ConveyorBelt', forward: false, conveyorRunning: false },
    gripper({ ...at('VacuumGripper02', 3, 5, 'VacuumGripper #2') }),
    { ...at('MultiProcessing01', 4, 2, 'MultiProcessingwithOven #1'), name: 'MultiProcessingwithOven',
      conveyorRunning: false, actOvenInward: false, sensOven: false, ovenLight: false, actGripperToOven: false,
      sensTurntablePosVacuum: false, actRotClockwise: false, sensTurntablePosSaw: false, actSaw: false,
      conveyorForward: false, compressor: false },
    { ...at('HighBay01', 5, 1, 'HighBay #1'), name: 'HighBay', actDown: false, actUp: false,
      actCantileverForward: false, actCantileverBackward: false }
  ];
}
