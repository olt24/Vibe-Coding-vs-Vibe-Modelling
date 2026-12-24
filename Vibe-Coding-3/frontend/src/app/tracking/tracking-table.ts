/** What the tracking view writes, made from a `tracking` message. */
import { PackageColour, Tracking } from '../live/live.model';

export interface TrackingRow {
  id: number;
  colour: PackageColour;
  /** The machine holding the package, or `completed`. */
  machine: string;
  /** Along the path, rounded to a whole percentage. */
  percent: number;
}

export interface TrackingTable {
  /** Newest first. */
  rows: TrackingRow[];
  /** All packages of the run, listed or not. */
  created: number;
  colours: { name: PackageColour; count: number }[];
  /** In simulated seconds with two decimals, or a dash before the first completion. */
  leadTime: string;
  /** In packages per hour with two decimals. */
  throughput: string;
}

const COLOURS: readonly PackageColour[] = ['RED', 'BLUE', 'WHITE'];

export function trackingTable(tracking: Tracking): TrackingTable {
  const colours = COLOURS.map((name) => ({ name, count: tracking.packagesPerColour[name] ?? 0 }));
  return {
    rows: tracking.packages
      .map(({ id, colour, machine, progressPercent }) => ({
        id,
        colour,
        machine,
        percent: Math.round(progressPercent),
      }))
      .sort((one, other) => other.id - one.id),
    created: colours.reduce((sum, colour) => sum + colour.count, 0),
    colours,
    leadTime: tracking.averageLeadTimeSeconds === null ? '—' : `${tracking.averageLeadTimeSeconds.toFixed(2)} s`,
    throughput: `${tracking.realThroughput.toFixed(2)} packages/h`,
  };
}
