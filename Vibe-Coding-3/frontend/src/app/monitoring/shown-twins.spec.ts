import { activity, allTwins, twin } from '../live/fake-socket.spec';
import { ActivityByMachine, MACHINES } from '../live/live.model';
import { NO_RUN, runStatus, simulatedMachines } from '../simulation/run-status.spec';
import { shownTwins } from './shown-twins';

describe('shownTwins', () => {
  const byMachine = (samples: boolean[]): ActivityByMachine =>
    Object.fromEntries(activity(samples).map((entry) => [entry.machineName, entry.samples]));
  const live = byMachine([true, true]);
  const simulated = { runId: 3, byMachine: byMachine([false]) };
  const running = runStatus({
    machines: simulatedMachines({
      SortingLine01: { state: 'RUNNING', stateName: 'Running', heldPackage: { id: 7, colour: 'WHITE' } },
      MultiProcessing01: { stateName: 'WaitingGripper', heldPackage: { id: 4, colour: 'RED' } },
      VacuumGripper01: { state: 'OVERHEATED', stateName: 'ConveyorToMultiIncoming' },
    }),
  });

  for (const [when, status] of [
    ['before the first status has arrived', null],
    ['without a run', NO_RUN],
    ['after a run has ended', runStatus({ running: false })],
  ] as const) {
    it(`shows the live twins ${when}, with their activity and no packages`, () => {
      const twins = [...allTwins().slice(0, 5), twin('HighBay01', { horizontal: 7 }, 'RUNNING')];

      const shown = shownTwins(status, twins, live, simulated);

      expect(shown.runId).toBeNull();
      expect(shown.packages).toEqual([]);
      expect(shown.machines.map((machine) => machine.machineName)).toEqual([...MACHINES]);
      expect(shown.machines[5].state).toBe('RUNNING');
      expect(shown.machines[5].summary[0]).toEqual({ label: 'Horizontal', value: '7 counts' });
      expect(shown.machines[5].samples).toEqual([true, true]);
    });
  }

  it('shows only the simulated twins during a run: state, model state, held package and activity', () => {
    const liveTwins = MACHINES.map((name) => twin(name, { horizontal: 99 }, 'RUNNING'));

    const shown = shownTwins(running, liveTwins, live, simulated);

    expect(shown.runId).toBe(3);
    expect(shown.machines.map((machine) => machine.state)).toEqual([
      'RUNNING', 'IDLE', 'IDLE', 'OVERHEATED', 'IDLE', 'IDLE',
    ]);
    expect(shown.machines[0].summary).toEqual([
      { label: 'Model state', value: 'Running' },
      { label: 'Package', value: '7 (WHITE)' },
    ]);
    expect(shown.machines[1].summary[1]).toEqual({ label: 'Package', value: 'none' });
    expect(shown.machines.map((machine) => machine.samples)).toEqual(Array(6).fill([false]));
  });

  it('lists the held packages in order of ID with the machine holding each', () => {
    expect(shownTwins(running, [], {}, null).packages).toEqual([
      { id: 4, colour: 'RED', machineName: 'MultiProcessing01' },
      { id: 7, colour: 'WHITE', machineName: 'SortingLine01' },
    ]);
  });

  it('shows the simulated twins also before any live twin has arrived', () => {
    expect(shownTwins(running, [], {}, null).machines.length).toBe(6);
  });

  it('shows no samples of another run, nor live ones, on a simulated twin', () => {
    for (const other of [null, { runId: 2, byMachine: byMachine([true, true, true]) }]) {
      const shown = shownTwins(running, allTwins(), live, other);

      expect(shown.machines.every((machine) => machine.samples.length === 0)).toBeTrue();
    }
  });

  it('keeps the same samples while they do not change, so that charts are not redrawn', () => {
    for (const status of [NO_RUN, running]) {
      const first = shownTwins(status, allTwins(), {}, null);
      const second = shownTwins(status, allTwins(), {}, null);

      expect(second.machines.every((machine, i) => machine.samples === first.machines[i].samples)).toBeTrue();
    }
  });
});
