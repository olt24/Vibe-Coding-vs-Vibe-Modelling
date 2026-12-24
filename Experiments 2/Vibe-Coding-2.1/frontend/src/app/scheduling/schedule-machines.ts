import { ScheduleMachine } from '../core/models';

export interface ScheduleMachineInfo {
  key: ScheduleMachine;
  label: string;
  /** Colour of the machine in the calendar, dark enough for white text. */
  colour: string;
}

/** The six machines a schedule can name, in line order (SRS Table 1.2, SCH-2). */
export const SCHEDULE_MACHINES: readonly ScheduleMachineInfo[] = [
  { key: 'sortingLine', label: 'SortingLine #1', colour: '#1565c0' },
  { key: 'vacuumGripper1', label: 'VacuumGripper #1', colour: '#6a1b9a' },
  { key: 'conveyorBelt', label: 'ConveyorBelt #1', colour: '#2e7d32' },
  { key: 'vacuumGripper2', label: 'VacuumGripper #2', colour: '#ad1457' },
  { key: 'multiProcessing', label: 'MultiProcessingwithOven #1', colour: '#bf360c' },
  { key: 'highBay', label: 'HighBay #1', colour: '#4e342e' }
];

export function machineInfo(key: ScheduleMachine): ScheduleMachineInfo {
  return SCHEDULE_MACHINES.find(machine => machine.key === key)!;
}
