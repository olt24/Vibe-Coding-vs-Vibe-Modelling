/** The data the backend sends, as in `GET /api/twins` and the messages of `/ws`. */

export type MachineName =
  | 'SortingLine01'
  | 'VacuumGripper02'
  | 'ConveyorBelt01'
  | 'VacuumGripper01'
  | 'MultiProcessing01'
  | 'HighBay01';

/** The six machines in process order, the order of every list. */
export const MACHINES: readonly MachineName[] = [
  'SortingLine01',
  'VacuumGripper02',
  'ConveyorBelt01',
  'VacuumGripper01',
  'MultiProcessing01',
  'HighBay01'
];

export type TwinState = 'IDLE' | 'RUNNING' | 'OVERHEATED';

/** An attribute value of SRS Table 3.1; null is an unset enumeration. */
export type AttributeValue = boolean | number | string | null;

export interface Twin {
  machineName: MachineName;
  state: TwinState;
  /** ISO-8601 UTC, or null before the first message. */
  timestamp: string | null;
  attributes: Readonly<Record<string, AttributeValue>>;
}

export interface MachineActivity {
  machineName: MachineName;
  /** One sample per second of whether the live twin was RUNNING, oldest first, at most 60. */
  running: readonly boolean[];
  /** The same of the simulated twin in the active run; null if there are no samples of one. */
  simulated?: { runId: number; running: readonly boolean[] } | null;
}

/** The most activity samples the backend keeps. */
export const MAX_ACTIVITY_SAMPLES = 60;
