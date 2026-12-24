/** Stored runs for tests, as the backend sends them. */
import { MACHINES } from '../live/live.model';
import { MachineFigures, RecentRun, RunDetails, RunPage, RunResults, RunSummary } from './runs.model';

export function summary(id: number, values: Partial<RunSummary> = {}): RunSummary {
  return {
    id,
    name: `Run ${id}`,
    status: 'ENDED',
    timeStarted: '2026-05-06T07:08:09.123456Z',
    durationMillis: 4_500_000,
    speedMultiplier: 2,
    packageGenerationInterval: 1,
    changedMachines: 0,
    ...values,
  };
}

/** A page of the runs with the given IDs. */
export function page(ids: number[], values: Partial<RunPage> = {}): RunPage {
  return { total: ids.length, page: 0, size: 50, runs: ids.map((id) => summary(id)), ...values };
}

export function recentRun(id: number, values: Partial<RecentRun> = {}): RecentRun {
  return {
    ...summary(id),
    packagesPerHour: 36,
    totalEnergyWh: 293.4,
    expectedPackages: 40,
    generatedPackages: 36,
    differencePercent: -10,
    ...values,
  };
}

/** An active or interrupted run: it has no end and no results. */
export function unfinishedRun(id: number, status: 'RUNNING' | 'INTERRUPTED'): RecentRun {
  return recentRun(id, {
    status,
    durationMillis: null,
    packagesPerHour: null,
    totalEnergyWh: null,
    expectedPackages: null,
    generatedPackages: null,
    differencePercent: null,
  });
}

/** The figures of the six machines, in process order, with these overheating events. */
export function machineFigures(events: number[] = [0, 0, 0, 2, 0, 0]): MachineFigures[] {
  return MACHINES.map((machineName, i) => ({
    machineName,
    energyWh: 30 + i * 8.456,
    energySharePercent: [10.2, 13.1, 16.0, 18.9, 20.4, 21.4][i],
    energyPerPackageWh: 0.8 + i * 0.2345,
    overheatingEvents: events[i],
    processedPackages: i === 3 ? 69 : 36,
  }));
}

/** The results of an hour like that of AC-4. */
export function results(values: Partial<RunResults> = {}): RunResults {
  return {
    expectedPackages: 40,
    generatedPackages: 36,
    completedPackages: 33,
    estimatedThroughput: 40,
    realThroughput: 36,
    estimatedTimePerPackage: 1,
    realTimePerPackage: 60 / 36,
    packagesPerHour: [36],
    packagesPerColour: { RED: 11, BLUE: 12, WHITE: 13 },
    averageLeadTimeSeconds: 245.6789,
    totalEnergyWh: 293.4041,
    energyPerPackageWh: 293.4041 / 36,
    energyPerHourWh: [293.4041],
    energyPerMinuteWh: Array.from({ length: 60 }, (_, minute) => 4 + minute / 100),
    machines: machineFigures(),
    mostOverheated: ['VacuumGripper01'],
    ...values,
  };
}

export function details(id: number, values: Partial<RunDetails> = {}): RunDetails {
  return {
    id,
    name: `Run ${id}`,
    status: 'ENDED',
    timeStarted: '2026-05-06T07:08:09Z',
    timeEnded: '2026-05-06T08:23:09Z',
    durationMillis: 4_500_000,
    // Only an ended run has results.
    results: (values.status ?? 'ENDED') === 'ENDED' ? results() : null,
    parameters: {
      simulationDays: 1,
      simulationHours: 2,
      simulationMinutes: 30,
      speedMultiplier: 60,
      packageGenerationInterval: 3,
      machinePowerMultipliers: Object.fromEntries(MACHINES.map((name, i) => [name, 0.5 + i * 0.3])),
    },
    ...values,
  };
}
