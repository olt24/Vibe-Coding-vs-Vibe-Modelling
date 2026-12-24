import { TestBed, discardPeriodicTasks, fakeAsync, tick } from '@angular/core/testing';

import { activeRun, idleRun, simulatedMachines } from '../simulation/run.testing';
import { trackedPackage, tracking } from '../tracking/tracking.testing';
import { FakeSockets, allTwins, twin } from './fake-socket.testing';
import { ConnectionState, LiveConnectionService, SOCKET_FACTORY, SimulatedActivity } from './live-connection.service';
import { MACHINES, MachineName, Twin } from './live.model';

/** Active runs whose machines the views could not show. */
function unreadableMachines(): unknown[] {
  const six = simulatedMachines();
  const withFirst = (changes: object) => [{ ...six[0], ...changes }, ...six.slice(1)];
  return [undefined, null, 'six', [], six.slice(1), [...six].reverse(), [null, ...six.slice(1)],
    withFirst({ state: 1 }), withFirst({ stateName: null }), withFirst({ heatLevel: '7' }),
    withFirst({ overloadPercent: null }), withFirst({ overheatingCounter: undefined }),
    withFirst({ heldPackage: undefined }), withFirst({ heldPackage: { id: '4', colour: 'RED' } }),
    withFirst({ heldPackage: { id: 4 } })]
    .map((machines) => ({ ...activeRun(), machines }));
}

describe('LiveConnectionService', () => {
  let sockets: FakeSockets;

  beforeEach(() => {
    sockets = new FakeSockets();
    TestBed.configureTestingModule({ providers: [{ provide: SOCKET_FACTORY, useValue: sockets.factory }] });
  });

  /** The service and everything its observables have emitted. */
  function connect() {
    const service = TestBed.inject(LiveConnectionService);
    const seen = {
      connection: [] as ConnectionState[],
      twins: [] as (readonly Twin[])[],
      activity: [] as ReadonlyMap<MachineName, readonly boolean[]>[]
    };
    service.connection$.subscribe((state) => seen.connection.push(state));
    service.twins$.subscribe((twins) => seen.twins.push(twins));
    service.activity$.subscribe((activity) => seen.activity.push(activity));
    const twins = () => seen.twins[seen.twins.length - 1];
    const activity = () => seen.activity[seen.activity.length - 1];
    return { service, seen, twins, activity };
  }

  it('connects to /ws on the host of the page', () => {
    connect();

    expect(sockets.created.length).toBe(1);
    expect(sockets.latest.url).toBe(`ws://${location.host}/ws`);
  });

  it('starts connecting with no data, then reports the connection', () => {
    const { seen, twins } = connect();
    expect(seen.connection).toEqual(['connecting']);
    expect(twins()).toEqual([]);

    sockets.latest.open();

    expect(seen.connection).toEqual(['connecting', 'connected']);
  });

  it('keeps the twins in process order whatever order they arrive in', () => {
    const { twins } = connect();

    sockets.latest.send('liveTwins', allTwins().reverse());

    expect(twins().map((t) => t.machineName)).toEqual([...MACHINES]);
  });

  it('merges a partial message and keeps the unchanged twin objects', () => {
    const { twins } = connect();
    sockets.latest.send('liveTwins', allTwins());
    const before = twins();

    sockets.latest.send('liveTwins', [twin('HighBay01', { state: 'RUNNING' })]);

    expect(twins().length).toBe(6);
    expect(twins()[5].state).toBe('RUNNING');
    for (let i = 0; i < 5; i++) {
      expect(twins()[i]).toBe(before[i]);
    }
  });

  it('delivers activity and keeps the arrays that did not change', () => {
    const { activity } = connect();
    sockets.latest.send('activity', [
      { machineName: 'SortingLine01', running: [false, true] },
      { machineName: 'HighBay01', running: [false, false] }
    ]);
    const sortingLine = activity().get('SortingLine01');

    sockets.latest.send('activity', [
      { machineName: 'SortingLine01', running: [false, true] },
      { machineName: 'HighBay01', running: [false, true] }
    ]);

    expect(activity().get('SortingLine01')).toBe(sortingLine);
    expect(activity().get('HighBay01')).toEqual([false, true]);
  });

  it('delivers simulated activity apart from the live activity, for one run at a time', () => {
    const { service, activity } = connect();
    const seen: (SimulatedActivity | null)[] = [];
    service.simulatedActivity$.subscribe((simulated) => seen.push(simulated));
    const entry = (running: boolean[], simulated: unknown) => [
      { machineName: 'SortingLine01', running, simulated },
      { machineName: 'HighBay01', running: [false], simulated }
    ];

    sockets.latest.send('activity', entry([false], null));
    sockets.latest.send('activity', entry([false], null));
    expect(seen).toEqual([null]);

    sockets.latest.send('activity', entry([false], { runId: 4, running: [true] }));
    const live = activity().get('SortingLine01');
    const first = seen[1]!;
    expect([first.runId, first.samples.get('SortingLine01'), live]).toEqual([4, [true], [false]]);

    // Unchanged arrays stay the same ones within a run, but not across runs.
    sockets.latest.send('activity', entry([false], { runId: 4, running: [true] }));
    expect(seen[2]!.samples.get('SortingLine01')).toBe(first.samples.get('SortingLine01'));
    expect(activity().get('SortingLine01')).toBe(live);
    sockets.latest.send('activity', entry([false], { runId: 5, running: [true] }));
    expect(seen[3]!.runId).toBe(5);
    expect(seen[3]!.samples.get('SortingLine01')).not.toBe(first.samples.get('SortingLine01'));

    sockets.latest.send('activity', entry([false, true], null));
    expect(seen[4]).toBeNull();
    expect(activity().get('SortingLine01')).toEqual([false, true]);
  });

  it('ignores simulated activity it cannot read, keeping the live samples of the same message', () => {
    const { service, activity } = connect();
    let simulated: SimulatedActivity | null = null;
    service.simulatedActivity$.subscribe((value) => (simulated = value));

    for (const broken of [7, 'x', {}, { runId: '4', running: [] }, { runId: 4 }, { runId: 4, running: 'yes' }]) {
      sockets.latest.send('activity', [{ machineName: 'HighBay01', running: [true], simulated: broken }]);
    }

    expect(simulated).toBeNull();
    expect(activity().get('HighBay01')).toEqual([true]);
  });

  it('delivers the latest run status, null before the first, and keeps it while the connection is lost',
    fakeAsync(() => {
      const { service } = connect();
      const seen: unknown[] = [];
      service.run$.subscribe((run) => seen.push(run));
      sockets.latest.open();

      sockets.latest.send('run', idleRun());
      sockets.latest.send('run', activeRun({ runId: 4 }));
      sockets.latest.drop();

      expect(seen).toEqual([null, idleRun(), activeRun({ runId: 4 })]);
      tick(1000);
      sockets.latest.open();
      sockets.latest.send('run', idleRun());
      expect(seen[seen.length - 1]).toEqual(idleRun());
      discardPeriodicTasks();
    }));

  it('ignores a run status it cannot show, and takes no end of a run for a status', () => {
    const { service } = connect();
    const seen: unknown[] = [];
    service.run$.subscribe((run) => seen.push(run));
    sockets.latest.send('run', activeRun());

    for (const data of [null, 7, 'running', [], {}, { running: 'yes' }, { running: true },
      { ...activeRun(), percentage: null }, { ...activeRun(), runId: '3' }, ...unreadableMachines()]) {
      sockets.latest.send('run', data);
    }
    sockets.latest.send('runEnded', { runId: 3 });

    expect(seen).toEqual([null, activeRun()]);
  });

  it('announces each run that has ended, once for each message, leaving the run status as it was', () => {
    const { service } = connect();
    const ended: number[] = [];
    const status: unknown[] = [];
    service.run$.subscribe((run) => status.push(run));
    service.runEnded$.subscribe((runId) => ended.push(runId));

    sockets.latest.send('runEnded', { runId: 3 });
    sockets.latest.send('runEnded', { runId: 4 });
    sockets.latest.send('runEnded', { runId: 4 });

    expect(ended).toEqual([3, 4, 4]);
    expect(status).toEqual([null]);
  });

  it('ignores the end of a run without a whole run ID', () => {
    const { service } = connect();
    const ended: number[] = [];
    service.runEnded$.subscribe((runId) => ended.push(runId));

    for (const data of [undefined, null, 3, '3', [], {}, { runId: '3' }, { runId: null }, { runId: 0 }, { runId: -1 },
      { runId: 1.5 }, { runId: 1e300 }, { id: 3 }]) {
      sockets.latest.send('runEnded', data);
    }
    // And goes on listening.
    sockets.latest.send('runEnded', { runId: 5 });

    expect(ended).toEqual([5]);
  });

  it('tells a later subscriber nothing of earlier ends: an end is an event, not a value', () => {
    const { service } = connect();
    sockets.latest.send('runEnded', { runId: 3 });
    const ended: number[] = [];

    service.runEnded$.subscribe((runId) => ended.push(runId));

    expect(ended).toEqual([]);
  });

  it('delivers the latest package tracking, and null when the backend has none', () => {
    const { service } = connect();
    const seen: unknown[] = [];
    service.tracking$.subscribe((value) => seen.push(value));

    sockets.latest.send('tracking', tracking());
    sockets.latest.send('tracking', tracking({ averageLeadTimeSeconds: 12.5, packages: [] }));
    sockets.latest.send('tracking', null);

    expect(seen).toEqual([null, tracking(), tracking({ averageLeadTimeSeconds: 12.5, packages: [] }), null]);
  });

  it('ignores a package tracking it cannot show', () => {
    const { service } = connect();
    const seen: unknown[] = [];
    service.tracking$.subscribe((value) => seen.push(value));
    sockets.latest.send('tracking', tracking());
    const withPackage = (changes: object) => ({ ...tracking(), packages: [{ ...trackedPackage(0), ...changes }] });

    for (const data of [7, 'x', [], {}, { ...tracking(), runId: '3' }, { ...tracking(), packages: null },
      { ...tracking(), packages: [null] }, withPackage({ id: '0' }), withPackage({ colour: 1 }),
      withPackage({ machine: null }), withPackage({ progressPercent: '0' }),
      { ...tracking(), packagesPerColour: null }, { ...tracking(), packagesPerColour: { RED: 1, BLUE: 1 } },
      { ...tracking(), averageLeadTimeSeconds: '1' }, { ...tracking(), averageLeadTimeSeconds: undefined },
      { ...tracking(), realThroughput: null }]) {
      sockets.latest.send('tracking', data);
    }
    sockets.latest.sendRaw('{"type":"tracking"}');

    expect(seen).toEqual([null, tracking()]);
  });

  it('ignores what it cannot read or does not know', () => {
    const { seen, twins } = connect();
    sockets.latest.send('liveTwins', allTwins());
    const emissions = seen.twins.length;

    for (const text of ['not JSON', 'null', '42', '{"type":"liveTwins"}', '{"type":"liveTwins","data":{}}',
      '{"type":"somethingNew","data":[]}']) {
      sockets.latest.sendRaw(text);
    }
    sockets.latest.send('liveTwins', [null, { machineName: 'Unknown' }]);

    expect(twins().map((t) => t.machineName)).toEqual([...MACHINES]);
    expect(seen.twins.length).toBeLessThanOrEqual(emissions + 1);
  });

  it('reports a lost connection, keeps the data and reconnects after one second, again and again',
    fakeAsync(() => {
      const { seen, twins } = connect();
      sockets.latest.open();
      sockets.latest.send('liveTwins', allTwins());

      sockets.latest.drop();

      expect(seen.connection[seen.connection.length - 1]).toBe('lost');
      expect(twins().length).toBe(6);
      tick(999);
      expect(sockets.created.length).toBe(1);
      tick(1);
      expect(sockets.created.length).toBe(2);

      // The backend is still away: the new socket closes without ever opening.
      sockets.latest.drop();
      tick(1000);
      expect(sockets.created.length).toBe(3);

      sockets.latest.open();
      sockets.latest.send('liveTwins', [twin('HighBay01', { state: 'RUNNING' })]);
      expect(seen.connection[seen.connection.length - 1]).toBe('connected');
      expect(twins()[5].state).toBe('RUNNING');
      discardPeriodicTasks();
    }));

  it('goes on connecting, not "lost", while the first connection has not succeeded', fakeAsync(() => {
    const { seen } = connect();

    sockets.latest.drop();
    tick(1000);
    sockets.latest.drop();
    tick(1000);

    expect(seen.connection).toEqual(['connecting']);
    expect(sockets.created.length).toBe(3);
    sockets.latest.open();
    sockets.latest.drop();
    expect(seen.connection).toEqual(['connecting', 'connected', 'lost']);
    // Further failed attempts do not announce the loss again.
    tick(1000);
    sockets.latest.drop();
    expect(seen.connection).toEqual(['connecting', 'connected', 'lost']);
    tick(1000);
    discardPeriodicTasks();
  }));

  it('closes the socket and stops reconnecting when destroyed', fakeAsync(() => {
    const { service } = connect();
    const socket = sockets.latest;
    socket.drop();

    service.ngOnDestroy();
    socket.drop();
    tick(5000);

    expect(sockets.created.length).toBe(1);
  }));
});
