import { SimulationDetails, SimulationSlot } from '../core/models';
import { aggregate, formatThroughput } from './comparison';

/** Processed workpieces, errors, downtime in ms and throughput of a slot; null for one that has not started. */
type Values = [number, number, number, number] | null;

function run(values: Values[]): SimulationDetails {
  const simMachines = values.map(
    (v, i) =>
      ({
        simMachineId: i,
        result: v && { processedPackagesCount: v[0], errorCount: v[1], downtimeMs: v[2], throughput: v[3] },
      }) as unknown as SimulationSlot,
  );
  return { simMachines } as SimulationDetails;
}

describe('comparison', () => {
  it('gives the values of the acceptance run (AC-5, Table 7.2)', () => {
    // plant durations in s of the six slots for 2 workpieces each
    const slots: Values[] = [9, 14, 8, 14, 28.5, 23.2].map((s) => [2, 0, 0, Math.round((2 * 3600 * 10) / s) / 10]);
    const a = aggregate(run(slots));
    expect(formatThroughput(a.averageThroughput)).toBe('548.6');
    expect(a.downtimeSec).toBe(0);
    expect(a.processed).toBe(12);
    expect(a.errors).toBe(0);
  });

  it('sums downtime in whole seconds, workpieces and errors', () => {
    const a = aggregate(run([[3, 2, 1500, 100], [1, 1, 900, 50]]));
    expect(a.downtimeSec).toBe(2);
    expect(a.processed).toBe(4);
    expect(a.errors).toBe(3);
    expect(a.averageThroughput).toBe(75);
  });

  it('averages only the machines that have a result', () => {
    expect(aggregate(run([[1, 0, 0, 800], null, null])).averageThroughput).toBe(800);
  });

  it('gives zeros without any result', () => {
    expect(aggregate(run([null, null]))).toEqual({ averageThroughput: 0, downtimeSec: 0, processed: 0, errors: 0 });
    expect(formatThroughput(0)).toBe('0.0');
  });
});
