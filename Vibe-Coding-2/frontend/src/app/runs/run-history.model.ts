import { PackageColour, RunParameters } from '../live/run.model';
import { MachineName } from '../live/twin.model';

/** `INTERRUPTED` is a run whose end was never stored, as after a crash. */
export type RunState = 'ACTIVE' | 'INTERRUPTED' | 'ENDED';

/** A run as the list shows it. */
export interface RunSummary {
  readonly id: number;
  readonly name: string;
  readonly state: RunState;
  readonly timeStarted: string;
  /** The real duration; null while the end is not stored. */
  readonly durationMillis: number | null;
  readonly speedMultiplier: number;
  readonly packageGenerationInterval: number;
  /** The machines with a power multiplier other than 1.0. */
  readonly changedMultipliers: number;
}

export interface RunPage {
  readonly total: number;
  /** From 0. */
  readonly page: number;
  readonly size: number;
  readonly runs: readonly RunSummary[];
}

/** A run as the comparison shows it; without a stored end, the results are null. */
export interface RecentRun {
  readonly id: number;
  readonly name: string;
  readonly state: RunState;
  readonly timeStarted: string;
  readonly durationMillis: number | null;
  readonly packagesPerHour: number | null;
  readonly totalEnergyWh: number | null;
  readonly expectedPackages: number | null;
  readonly generatedPackages: number | null;
  readonly differencePercent: number | null;
}

/** One machine of an ended run. */
export interface MachineReport {
  readonly machineName: MachineName;
  readonly energyWh: number;
  /** Of the total energy. */
  readonly energySharePercent: number;
  /** Per generated package. */
  readonly energyPerPackageWh: number;
  readonly overheatingCounter: number;
  readonly processedSteps: number;
}

/** The results of an ended run (SRS Table 4.3). */
export interface RunResults {
  readonly expectedPackages: number;
  readonly generatedPackages: number;
  readonly completedPackages: number;
  readonly packagesPerColour: Readonly<Record<PackageColour, number>>;
  /** Packages per hour, as are the real ones. */
  readonly estimatedThroughput: number;
  readonly realThroughput: number;
  /** In minutes, as is the real one. */
  readonly estimatedTimePerPackage: number;
  readonly realTimePerPackage: number;
  readonly packagesPerHour: readonly number[];
  /** In simulated seconds; null without a completed package. */
  readonly averageLeadTimeSeconds: number | null;
  readonly totalEnergyWh: number;
  readonly energyPerPackageWh: number;
  /** The energy used within each simulated hour. */
  readonly energyPerHourWh: readonly number[];
  /** The energy used within each of the latest 300 simulated minutes. */
  readonly energyPerMinuteWh: readonly number[];
  /** In process order. */
  readonly machines: readonly MachineReport[];
  /** Every machine with the most overheating events; none if no machine overheated. */
  readonly mostOverheated: readonly MachineName[];
}

/** What parameters can be suggested for (SRS OPT-1). */
export type OptimizationGoal = 'MAX_PACKAGES_PER_HOUR' | 'MIN_ENERGY_PER_HOUR' | 'MIN_ENERGY_PER_PACKAGE';

/** The values a request keeps at the run's (SRS OPT-2). */
export interface FixedValues {
  readonly fixG: boolean;
  readonly fixedMachines: readonly MachineName[];
}

export interface Suggestion {
  readonly goal: OptimizationGoal;
  /** A whole parameter set, with which a run can be started. */
  readonly parameters: RunParameters;
  readonly predictions: {
    readonly packagesPerHour: number;
    readonly energyPerHourWh: number;
    readonly energyPerPackageWh: number;
  };
}

/** The answer to a request: one suggestion for each goal. */
export interface Suggestions {
  readonly suggestions: readonly Suggestion[];
}

export interface StoredRun {
  readonly id: number;
  readonly name: string;
  readonly state: RunState;
  readonly timeStarted: string;
  readonly timeEnded: string | null;
  readonly durationMillis: number | null;
  readonly parameters: RunParameters;
  /** Null unless the run has ended. */
  readonly results: RunResults | null;
}
