import { TrackedPackage, Tracking } from './tracking.model';

export function trackedPackage(id: number, changes: Partial<TrackedPackage> = {}): TrackedPackage {
  return { id, colour: 'RED', machine: 'SortingLine01', progressPercent: 0, ...changes };
}

/** The tracking of run 3 with two packages, none completed, with the given values changed. */
export function tracking(changes: Partial<Tracking> = {}): Tracking {
  return {
    runId: 3,
    packages: [trackedPackage(1, { colour: 'BLUE' }),
      trackedPackage(0, { machine: 'VacuumGripper02', progressPercent: 100 / 7 })],
    packagesPerColour: { RED: 1, BLUE: 1, WHITE: 0 },
    averageLeadTimeSeconds: null,
    realThroughput: 0.8,
    ...changes
  };
}
