import { SimulationDetails, SimulationSlot } from '../core/models';
import { applyLog, lineTotal, mergeRun, processedOf, summaryText, totalOf } from './run-details';

function slot(id: number, extra: Partial<SimulationSlot> = {}): SimulationSlot {
  return {
    simMachineId: id, slotKey: 'highBay', name: 'highBay', currentState: 'INIT', running: false,
    simConfig: { redPackagesCount: 2, bluePackagesCount: 3 }, result: null, ...extra,
  };
}

function run(extra: Partial<SimulationDetails> = {}): SimulationDetails {
  return {
    simulationId: 1, name: 'r', state: 'RUNNING', failureReason: null, fullSimulation: true, machineKeys: '',
    startTime: 't', duration: 5, totalConsumption: 0, avgConsumption: 0, countMachines: 1,simMachines: [slot(10)], ...extra,
  };
}

describe('run-details', () => {
  it('words the four summaries', () => {
    expect(summaryText(run())).toBe('Running for 5 s');
    expect(summaryText(run({ state: 'FINISHED' }))).toBe('Completed in 5 s');
    expect(summaryText(run({ state: 'FAILED', failureReason: 'Stopped by user' }))).toBe('Stopped by user after 5 s');
    expect(summaryText(run({ state: 'FAILED', failureReason: 'highBay: Jam' }))).toBe('Failed after 5 s: highBay: Jam');
  });

  it('shows 0 of all workpieces for a slot that has not started', () => {
    expect(processedOf(slot(1))).toBe(0);
    expect(totalOf(slot(1))).toBe(5);
    const started = slot(1, { result: { processedPackagesCount: 4, totalPackagesCount: 5 } as SimulationSlot['result'] });
    expect(processedOf(started)).toBe(4);
    expect(totalOf(started)).toBe(5);
  });

  it('counts summarised lines in the line total', () => {
    expect(lineTotal([])).toBe(0);
    expect(lineTotal(['a', 'b'])).toBe(2);
    expect(lineTotal(['101 lines skipped', 'a', 'b'])).toBe(103);
  });

  it('keeps the logs when a pushed run has none', () => {
    const shown = run({ simMachines: [slot(10, { actionLog: ['a'] })] });
    const merged = mergeRun(shown, run({ duration: 6 }));
    expect(merged.duration).toBe(6);
    expect(merged.simMachines[0].actionLog).toEqual(['a']);
  });

  it('does not return an ended run to running when an older answer arrives', () => {
    const ended = run({ state: 'FINISHED', simMachines: [slot(10, { currentState: 'FINISHED' })] });
    const merged = mergeRun(ended, run({ simMachines: [slot(10, { actionLog: ['a'] })] }));
    expect(merged.state).toBe('FINISHED');
    expect(merged.simMachines[0].currentState).toBe('FINISHED');
    expect(merged.simMachines[0].actionLog).toEqual(['a']);
  });

  it('never replaces a log by one with fewer lines', () => {
    const shown = run({ simMachines: [slot(10, { actionLog: ['a', 'b', 'c'] })] });
    expect(mergeRun(shown, run({ simMachines: [slot(10, { actionLog: ['a'] })] })).simMachines[0].actionLog).toEqual(['a', 'b', 'c']);
    const message = { simulationId: 1, simMachineId: 10, slotKey: 'highBay', lines: ['a'] };
    expect(applyLog(shown, message).simMachines[0].actionLog).toEqual(['a', 'b', 'c']);
    const longer = { ...message, lines: ['2 lines skipped', 'c', 'd'] };
    expect(applyLog(shown, longer).simMachines[0].actionLog).toEqual(longer.lines);
  });

  it('ignores a log of another run and takes another run as it is', () => {
    const shown = run();
    expect(applyLog(shown, { simulationId: 2, simMachineId: 10, slotKey: 'x', lines: ['a'] })).toBe(shown);
    const next = run({ simulationId: 2 });
    expect(mergeRun(run({ state: 'FINISHED' }), next)).toBe(next);
  });
});
