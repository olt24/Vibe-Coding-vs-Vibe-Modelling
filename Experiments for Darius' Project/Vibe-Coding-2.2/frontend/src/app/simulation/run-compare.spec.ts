import { SimulationDetails, SimulationMachine } from '../core/simulation.models';
import { formatSeconds, formatThroughput, machineRows, runMetrics } from './run-compare';

function slot(i: number, key: string, plantMs: number, processed = 2, errors = 0, downtimeMs = 0, consumption = 0): SimulationMachine {
  return {
    id: i, name: key, slotKey: key, slotIndex: i, currentState: 'INITIALIZED_IDLE', running: false, actionLog: [],
    result: {
      machineName: key, processedPackagesCount: processed, errorCount: errors, downtimeMs, simulatedDurationMs: plantMs,
      realDurationMs: 100 + i, consumption, throughput: processed === 0 ? 0 : (processed * 3_600_000) / (plantMs + downtimeMs), duration: 1,
    },
  };
}

function run(machines: SimulationMachine[], patch: Partial<SimulationDetails> = {}): SimulationDetails {
  return {
    simulationId: 1, name: 'AC-5', state: 'FINISHED', failureReason: '', fullSimulation: true, machineKeys: '', startTime: '', duration: 1,
    totalConsumption: 144, avgConsumption: 24, countMachines: machines.length,
    config: { speedModifier: 100, errorChance: 0, nonRecoverableErrorChance: 0, maxRetriesPerPackage: 2, errorRecoveryTimeMs: 0, randomSeed: 1, redPackagesCount: 1, bluePackagesCount: 1, packageOrder: 'COLOR_SORTED', verboseLog: false },
    machines, ...patch,
  };
}

/** Table 7.2: the six slots of the AC-5 run. */
const AC5 = [
  slot(0, 'sortingLine', 9000, 2, 0, 0, 16), slot(1, 'vacuumGripper-1', 14000, 2, 0, 0, 24), slot(2, 'conveyorBelt', 8000, 2, 0, 0, 12),
  slot(3, 'vacuumGripper-2', 14000, 2, 0, 0, 24), slot(4, 'multiProcessing', 28500, 2, 0, 0, 36), slot(5, 'highBay', 23200, 2, 0, 0, 32),
];

describe('run comparison', () => {
  it('computes the AC-5 values: 548.6 pkg/h, 0 s downtime, 12 processed, 0 errors, 144 Wh, 24 Wh, 6 machines', () => {
    const m = runMetrics(run(AC5));
    expect(formatThroughput(m.avgThroughput)).toBe('548.6');
    expect(formatSeconds(m.totalDowntimeSec)).toBe('0');
    expect(m.processed).toBe(12);
    expect(m.errors).toBe(0);
    expect(m.totalConsumption).toBe(144);
    expect(m.avgConsumption).toBe(24);
    expect(m.countMachines).toBe(6);
    expect(m.status).toBe('finished');
    expect(m.mode).toBe('full');
    expect(m.duration).toBe(1);
    expect(m.withResults).toBe(6);
  });

  it('sums errors, downtime and processed over the slots and averages the throughput of slots with a result', () => {
    const unstarted: SimulationMachine = { ...slot(2, 'conveyorBelt', 1), result: null };
    const m = runMetrics(run([slot(0, 'sortingLine', 10000, 1, 2, 30000), slot(1, 'highBay', 20000, 3, 1, 1500), unstarted], { state: 'FAILED', fullSimulation: false }));
    expect(m.processed).toBe(4);
    expect(m.errors).toBe(3);
    expect(m.totalDowntimeSec).toBe(31.5);
    expect(m.withResults).toBe(2);
    const t1 = 3_600_000 / 40000;
    const t2 = (3 * 3_600_000) / 21500;
    expect(m.avgThroughput).toBeCloseTo((t1 + t2) / 2, 9);
    expect(m.status).toBe('failed');
    expect(m.mode).toBe('partial');
  });

  it('gives 0 and zero sums when no slot has a result', () => {
    const none = { ...slot(0, 'sortingLine', 1), result: null } as SimulationMachine;
    const m = runMetrics(run([none], { state: 'RUNNING', totalConsumption: 0, avgConsumption: 0 }));
    expect(formatThroughput(m.avgThroughput)).toBe('0.0');
    expect([m.processed, m.errors, m.totalDowntimeSec, m.withResults]).toEqual([0, 0, 0, 0]);
    expect(m.status).toBe('running');
  });

  it('lists the machine results of started slots in line order', () => {
    const unstarted: SimulationMachine = { ...slot(1, 'vacuumGripper-1', 1), result: null };
    const rows = machineRows(run([slot(3, 'vacuumGripper-2', 14000), unstarted, slot(0, 'sortingLine', 9000, 2, 1, 5000, 16)]));
    expect(rows.map((r) => r.slotKey)).toEqual(['sortingLine', 'vacuumGripper-2']);
    expect(rows[0]).toEqual(jasmine.objectContaining({ processed: 2, errors: 1, downtimeMs: 5000, plantDurationMs: 9000, realDurationMs: 100, durationSec: 1, consumption: 16 }));
  });

  it('formats throughput with one decimal and seconds without a needless decimal', () => {
    expect(formatThroughput(857.142857)).toBe('857.1');
    expect(formatThroughput(0)).toBe('0.0');
    expect(formatSeconds(0)).toBe('0');
    expect(formatSeconds(30)).toBe('30');
    expect(formatSeconds(1.5)).toBe('1.5');
  });
});
