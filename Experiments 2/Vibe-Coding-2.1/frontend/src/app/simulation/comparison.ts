import { SimMachine, Simulation } from '../core/models';
import { STATUS_LABELS } from './run-list';

/** One compared value with what it is. */
export interface Value {
  key: string;
  label: string;
  value: string;
}

/** One machine of a run; `results` is null while it has not started. */
export interface MachineResults {
  name: string;
  slotKey: string;
  results: Value[] | null;
}

/** The totals that are not stored on a run but follow from its slots. */
export interface Aggregates {
  /** Mean over the slots that have a result, in pkg/h; 0 if none has one (I-16). */
  throughput: number;
  downtimeMs: number;
  processed: number;
  errors: number;
}

export function aggregatesOf(run: Simulation): Aggregates {
  const results = run.machines.flatMap(machine => (machine.result ? [machine.result] : []));
  const sum = (value: (result: (typeof results)[number]) => number) =>
    results.reduce((total, result) => total + value(result), 0);
  return {
    throughput: results.length === 0 ? 0 : sum(result => result.throughput) / results.length,
    downtimeMs: sum(result => result.downtimeMs),
    processed: sum(result => result.processedPackagesCount),
    errors: sum(result => result.errorCount)
  };
}

const perHour = (throughput: number) => `${throughput.toFixed(1)} pkg/h`;

/** The values of one side of the comparison, in the order both sides show them (SRS SIM-10). */
export function comparedValues(run: Simulation): Value[] {
  const totals = aggregatesOf(run);
  return [
    { key: 'status', label: 'Status', value: STATUS_LABELS[run.state] },
    { key: 'mode', label: 'Mode', value: run.fullSimulation ? 'full' : 'partial' },
    { key: 'duration', label: 'Duration', value: `${run.duration} s` },
    { key: 'consumption', label: 'Total consumption', value: `${run.totalConsumption} Wh` },
    { key: 'average-consumption', label: 'Average consumption per machine', value: `${run.avgConsumption} Wh` },
    { key: 'throughput', label: 'Average throughput', value: perHour(totals.throughput) },
    { key: 'downtime', label: 'Total downtime', value: `${totals.downtimeMs / 1000} s` },
    { key: 'processed', label: 'Processed workpieces', value: `${totals.processed}` },
    { key: 'errors', label: 'Errors', value: `${totals.errors}` },
    { key: 'machines', label: 'Simulated machines', value: `${run.countMachines}` }
  ];
}

/** The results of Table 4.3 of one slot. */
function resultsOf(machine: SimMachine): Value[] | null {
  const result = machine.result;
  return (
    result && [
      { key: 'processed', label: 'Processed workpieces', value: `${result.processedPackagesCount}` },
      { key: 'errors', label: 'Errors', value: `${result.errorCount}` },
      { key: 'downtime', label: 'Downtime', value: `${result.downtimeMs} ms` },
      { key: 'plant', label: 'Plant duration', value: `${result.simulatedDurationMs} ms` },
      { key: 'real', label: 'Real duration', value: `${result.realDurationMs} ms` },
      { key: 'duration', label: 'Duration', value: `${result.duration} s` },
      { key: 'consumption', label: 'Consumption', value: `${result.consumption} Wh` },
      { key: 'throughput', label: 'Throughput', value: perHour(result.throughput) }
    ]
  );
}

export function machineResults(run: Simulation): MachineResults[] {
  return run.machines.map(machine => ({ name: machine.name, slotKey: machine.slotKey, results: resultsOf(machine) }));
}
