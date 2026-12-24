import { createRunForm, runParameters } from '../simulation/run-form';
import { MACHINES } from '../live/live.model';
import { Suggestion, Suggestions } from './optimization.model';
import { MachineAnalysis, RecentRun, RunDetails, RunPage, RunResults, RunSummary } from './runs.model';

export function runSummary(id: number, changes: Partial<RunSummary> = {}): RunSummary {
  return {
    id, name: `Run ${id}`, state: 'ENDED', timeCreated: '2026-11-27T10:00:00Z', durationMillis: 4_500_000,
    speedMultiplier: 2, packageGenerationInterval: 1, adjustedMachines: 0, ...changes
  };
}

/** A page holding these runs, of `total` stored ones. */
export function runPage(runs: readonly RunSummary[], total = runs.length, page = 0): RunPage {
  return { total, page, size: 50, runs };
}

export function recentRun(id: number, changes: Partial<RecentRun> = {}): RecentRun {
  return {
    id, name: `Run ${id}`, state: 'ENDED', timeCreated: '2026-11-27T10:00:00Z', durationMillis: 4_500_000,
    packagesPerHour: 58.8, totalEnergy: 812.456, expectedPackages: 150, generatedPackages: 147,
    differencePercent: -2, ...changes
  };
}

/** A recent run without results. */
export function recentWithoutResults(id: number, state: 'ACTIVE' | 'INTERRUPTED'): RecentRun {
  return recentRun(id, {
    state, durationMillis: null, packagesPerHour: null, totalEnergy: null, expectedPackages: null,
    generatedPackages: null, differencePercent: null
  });
}

/** The six machines, none overheated, with the given overheating events in process order. */
export function machineAnalyses(overheatings: readonly number[] = [0, 0, 0, 0, 0, 0]): MachineAnalysis[] {
  return MACHINES.map((machineName, index) => ({
    machineName, energy: 10 * (index + 1), energyShare: 100 * (index + 1) / 21, energyPerPackage: (index + 1) / 3,
    overheatingEvents: overheatings[index], processedPackages: 30 + index
  }));
}

/** Results with a different value for every figure. */
export function runResults(changes: Partial<RunResults> = {}): RunResults {
  return {
    expectedPackages: 40, generatedPackages: 36, completedPackages: 33, estimatedThroughput: 40,
    realThroughput: 36, estimatedTimePerPackage: 1, realTimePerPackage: 1.6666666666666667,
    packagesPerHour: [36], packagesPerColour: { RED: 11, BLUE: 12, WHITE: 13 }, averageLeadTimeSeconds: 205.256,
    totalEnergy: 293.4012, energyPerPackage: 8.150033, hourlyEnergy: [293.4012], minuteEnergy: [2.4, 3.6, 4.8],
    machines: machineAnalyses([0, 0, 0, 2, 0, 0]), mostOverheated: ['VacuumGripper01'], ...changes
  };
}

/** A run, with results if it has ended. */
export function runDetails(id: number, changes: Partial<RunDetails> = {}): RunDetails {
  const ended = (changes.state ?? 'ENDED') === 'ENDED';
  return {
    id, name: `Run ${id}`, state: 'ENDED', timeCreated: '2026-11-27T10:00:00Z', timeEnded: '2026-11-27T11:15:00Z',
    durationMillis: 4_500_000, parameters: runParameters(createRunForm()),
    results: ended ? runResults() : null, ...changes
  };
}

/**
 * Suggestions in which every value of every goal differs from the others and from the defaults, which a
 * run of {@link runDetails} has. Each goal keeps T and s of such a run.
 */
export function suggestions(runId: number): Suggestions {
  const goal = (g: number, m: readonly number[], packages: number, energy: number): Suggestion => ({
    parameters: {
      ...runParameters(createRunForm()),
      packageGenerationInterval: g,
      machinePowerMultipliers: Object.fromEntries(MACHINES.map((machine, i) => [machine, m[i]])) as
        Suggestion['parameters']['machinePowerMultipliers']
    },
    predictedPackagesPerHour: packages,
    predictedEnergyPerHour: energy,
    predictedEnergyPerPackage: energy / packages
  });
  return {
    runId,
    suggestions: {
      MAX_PACKAGES_PER_HOUR: goal(1.1, [1.2, 1.3, 1.4, 1.5, 1.6, 1.7], 41.256, 300.5),
      MIN_ENERGY_PER_HOUR: goal(4.2, [0.5, 0.6, 0.7, 0.8, 0.9, 2], 12.4, 150.254),
      MIN_ENERGY_PER_PACKAGE: goal(2.3, [1.8, 1.9, 2, 0.5, 0.6, 0.7], 30, 190)
    }
  };
}
