/** The stored runs, as `/api/runs` answers. Times are ISO-8601 strings in UTC. */
import { PackageColour, RunParameters } from '../live/live.model';

/** `RUNNING` is the active run; `INTERRUPTED` one that the backend never ended. */
export type RunState = 'ENDED' | 'RUNNING' | 'INTERRUPTED';

export interface RunSummary {
  id: number;
  name: string;
  status: RunState;
  timeStarted: string;
  /** Real time; null unless the run has ended. */
  durationMillis: number | null;
  speedMultiplier: number;
  packageGenerationInterval: number;
  /** How many machine multipliers are not 1.0. */
  changedMachines: number;
}

/** One page of the runs, newest first; `page` counts from 0. */
export interface RunPage {
  total: number;
  page: number;
  size: number;
  runs: RunSummary[];
}

/** A run with the results that are compared; each of them is null while the run has none. */
export interface RecentRun extends RunSummary {
  packagesPerHour: number | null;
  totalEnergyWh: number | null;
  expectedPackages: number | null;
  generatedPackages: number | null;
  differencePercent: number | null;
}

export interface RunDetails {
  id: number;
  name: string;
  status: RunState;
  timeStarted: string;
  timeEnded: string | null;
  durationMillis: number | null;
  parameters: RunParameters;
  /** Null unless the run has ended. */
  results: RunResults | null;
}

/** The goals of suggestions (SRS OPT-1). */
export type Goal = 'MAX_PACKAGES_PER_HOUR' | 'MIN_ENERGY_PER_HOUR' | 'MIN_ENERGY_PER_PACKAGE';

/** What the suggestions must keep at the run's values (SRS OPT-2). */
export interface OptimizationRequest {
  fixG: boolean;
  /** Machine names. */
  fixedMachines: string[];
}

/** The best parameter set found for a goal, and what is predicted for it. */
export interface Suggestion {
  goal: Goal;
  parameters: RunParameters;
  predictions: {
    packagesPerHour: number;
    energyPerHourWh: number;
    /** 0 when no packages are predicted. */
    energyPerPackageWh: number;
  };
}

/** One suggestion for each goal. */
export interface Optimization {
  suggestions: Suggestion[];
}

/** What one machine did in an ended run. */
export interface MachineFigures {
  machineName: string;
  energyWh: number;
  energySharePercent: number;
  /** Per generated package. */
  energyPerPackageWh: number;
  overheatingEvents: number;
  processedPackages: number;
}

/**
 * Every result of SRS Table 4.3 of an ended run. Energies are in Wh, throughputs in packages per hour,
 * times per package in minutes.
 */
export interface RunResults {
  expectedPackages: number;
  generatedPackages: number;
  completedPackages: number;
  estimatedThroughput: number;
  realThroughput: number;
  estimatedTimePerPackage: number;
  realTimePerPackage: number;
  /** The packages created in each simulated hour, from hour 0. */
  packagesPerHour: number[];
  packagesPerColour: Record<PackageColour, number>;
  /** Simulated; null if no package was completed. */
  averageLeadTimeSeconds: number | null;
  totalEnergyWh: number;
  energyPerPackageWh: number;
  energyPerHourWh: number[];
  /** Of the latest 300 minutes of the run at most. */
  energyPerMinuteWh: number[];
  /** In process order. */
  machines: MachineFigures[];
  /** Every machine with the most overheating events; empty if none overheated. */
  mostOverheated: string[];
}
