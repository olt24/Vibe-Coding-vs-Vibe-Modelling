import { SimulationDetails, SimulationResult } from '../core/models';

/** The values of a run that are computed from its machines (SIM-10). */
export interface Aggregates {
  /** Mean over the machines with a result, pkg/h; 0 if none (I-16). */
  averageThroughput: number;
  /** Whole seconds, rounded down. */
  downtimeSec: number;
  processed: number;
  errors: number;
}

export function aggregate(run: SimulationDetails): Aggregates {
  const results = run.simMachines.map((m) => m.result).filter((r): r is SimulationResult => r !== null);
  const sum = (value: (r: SimulationResult) => number) => results.reduce((total, r) => total + value(r), 0);
  return {
    averageThroughput: results.length ? sum((r) => r.throughput) / results.length : 0,
    downtimeSec: Math.floor(sum((r) => r.downtimeMs) / 1000),
    processed: sum((r) => r.processedPackagesCount),
    errors: sum((r) => r.errorCount),
  };
}

/** pkg/h with one decimal. */
export function formatThroughput(value: number): string {
  return value.toFixed(1);
}
