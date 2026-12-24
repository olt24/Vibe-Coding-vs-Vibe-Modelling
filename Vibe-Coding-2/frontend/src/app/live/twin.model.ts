/** The six machines in process order, which is the order of every list of machines. */
export const MACHINE_NAMES = [
  'SortingLine01',
  'VacuumGripper02',
  'ConveyorBelt01',
  'VacuumGripper01',
  'MultiProcessing01',
  'HighBay01',
] as const;

export type MachineName = (typeof MACHINE_NAMES)[number];

export type TwinState = 'IDLE' | 'RUNNING' | 'OVERHEATED';

/** An attribute of SRS Table 3.1; null is an enumeration without a value. */
export type AttributeValue = boolean | number | string | null;

/** A live twin, as `GET /api/twins` and the `liveTwins` message give it. */
export interface Twin {
  readonly machineName: MachineName;
  readonly state: TwinState;
  readonly timestamp: string | null;
  readonly attributes: Readonly<Record<string, AttributeValue>>;
}

/** Whether a machine was RUNNING, one sample per second, oldest first. */
export interface MachineActivity {
  readonly machineName: MachineName;
  /** The run whose simulated twin was sampled, or null for the live twin. */
  readonly runId: number | null;
  readonly samples: readonly boolean[];
}

/** The samples of all machines, which are all of the live or all of the same simulated twins. */
export interface Activity {
  readonly runId: number | null;
  readonly samples: ReadonlyMap<MachineName, readonly boolean[]>;
}

/** The number of activity samples the backend keeps. */
export const ACTIVITY_LENGTH = 60;
