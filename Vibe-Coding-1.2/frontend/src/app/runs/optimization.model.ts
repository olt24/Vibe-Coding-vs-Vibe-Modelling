/** Parameter suggestions as `POST /api/runs/{id}/optimize` takes and gives them (SRS OPT-1 to OPT-3). */

import { MachineName } from '../live/live.model';
import { RunParameters } from '../simulation/run.model';

export type Goal = 'MAX_PACKAGES_PER_HOUR' | 'MIN_ENERGY_PER_HOUR' | 'MIN_ENERGY_PER_PACKAGE';

/** The three goals, with the names a user reads (OPT-1). */
export const GOALS: readonly { goal: Goal; label: string }[] = [
  { goal: 'MAX_PACKAGES_PER_HOUR', label: 'Most packages per hour' },
  { goal: 'MIN_ENERGY_PER_HOUR', label: 'Least energy per hour' },
  { goal: 'MIN_ENERGY_PER_PACKAGE', label: 'Least energy per package' }
];

/** Which values a suggestion keeps at the run's (OPT-2). */
export interface KeptValues {
  fixG: boolean;
  fixedMachines: readonly MachineName[];
}

export interface Suggestion {
  /** All parameters, in the form a run is started with. */
  parameters: RunParameters;
  predictedPackagesPerHour: number;
  /** In Wh, as the energy per package. */
  predictedEnergyPerHour: number;
  predictedEnergyPerPackage: number;
}

export interface Suggestions {
  runId: number;
  suggestions: Readonly<Record<Goal, Suggestion>>;
}
