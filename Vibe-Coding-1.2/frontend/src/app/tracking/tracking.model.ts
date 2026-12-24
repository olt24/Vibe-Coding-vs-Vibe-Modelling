/** The package tracking of the active run, the data of a `tracking` message. */

import { PackageColour } from '../simulation/run.model';

export const PACKAGE_COLOURS: readonly PackageColour[] = ['RED', 'BLUE', 'WHITE'];

export interface TrackedPackage {
  id: number;
  colour: PackageColour;
  /** The name of the machine holding it, or "completed". */
  machine: string;
  /** How far along the package path it is, from 0 to 100. */
  progressPercent: number;
}

export interface Tracking {
  runId: number;
  /** The latest packages created, newest first; the backend limits how many. */
  packages: readonly TrackedPackage[];
  /** Of all packages of the run. */
  packagesPerColour: Readonly<Record<PackageColour, number>>;
  /** In simulated seconds, over all completed packages; null before the first completion. */
  averageLeadTimeSeconds: number | null;
  /** Packages per hour over the whole configured duration. */
  realThroughput: number;
}

/** Whether the data of a `tracking` message that is not null can be shown. */
export function isTracking(data: unknown): data is Tracking {
  const tracking = data as Partial<Tracking> | null;
  return typeof tracking === 'object' && tracking !== null
    && typeof tracking.runId === 'number'
    && typeof tracking.realThroughput === 'number'
    && (tracking.averageLeadTimeSeconds === null || typeof tracking.averageLeadTimeSeconds === 'number')
    && PACKAGE_COLOURS.every((colour) => typeof tracking.packagesPerColour?.[colour] === 'number')
    && Array.isArray(tracking.packages) && tracking.packages.every((each) =>
      typeof each?.id === 'number' && typeof each.colour === 'string' && typeof each.machine === 'string'
      && typeof each.progressPercent === 'number');
}
