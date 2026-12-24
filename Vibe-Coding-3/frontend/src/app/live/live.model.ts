/** The messages of the backend's WebSocket. A twin has the shape of `GET /api/twins`. */

/** The six machines in process order; lists in the UI use this order. */
export const MACHINES: readonly string[] = [
  'SortingLine01',
  'VacuumGripper02',
  'ConveyorBelt01',
  'VacuumGripper01',
  'MultiProcessing01',
  'HighBay01',
];

export type MachineState = 'IDLE' | 'RUNNING' | 'OVERHEATED';

export interface LiveTwin {
  machineName: string;
  state: MachineState;
  timestamp: string | null;
  attributes: Record<string, unknown>;
}

/**
 * Whether the machine was RUNNING at each of the last one-second samples, oldest first. With a `runId`
 * they are of that run's simulated twin, without one of the live twin.
 */
export interface MachineActivity {
  machineName: string;
  samples: boolean[];
  runId?: number;
}

export type PackageColour = 'RED' | 'BLUE' | 'WHITE';

/** A simulated twin in the status of a run. */
export interface SimulatedMachine {
  machineName: string;
  state: MachineState;
  /** Its state in SRS Table 4.2. */
  stateName: string;
  heldPackage: { id: number; colour: PackageColour } | null;
  heatLevel: number;
  /** The heat level in percent of the threshold, 20. */
  overloadPercentage: number;
  overheatingCounter: number;
}

/** The parameters of a run, in the format of `POST /api/simulation/start`. */
export interface RunParameters {
  simulationDays: number;
  simulationHours: number;
  simulationMinutes: number;
  speedMultiplier: number;
  packageGenerationInterval: number;
  machinePowerMultipliers: Record<string, number>;
}

/**
 * The shape of `GET /api/simulation`: the active run, or else the one that ended last. Times are
 * simulated, in seconds. Before the first run of a backend everything but `running` is null.
 */
export interface RunStatus {
  running: boolean;
  runId: number | null;
  parameters: RunParameters | null;
  elapsedSimulatedSeconds: number | null;
  totalSimulatedSeconds: number | null;
  percentageDone: number | null;
  expectedPackages: number | null;
  generatedPackages: number | null;
  completedPackages: number | null;
  overheatingEvents: number | null;
  /** The six simulated twins in process order. */
  machines: SimulatedMachine[] | null;
}

export type LiveMessage =
  | { type: 'liveTwins'; data: LiveTwin[] }
  | { type: 'activity'; data: MachineActivity[] }
  | { type: 'run'; data: RunStatus }
  | { type: 'runEnded'; data: { runId: number } }
  | { type: 'tracking'; data: Tracking };

/** The samples by machine name; a machine is missing until its samples have arrived. */
export type ActivityByMachine = Partial<Record<string, boolean[]>>;

export interface TrackedPackage {
  id: number;
  colour: PackageColour;
  /** The machine holding it, or `completed`. */
  machine: string;
  progressPercent: number;
}

/**
 * The packages of the active run: the latest ones in order of creation, at most 100, and statistics
 * over all of them.
 */
export interface Tracking {
  runId: number;
  packages: TrackedPackage[];
  packagesPerColour: Record<PackageColour, number>;
  /** Simulated; null before the first completion. */
  averageLeadTimeSeconds: number | null;
  /** In packages per hour. */
  realThroughput: number;
}

/** The samples of the simulated twins of one run. */
export interface SimulatedActivity {
  runId: number;
  byMachine: ActivityByMachine;
}

/** `open` means that data is arriving; `lost` that the shown values may be out of date. */
export type ConnectionStatus = 'connecting' | 'open' | 'lost';
