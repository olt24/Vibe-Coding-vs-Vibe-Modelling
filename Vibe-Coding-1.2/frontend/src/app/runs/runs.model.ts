/** Stored runs as the backend's `/api/runs` requests give them. */

import { MachineName } from '../live/live.model';
import { PackageColour, RunParameters } from '../simulation/run.model';

export type RunState = 'ENDED' | 'ACTIVE' | 'INTERRUPTED';

/** What every request says about a run. */
export interface StoredRun {
  id: number;
  name: string;
  state: RunState;
  /** When it was started, ISO-8601 UTC. */
  timeCreated: string;
  /** How long it really took, or null while it has no results. */
  durationMillis: number | null;
}

export interface RunSummary extends StoredRun {
  speedMultiplier: number;
  packageGenerationInterval: number;
  /** How many machines have a speed multiplier m other than 1.0. */
  adjustedMachines: number;
}

export interface RunPage {
  /** How many runs are stored. */
  total: number;
  /** Counted from 0. */
  page: number;
  size: number;
  runs: readonly RunSummary[];
}

/** One of the most recent runs, with the figures they are compared by; null where it has no results. */
export interface RecentRun extends StoredRun {
  packagesPerHour: number | null;
  /** In Wh. */
  totalEnergy: number | null;
  expectedPackages: number | null;
  generatedPackages: number | null;
  /** (generated − expected) ÷ expected × 100. */
  differencePercent: number | null;
}

/** What one machine did in a run. Energies are in Wh. */
export interface MachineAnalysis {
  machineName: MachineName;
  energy: number;
  /** Its share of the total energy in %. */
  energyShare: number;
  energyPerPackage: number;
  overheatingEvents: number;
  processedPackages: number;
}

/** The results of an ended run, every one of SRS Table 4.3. Energies are in Wh. */
export interface RunResults {
  expectedPackages: number;
  generatedPackages: number;
  completedPackages: number;
  /** In packages per hour, like the real throughput. */
  estimatedThroughput: number;
  realThroughput: number;
  /** In minutes, like the real time per package. */
  estimatedTimePerPackage: number;
  realTimePerPackage: number;
  /** From simulated hour 0 to the hour of the latest package. */
  packagesPerHour: readonly number[];
  packagesPerColour: Readonly<Record<PackageColour, number>>;
  /** Null without a completed package. */
  averageLeadTimeSeconds: number | null;
  totalEnergy: number;
  energyPerPackage: number;
  hourlyEnergy: readonly number[];
  /** Of the latest 300 minutes. */
  minuteEnergy: readonly number[];
  /** The six machines in process order. */
  machines: readonly MachineAnalysis[];
  /** The machine or tied machines with the most overheating events; empty if none overheated. */
  mostOverheated: readonly MachineName[];
}

export interface RunDetails extends StoredRun {
  timeEnded: string | null;
  parameters: RunParameters;
  /** Null while the run has no results. */
  results: RunResults | null;
}
