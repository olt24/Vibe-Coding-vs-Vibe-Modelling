import { MachineName, TwinState } from './twin.model';

export type PackageColour = 'RED' | 'BLUE' | 'WHITE';

/** A simulated package that a machine holds. */
export interface HeldPackage {
  readonly id: number;
  readonly colour: PackageColour;
}

/** A simulated twin. */
export interface SimulatedMachine {
  readonly machineName: MachineName;
  readonly state: TwinState;
  /** The name of its state in SRS Table 4.2. */
  readonly stateName: string;
  readonly heldPackage: HeldPackage | null;
  readonly heatLevel: number;
  /** The heat level as a percentage of the level above which a machine overheats. */
  readonly overloadPercent: number;
  readonly overheatingCounter: number;
}

/** A package as the tracking of a run lists it. */
export interface TrackedPackage {
  readonly id: number;
  readonly colour: PackageColour;
  /** The machine that holds it, or "completed". */
  readonly machine: string;
  /** How far along the package path it is (PLAN.md I-19). */
  readonly progressPercent: number;
}

/**
 * The packages of the active run, as the `tracking` message gives them. Without an
 * active run, `runId` is null and there are none.
 */
export interface Tracking {
  readonly runId: number | null;
  readonly generatedPackages: number;
  readonly packagesPerColour: Readonly<Record<PackageColour, number>>;
  /** Over all completed packages, in simulated seconds; null while there are none. */
  readonly averageLeadTimeSeconds: number | null;
  readonly realThroughputPerHour: number | null;
  /** The latest, at most 100, newest first. */
  readonly packages: readonly TrackedPackage[];
}

/** The parameters of a run, in the form the API takes and gives them. */
export interface RunParameters {
  readonly simulationDays: number;
  readonly simulationHours: number;
  readonly simulationMinutes: number;
  readonly speedMultiplier: number;
  readonly packageGenerationInterval: number;
  readonly machinePowerMultipliers: Readonly<Record<MachineName, number>>;
}

/** The progress of a run that is active. */
export interface ActiveRun {
  readonly running: true;
  readonly runId: number;
  readonly parameters: RunParameters;
  readonly elapsedSimulatedSeconds: number;
  readonly totalSimulatedSeconds: number;
  readonly percentDone: number;
  readonly expectedPackages: number;
  readonly generatedPackages: number;
  readonly completedPackages: number;
  readonly overheatingEvents: number;
  /** The six simulated twins in process order. */
  readonly machines: readonly SimulatedMachine[];
}

/**
 * The active run, or else the last one that has ended, as `GET /api/simulation`
 * and the `run` message give it. Without any run, all but `running` is null.
 */
export type RunStatus =
  | ActiveRun
  | ({ readonly running: false } & { readonly [Key in Exclude<keyof ActiveRun, 'running'>]: ActiveRun[Key] | null });

/** @return the run that is active, if there is one */
export function activeRun(status: RunStatus | null): ActiveRun | null {
  return status?.running ? status : null;
}
