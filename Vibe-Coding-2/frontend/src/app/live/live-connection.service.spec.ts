import { discardPeriodicTasks, fakeAsync, TestBed, tick } from '@angular/core/testing';

import {
  activeRunStatus,
  allTwins,
  fakeSockets,
  FakeSocket,
  NO_RUN,
  simulatedMachines,
  trackingOf,
  twin,
} from './fake-socket.testing';
import { ConnectionState, LiveConnectionService } from './live-connection.service';
import { RunStatus, Tracking } from './run.model';
import { Activity, MachineName, Twin } from './twin.model';

describe('LiveConnectionService', () => {
  let sockets: FakeSocket[];
  let states: ConnectionState[];
  let twins: ReadonlyMap<MachineName, Twin>;
  let activity: Activity;

  function start(): LiveConnectionService {
    const fake = fakeSockets();
    sockets = fake.sockets;
    TestBed.configureTestingModule({ providers: [fake.provider] });
    const service = TestBed.inject(LiveConnectionService);
    states = [];
    service.state$.subscribe((state) => states.push(state));
    service.liveTwins$.subscribe((value) => (twins = value));
    service.activity$.subscribe((value) => (activity = value));
    return service;
  }

  /** Ends the service, so that no timer is left over. */
  function stop(service: LiveConnectionService): void {
    service.ngOnDestroy();
    discardPeriodicTasks();
  }

  it('opens /ws on the host of the page', fakeAsync(() => {
    const service = start();

    expect(sockets.length).toBe(1);
    expect(sockets[0].url).toBe(`ws://${location.host}/ws`);
    stop(service);
  }));

  it('counts as connected only when the twins have arrived', fakeAsync(() => {
    const service = start();
    sockets[0].send('activity', []);
    expect(states).toEqual(['connecting']);

    sockets[0].send('liveTwins', allTwins());

    expect(states).toEqual(['connecting', 'connected']);
    expect(twins.size).toBe(6);
    stop(service);
  }));

  it('merges updates of single twins into the six', fakeAsync(() => {
    const service = start();
    sockets[0].send('liveTwins', allTwins());

    sockets[0].send('liveTwins', [twin('HighBay01', { state: 'RUNNING' })]);

    expect(twins.size).toBe(6);
    expect(twins.get('HighBay01')?.state).toBe('RUNNING');
    expect(twins.get('SortingLine01')?.state).toBe('IDLE');
    stop(service);
  }));

  it('keeps the samples of the latest activity message', fakeAsync(() => {
    const service = start();

    sockets[0].send('activity', [{ machineName: 'HighBay01', samples: [false, true] }]);
    sockets[0].send('activity', [{ machineName: 'HighBay01', samples: [true, true, false] }]);

    expect(activity.samples.get('HighBay01')).toEqual([true, true, false]);
    stop(service);
  }));

  it('says whose activity it has: of the live twins or of the simulated ones of a run', fakeAsync(() => {
    const service = start();
    expect(activity.runId).toBeNull();

    sockets[0].send('activity', [{ machineName: 'HighBay01', runId: 3, samples: [] }]);
    expect(activity.runId).toBe(3);

    sockets[0].send('activity', [{ machineName: 'HighBay01', runId: null, samples: [true] }]);
    expect(activity.runId).toBeNull();
    stop(service);
  }));

  it('gives the simulated machines of a run', fakeAsync(() => {
    const service = start();
    let run: RunStatus | null = null;
    service.run$.subscribe((value) => (run = value));

    sockets[0].send('run', activeRunStatus({ machines: simulatedMachines({ HighBay01: { heatLevel: 4 } }) }));

    expect(run!.machines!.length).toBe(6);
    expect(run!.machines![5]).toEqual(jasmine.objectContaining({ machineName: 'HighBay01', heatLevel: 4 }));
    stop(service);
  }));

  it('ignores messages it cannot read', fakeAsync(() => {
    const service = start();
    sockets[0].send('liveTwins', allTwins());
    const before = twins;

    for (const text of ['not json', 'null', '7', '{}', '{"type":"liveTwins","data":{}}']) {
      sockets[0].sendText(text);
    }
    sockets[0].send('somethingNew', [1]);

    expect(twins).toBe(before);
    stop(service);
  }));

  it('gives the latest run, which is null until the backend has said', fakeAsync(() => {
    const service = start();
    const runs: (RunStatus | null)[] = [];
    service.run$.subscribe((run) => runs.push(run));

    sockets[0].send('run', NO_RUN);
    sockets[0].send('run', activeRunStatus());

    expect(runs).toEqual([null, NO_RUN, activeRunStatus()]);
    stop(service);
  }));

  it('gives each ended run once, and only to those listening at the time', fakeAsync(() => {
    const service = start();
    sockets[0].send('runEnded', { runId: 1 });
    const ended: number[] = [];
    service.runEnded$.subscribe((runId) => ended.push(runId));

    sockets[0].send('runEnded', { runId: 2 });
    sockets[0].send('runEnded', { runId: 3 });

    expect(ended).toEqual([2, 3]);
    stop(service);
  }));

  it('ignores run messages it cannot read', fakeAsync(() => {
    const service = start();
    const runs: (RunStatus | null)[] = [];
    const ended: number[] = [];
    service.run$.subscribe((run) => runs.push(run));
    service.runEnded$.subscribe((runId) => ended.push(runId));

    for (const type of ['run', 'runEnded']) {
      sockets[0].sendText(`{"type":"${type}"}`);
      for (const data of [null, 7, 'x', [], {}, { running: 'yes', runId: '1' }]) {
        sockets[0].send(type, data);
      }
    }

    expect(runs).toEqual([null]);
    expect(ended).toEqual([]);
    stop(service);
  }));

  it('keeps the last run while the connection is lost and takes the one sent on reconnecting', fakeAsync(() => {
    const service = start();
    let run: RunStatus | null = null;
    service.run$.subscribe((value) => (run = value));
    sockets[0].send('run', activeRunStatus());

    sockets[0].drop();
    expect(run!).toEqual(activeRunStatus());
    tick(1000);
    sockets[1].send('run', NO_RUN);

    expect(run!).toEqual(NO_RUN);
    stop(service);
  }));

  it('gives the latest tracking, and ignores what it cannot read', fakeAsync(() => {
    const service = start();
    const seen: (Tracking | null)[] = [];
    service.tracking$.subscribe((value) => seen.push(value));

    sockets[0].send('tracking', trackingOf(3, 2));
    for (const data of [null, 7, [], {}, { packages: 'many' }]) {
      sockets[0].send('tracking', data);
    }
    sockets[0].sendText('{"type":"tracking"}');
    sockets[0].send('tracking', trackingOf(null, 0));

    expect(seen).toEqual([null, trackingOf(3, 2), trackingOf(null, 0)]);
    stop(service);
  }));

  it('connects again 1 s after each loss and takes the new data', fakeAsync(() => {
    const service = start();
    sockets[0].send('liveTwins', allTwins());

    for (let loss = 1; loss <= 3; loss++) {
      sockets[loss - 1].drop();
      expect(states.at(-1)).toBe('lost');
      expect(twins.size).withContext('the last values stay').toBe(6);
      tick(999);
      expect(sockets.length).toBe(loss);
      tick(1);
      expect(sockets.length).toBe(loss + 1);
      expect(states.at(-1)).withContext('until the data is there').toBe('lost');

      sockets[loss].send('liveTwins', [twin('HighBay01', { attributes: { horizontal: loss } })]);
      expect(states.at(-1)).toBe('connected');
      expect(twins.get('HighBay01')?.attributes['horizontal']).toBe(loss);
    }
    stop(service);
  }));

  it('keeps trying while the backend cannot be reached', fakeAsync(() => {
    const service = start();

    sockets[0].drop();
    tick(1000);
    sockets[1].drop();
    tick(1000);

    expect(sockets.length).toBe(3);
    expect(states).toEqual(['connecting', 'lost', 'lost']);
    stop(service);
  }));

  it('drops a connection that stays silent for 5 s and connects again', fakeAsync(() => {
    const service = start();
    sockets[0].send('liveTwins', allTwins());
    // Messages keep it alive.
    for (let second = 0; second < 8; second++) {
      tick(1000);
      sockets[0].send('activity', []);
    }
    expect(states.at(-1)).toBe('connected');

    tick(4999);
    expect(states.at(-1)).toBe('connected');
    tick(1);
    expect(states.at(-1)).toBe('lost');
    expect(sockets[0].closed).toBeTrue();
    expect(sockets[0].onmessage).toBeNull();
    tick(1000);
    expect(sockets.length).toBe(2);
    stop(service);
  }));
});
