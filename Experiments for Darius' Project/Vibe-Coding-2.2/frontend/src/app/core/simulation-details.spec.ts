import { applyLog, mergePush, slotRows, summaryText } from './simulation-details';
import { SimulationDetails, SimulationMachine } from './simulation.models';

function machine(slotKey: string, index: number, processed: number | null, log: string[] | null): SimulationMachine {
  return {
    id: index, name: slotKey.startsWith('vacuum') ? 'VacuumGripper' : slotKey, slotKey, slotIndex: index, currentState: 'INIT', running: false,
    result: processed === null ? null : { machineName: 'x', processedPackagesCount: processed, errorCount: 0, downtimeMs: 0, simulatedDurationMs: 1, realDurationMs: 1, consumption: 1, throughput: 1, duration: 1 },
    actionLog: log,
  };
}

function run(machines: SimulationMachine[], patch: Partial<SimulationDetails> = {}): SimulationDetails {
  return {
    simulationId: 1, name: 'r', state: 'RUNNING', failureReason: '', fullSimulation: true, machineKeys: '', startTime: '', duration: 0,
    totalConsumption: 0, avgConsumption: 0, countMachines: machines.length,
    config: { speedModifier: 1, errorChance: 0, nonRecoverableErrorChance: 0, maxRetriesPerPackage: 2, errorRecoveryTimeMs: 0, randomSeed: 1, redPackagesCount: 3, bluePackagesCount: 2, packageOrder: 'COLOR_SORTED', verboseLog: false },
    machines, ...patch,
  };
}

describe('simulation details', () => {
  it('has the four summary texts', () => {
    expect(summaryText({ state: 'RUNNING', duration: 12, failureReason: '' })).toBe('Running for 12 s');
    expect(summaryText({ state: 'FINISHED', duration: 1, failureReason: '' })).toBe('Completed in 1 s');
    expect(summaryText({ state: 'FAILED', duration: 3, failureReason: 'ConveyorBelt #1: Overheated' })).toBe('Failed after 3 s: ConveyorBelt #1: Overheated');
    expect(summaryText({ state: 'FAILED', duration: 5, failureReason: 'Stopped by user' })).toBe('Stopped by user after 5 s');
  });

  it('lists the slots in line order with processed and total (red + blue) and the log', () => {
    const rows = slotRows(run([machine('vacuumGripper-2', 3, 2, ['a']), machine('sortingLine', 0, 5, null), machine('highBay', 5, null, [])]));
    expect(rows.map((r) => r.slotKey)).toEqual(['sortingLine', 'vacuumGripper-2', 'highBay']);
    expect(rows.map((r) => `${r.processed}/${r.total}`)).toEqual(['5/5', '2/5', '0/5']);
    expect(rows[1].title).toBe('VacuumGripper (vacuumGripper-2)');
    expect(rows[0].log).toEqual([]);
    expect(rows[1].log).toEqual(['a']);
  });

  it('keeps the known logs when a simulation message without logs arrives', () => {
    const current = run([machine('sortingLine', 0, 1, ['l1', 'l2']), machine('highBay', 5, null, [])]);
    const pushed = run([machine('sortingLine', 0, 2, null), machine('highBay', 5, 1, null)], { state: 'FINISHED' });
    const merged = mergePush(current, pushed);
    expect(merged.state).toBe('FINISHED');
    expect(merged.machines[0].actionLog).toEqual(['l1', 'l2']);
    expect(merged.machines[0].result?.processedPackagesCount).toBe(2);
    expect(merged.machines[1].actionLog).toEqual([]);
    expect(mergePush(null, pushed).machines[0].actionLog).toEqual([]);
  });

  it('replaces exactly one slot window', () => {
    const current = run([machine('sortingLine', 0, 1, ['l1']), machine('highBay', 5, null, ['h1'])]);
    const next = applyLog(current, 'highBay', ['5 lines skipped', 'h6']);
    expect(next.machines[0].actionLog).toEqual(['l1']);
    expect(next.machines[1].actionLog).toEqual(['5 lines skipped', 'h6']);
    expect(current.machines[1].actionLog).toEqual(['h1']);
  });
});
