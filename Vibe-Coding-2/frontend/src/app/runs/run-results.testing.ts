import { MACHINE_NAMES, MachineName } from '../live/twin.model';
import { RunResults } from './run-history.model';

/** The machines with these energies, overheating events and processed packages. */
function machines(events: Partial<Record<MachineName, number>>): RunResults['machines'] {
  const energies = [20.5, 41, 12.25, 90.1, 80.4, 49.15];
  return MACHINE_NAMES.map((machineName, index) => ({
    machineName,
    energyWh: energies[index],
    energySharePercent: (100 * energies[index]) / 293.4,
    energyPerPackageWh: energies[index] / 36,
    overheatingCounter: events[machineName] ?? 0,
    processedSteps: 36 - index,
  }));
}

/**
 * Results like those of AC-4: a run of 60 minutes in which VacuumGripper01
 * overheats twice, unless the changes say otherwise.
 */
export function runResults(changes: Partial<RunResults> = {}): RunResults {
  return {
    expectedPackages: 40,
    generatedPackages: 36,
    completedPackages: 33,
    packagesPerColour: { RED: 13, BLUE: 11, WHITE: 12 },
    estimatedThroughput: 40,
    realThroughput: 36,
    estimatedTimePerPackage: 1,
    realTimePerPackage: 60 / 36,
    packagesPerHour: [36],
    averageLeadTimeSeconds: 245.4567,
    totalEnergyWh: 293.4,
    energyPerPackageWh: 8.15,
    energyPerHourWh: [293.4],
    energyPerMinuteWh: Array.from({ length: 60 }, (_, minute) => 4 + (minute % 3)),
    machines: machines({ VacuumGripper01: 2 }),
    mostOverheated: ['VacuumGripper01'],
    ...changes,
  };
}

/** Results whose machines overheated like this; those with the most are named. */
export function overheating(events: Partial<Record<MachineName, number>>): RunResults {
  const most = Math.max(0, ...Object.values(events));
  return runResults({
    machines: machines(events),
    mostOverheated: MACHINE_NAMES.filter((name) => most > 0 && events[name] === most),
  });
}
