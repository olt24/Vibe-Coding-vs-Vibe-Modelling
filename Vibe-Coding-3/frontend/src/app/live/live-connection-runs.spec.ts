import { fakeAsync, TestBed, tick } from '@angular/core/testing';

import { NO_RUN, runStatus } from '../simulation/run-status.spec';
import { FakeSockets, activity } from './fake-socket.spec';
import { LiveConnection, SOCKET_FACTORY } from './live-connection.service';
import {
  ActivityByMachine,
  ConnectionStatus,
  MACHINES,
  RunStatus,
  SimulatedActivity,
  Tracking,
} from './live.model';

describe('LiveConnection and runs', () => {
  let sockets: FakeSockets;
  let connection: LiveConnection;
  let runs: (RunStatus | null)[];
  let ends: number[];
  let statuses: ConnectionStatus[];

  /** Must run inside fakeAsync, so that the service's timers are fake. */
  function connect(): void {
    sockets = new FakeSockets();
    TestBed.configureTestingModule({ providers: [{ provide: SOCKET_FACTORY, useValue: sockets.factory }] });
    connection = TestBed.inject(LiveConnection);
    runs = [];
    ends = [];
    statuses = [];
    connection.run$.subscribe((value) => runs.push(value));
    connection.runEnded$.subscribe((value) => ends.push(value));
    connection.status$.subscribe((value) => statuses.push(value));
  }

  it('knows no status of the runs before the first one arrives', fakeAsync(() => {
    connect();

    expect(runs).toEqual([null]);
    connection.ngOnDestroy();
  }));

  it('keeps the latest status of the runs, for later subscribers too', fakeAsync(() => {
    connect();

    sockets.last.receive({ type: 'run', data: NO_RUN });
    sockets.last.receive({ type: 'run', data: runStatus() });
    let later: RunStatus | null = null;
    connection.run$.subscribe((value) => (later = value));

    expect(runs).toEqual([null, NO_RUN, runStatus()]);
    expect(later!).toEqual(runStatus());
    expect(statuses).toEqual(['connecting', 'open']);
    connection.ngOnDestroy();
  }));

  it('passes on each ended run once', fakeAsync(() => {
    connect();

    sockets.last.receive({ type: 'run', data: runStatus({ running: false }) });
    sockets.last.receive({ type: 'runEnded', data: { runId: 3 } });
    let afterwards = 0;
    connection.runEnded$.subscribe(() => afterwards++);

    expect(ends).toEqual([3]);
    expect(afterwards).toBe(0);
    connection.ngOnDestroy();
  }));

  it('keeps the activity of simulated twins apart from the live activity', fakeAsync(() => {
    connect();
    const live: ActivityByMachine[] = [];
    const simulated: (SimulatedActivity | null)[] = [];
    connection.activity$.subscribe((value) => live.push(value));
    connection.simulatedActivity$.subscribe((value) => simulated.push(value));

    sockets.last.receive({ type: 'activity', data: activity([true]) });
    sockets.last.receive({ type: 'activity', data: activity([false]).map((entry) => ({ ...entry, runId: 3 })) });
    sockets.last.receive({ type: 'activity', data: activity([true, false]) });

    expect(live.map((value) => value['HighBay01'])).toEqual([undefined, [true], [true, false]]);
    expect(simulated.length).toBe(2);
    expect(simulated[0]).toBeNull();
    expect(simulated[1]!.runId).toBe(3);
    expect(Object.keys(simulated[1]!.byMachine)).toEqual([...MACHINES]);
    expect(simulated[1]!.byMachine['HighBay01']).toEqual([false]);
    connection.ngOnDestroy();
  }));

  it('keeps the latest tracking, with the run it is of', fakeAsync(() => {
    connect();
    const seen: (Tracking | null)[] = [];
    connection.tracking$.subscribe((value) => seen.push(value));
    const data: Tracking = {
      runId: 3,
      packages: [{ id: 0, colour: 'RED', machine: 'SortingLine01', progressPercent: 0 }],
      packagesPerColour: { RED: 1, BLUE: 0, WHITE: 0 },
      averageLeadTimeSeconds: null,
      realThroughput: 0.4,
    };

    sockets.last.receive({ type: 'tracking', data });
    for (const unusable of [undefined, [], { packages: [] }, { runId: 3 }, { runId: 3, packages: {} },
      { runId: 3, packages: [] }]) {
      sockets.last.receive({ type: 'tracking', data: unusable });
    }

    expect(seen).toEqual([null, data]);
    expect(statuses).toEqual(['connecting', 'open']);
    connection.ngOnDestroy();
  }));

  it('ignores run messages without data of their kind', fakeAsync(() => {
    connect();

    for (const message of [
      { type: 'run' },
      { type: 'run', data: [] },
      { type: 'run', data: { runId: 1 } },
      { type: 'run', data: null },
      { type: 'runEnded', data: {} },
      { type: 'runEnded', data: { runId: '1' } },
      { type: 'runEnded', data: [1] },
    ]) {
      sockets.last.receive(message);
    }

    expect(runs).toEqual([null]);
    expect(ends).toEqual([]);
    expect(statuses).toEqual(['connecting']);
    connection.ngOnDestroy();
  }));

  it('keeps the last status while the connection is lost and takes the new one after reconnecting', fakeAsync(() => {
    connect();
    sockets.last.receive({ type: 'run', data: runStatus() });

    sockets.last.drop();
    expect(runs[runs.length - 1]).toEqual(runStatus());
    expect(statuses[statuses.length - 1]).toBe('lost');
    tick(1000);
    sockets.last.receive({ type: 'run', data: NO_RUN });

    expect(runs[runs.length - 1]).toEqual(NO_RUN);
    connection.ngOnDestroy();
  }));
});
