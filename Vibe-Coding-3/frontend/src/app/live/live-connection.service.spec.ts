import { fakeAsync, TestBed, tick } from '@angular/core/testing';

import { FakeSockets, activity, allTwins, twin } from './fake-socket.spec';
import { LiveConnection, SOCKET_FACTORY } from './live-connection.service';
import { ActivityByMachine, ConnectionStatus, LiveTwin, MACHINES } from './live.model';

describe('LiveConnection', () => {
  let sockets: FakeSockets;
  let connection: LiveConnection;
  let twins: LiveTwin[];
  let samples: ActivityByMachine;
  let statuses: ConnectionStatus[];

  /** Must run inside fakeAsync, so that the service's timers are fake. */
  function connect(): void {
    sockets = new FakeSockets();
    TestBed.configureTestingModule({ providers: [{ provide: SOCKET_FACTORY, useValue: sockets.factory }] });
    connection = TestBed.inject(LiveConnection);
    statuses = [];
    connection.twins$.subscribe((value) => (twins = value));
    connection.activity$.subscribe((value) => (samples = value));
    connection.status$.subscribe((value) => statuses.push(value));
  }

  it('connects to /ws of the host the page came from', fakeAsync(() => {
    connect();

    expect(sockets.created.length).toBe(1);
    expect(sockets.last.url).toBe(`ws://${location.host}/ws`);
    expect(statuses).toEqual(['connecting']);
    connection.ngOnDestroy();
  }));

  it('keeps the latest twin of each machine in process order', fakeAsync(() => {
    connect();

    sockets.last.receive({ type: 'liveTwins', data: allTwins().reverse() });
    sockets.last.receive({ type: 'liveTwins', data: [twin('HighBay01', { horizontal: 780 }, 'RUNNING')] });

    expect(twins.map((entry) => entry.machineName)).toEqual([...MACHINES]);
    expect(twins[5].state).toBe('RUNNING');
    expect(twins[5].attributes['horizontal']).toBe(780);
    expect(twins[0].state).toBe('IDLE');
    expect(statuses).toEqual(['connecting', 'open']);
    connection.ngOnDestroy();
  }));

  it('keeps the activity by machine name', fakeAsync(() => {
    connect();

    sockets.last.receive({ type: 'activity', data: activity([false, true]) });

    expect(samples['ConveyorBelt01']).toEqual([false, true]);
    expect(Object.keys(samples)).toEqual([...MACHINES]);
    connection.ngOnDestroy();
  }));

  it('ignores messages it cannot use', fakeAsync(() => {
    connect();

    for (const message of ['not json', '"text"', 'null', '{}', { type: 'liveTwins' }, { type: 'later', data: [] }]) {
      sockets.last.receive(message);
    }
    sockets.last.onmessage?.({ data: new ArrayBuffer(1) });

    expect(twins).toEqual([]);
    expect(statuses).toEqual(['connecting']);
    connection.ngOnDestroy();
  }));

  it('reconnects one second after a loss, keeps the old values and reports open once data arrives', fakeAsync(() => {
    connect();
    sockets.last.receive({ type: 'liveTwins', data: allTwins() });
    const first = sockets.last;

    first.drop();

    expect(statuses).toEqual(['connecting', 'open', 'lost']);
    expect(twins.length).toBe(6);
    tick(999);
    expect(sockets.created.length).toBe(1);
    tick(1);
    expect(sockets.created.length).toBe(2);
    expect(statuses[statuses.length - 1]).toBe('lost');

    sockets.last.receive({ type: 'liveTwins', data: [twin('SortingLine01', {}, 'RUNNING')] });
    expect(statuses[statuses.length - 1]).toBe('open');
    expect(twins[0].state).toBe('RUNNING');
    connection.ngOnDestroy();
  }));

  it('keeps trying every second while the backend stays away', fakeAsync(() => {
    connect();

    for (let attempt = 1; attempt <= 5; attempt++) {
      sockets.last.drop();
      tick(1000);
      expect(sockets.created.length).toBe(attempt + 1);
    }

    expect(statuses).toEqual(['connecting', 'lost']);
    connection.ngOnDestroy();
  }));

  it('treats five seconds without any message as a lost connection', fakeAsync(() => {
    connect();
    const first = sockets.last;
    first.receive({ type: 'activity', data: activity([]) });
    tick(4000);
    first.receive({ type: 'activity', data: activity([]) });
    tick(4999);
    expect(first.closed).toBeFalse();

    tick(1);

    expect(first.closed).toBeTrue();
    expect(statuses[statuses.length - 1]).toBe('lost');
    tick(1000);
    expect(sockets.created.length).toBe(2);
    // A late event of the abandoned socket changes nothing.
    first.drop();
    tick(1000);
    expect(sockets.created.length).toBe(2);
    connection.ngOnDestroy();
  }));

  it('gives up on an attempt that never answers', fakeAsync(() => {
    connect();

    tick(5000);

    expect(sockets.created[0].closed).toBeTrue();
    expect(statuses).toEqual(['connecting', 'lost']);
    connection.ngOnDestroy();
  }));

  it('closes the socket and stays closed when destroyed', fakeAsync(() => {
    connect();

    connection.ngOnDestroy();
    tick(60_000);

    expect(sockets.last.closed).toBeTrue();
    expect(sockets.created.length).toBe(1);
  }));
});
