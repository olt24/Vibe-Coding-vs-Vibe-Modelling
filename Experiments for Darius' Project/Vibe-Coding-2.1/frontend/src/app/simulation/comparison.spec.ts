import { SimMachineResult, SlotKey } from '../core/models';
import { run, slot } from '../core/testing';
import { aggregatesOf, comparedValues, machineResults } from './comparison';

describe('comparison', () => {
  const result = (changes: Partial<SimMachineResult>): SimMachineResult => ({
    simMachineResultId: 1,
    machineName: 'x',
    processedPackagesCount: 2,
    errorCount: 0,
    downtimeMs: 0,
    simulatedDurationMs: 9000,
    realDurationMs: 91,
    duration: 1,
    consumption: 16,
    throughput: 800,
    ...changes
  });

  const done = (key: SlotKey, plantMs: number) =>
    slot(key, { result: result({ simulatedDurationMs: plantMs, throughput: (2 * 3_600_000) / plantMs }) });

  /** The run of AC-5, slot by slot as in Table 7.2. */
  const ac5 = run({
    machines: [
      done('sortingLine', 9000),
      done('vacuumGripper-1', 14000),
      done('conveyorBelt', 8000),
      done('vacuumGripper-2', 14000),
      done('multiProcessing', 28500),
      done('highBay', 23200)
    ]
  });

  const read = (values: { key: string; value: string }[]) =>
    Object.fromEntries(values.map(each => [each.key, each.value]));

  it('gives the values of AC-5', () => {
    expect(read(comparedValues(ac5))).toEqual({
      status: 'finished',
      mode: 'full',
      duration: '1 s',
      consumption: '144 Wh',
      'average-consumption': '24 Wh',
      throughput: '548.6 pkg/h',
      downtime: '0 s',
      processed: '12',
      errors: '0',
      machines: '6'
    });
  });

  it('shows the values in the order of the requirement', () => {
    expect(comparedValues(ac5).map(each => each.key)).toEqual([
      'status', 'mode', 'duration', 'consumption', 'average-consumption', 'throughput', 'downtime', 'processed',
      'errors', 'machines'
    ]);
  });

  it('sums downtime, workpieces and errors, and averages only slots with a result', () => {
    const partly = run({
      machines: [
        slot('sortingLine', { result: result({ errorCount: 2, downtimeMs: 20_000, throughput: 100 }) }),
        slot('highBay', { result: result({ processedPackagesCount: 3, errorCount: 1, downtimeMs: 500, throughput: 301 }) }),
        slot('conveyorBelt')
      ]
    });

    expect(aggregatesOf(partly)).toEqual({ throughput: 200.5, downtimeMs: 20_500, processed: 5, errors: 3 });
    expect(read(comparedValues(partly))['downtime']).toBe('20.5 s');
  });

  it('is zero while no slot has a result', () => {
    const fresh = run({ state: 'RUNNING', machines: [slot('highBay')] });

    expect(aggregatesOf(fresh)).toEqual({ throughput: 0, downtimeMs: 0, processed: 0, errors: 0 });
    expect(read(comparedValues(fresh))['throughput']).toBe('0.0 pkg/h');
  });

  it('gives every result of Table 4.3 per machine, and none for one that has not started', () => {
    const machines = machineResults(run({ machines: [done('sortingLine', 9000), slot('vacuumGripper-1')] }));

    expect(machines.map(each => [each.name, each.slotKey])).toEqual([
      ['sortingLine', 'sortingLine'],
      ['vacuumGripper', 'vacuumGripper-1']
    ]);
    expect(read(machines[0].results!)).toEqual({
      processed: '2',
      errors: '0',
      downtime: '0 ms',
      plant: '9000 ms',
      real: '91 ms',
      duration: '1 s',
      consumption: '16 Wh',
      throughput: '800.0 pkg/h'
    });
    expect(machines[1].results).toBeNull();
  });
});
