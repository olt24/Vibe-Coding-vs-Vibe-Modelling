import { SimulationDetails } from '../core/simulation.models';
import { statusOf } from './run-list';

/** The values compared per run (SIM-10, I-16). */
export interface RunMetrics {
  status: string;
  mode: string;
  duration: number;
  totalConsumption: number;
  avgConsumption: number;
  /** Mean over the slots that have a result; 0 if none. */
  avgThroughput: number;
  totalDowntimeSec: number;
  processed: number;
  errors: number;
  countMachines: number;
  /** Slots with a result. */
  withResults: number;
}

export function runMetrics(run: SimulationDetails): RunMetrics {
  const results = run.machines.map((m) => m.result).filter((r) => r !== null);
  const sum = (pick: (r: NonNullable<(typeof results)[number]>) => number) => results.reduce((acc, r) => acc + pick(r!), 0);
  return {
    status: statusOf(run),
    mode: run.fullSimulation ? 'full' : 'partial',
    duration: run.duration,
    totalConsumption: run.totalConsumption,
    avgConsumption: run.avgConsumption,
    avgThroughput: results.length === 0 ? 0 : sum((r) => r.throughput) / results.length,
    totalDowntimeSec: sum((r) => r.downtimeMs) / 1000,
    processed: sum((r) => r.processedPackagesCount),
    errors: sum((r) => r.errorCount),
    countMachines: run.countMachines,
    withResults: results.length,
  };
}

export interface MachineRow {
  slotKey: string;
  title: string;
  processed: number;
  errors: number;
  downtimeMs: number;
  plantDurationMs: number;
  realDurationMs: number;
  durationSec: number;
  consumption: number;
  throughput: number;
}

/** The results of every started slot in line order (Table 4.3). */
export function machineRows(run: SimulationDetails): MachineRow[] {
  return [...run.machines]
    .sort((a, b) => a.slotIndex - b.slotIndex)
    .filter((m) => m.result !== null)
    .map((m) => ({
      slotKey: m.slotKey,
      title: `${m.name} (${m.slotKey})`,
      processed: m.result!.processedPackagesCount,
      errors: m.result!.errorCount,
      downtimeMs: m.result!.downtimeMs,
      plantDurationMs: m.result!.simulatedDurationMs,
      realDurationMs: m.result!.realDurationMs,
      durationSec: m.result!.duration,
      consumption: m.result!.consumption,
      throughput: m.result!.throughput,
    }));
}

/** One decimal, e.g. 548.6 or 0.0. */
export function formatThroughput(value: number): string {
  return value.toFixed(1);
}

/** Seconds: whole when whole, otherwise one decimal (0, 30, 1.5). */
export function formatSeconds(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}
