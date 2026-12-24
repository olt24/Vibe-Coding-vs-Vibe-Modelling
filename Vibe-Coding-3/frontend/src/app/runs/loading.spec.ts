import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { Subject } from 'rxjs';

import { FakeSockets } from '../live/fake-socket.spec';
import { LiveConnection, SOCKET_FACTORY } from '../live/live-connection.service';
import { NO_RUN, runStatus } from '../simulation/run-status.spec';
import { Loaded, loading, reasonsToLoad } from './loading';

describe('loading stored runs', () => {
  let sockets: FakeSockets;
  let connection: LiveConnection;

  /** Must run inside fakeAsync. */
  function connect(): void {
    sockets = new FakeSockets();
    TestBed.configureTestingModule({ providers: [{ provide: SOCKET_FACTORY, useValue: sockets.factory }] });
    connection = TestBed.inject(LiveConnection);
  }

  const run = (data: unknown) => sockets.last.receive({ type: 'run', data });

  it('loads at once, and again when a run starts or ends, not while it goes on', fakeAsync(() => {
    connect();
    run(NO_RUN);
    let reasons = 0;
    const subscription = reasonsToLoad(connection).subscribe(() => reasons++);
    expect(reasons).toBe(1);

    run(NO_RUN);
    expect(reasons).withContext('nothing new').toBe(1);
    run(runStatus({ runId: 4 }));
    expect(reasons).withContext('a run starts').toBe(2);
    run(runStatus({ runId: 4, generatedPackages: 50 }));
    expect(reasons).withContext('it goes on').toBe(2);
    run(runStatus({ runId: 4, running: false }));
    expect(reasons).withContext('it ends').toBe(3);
    // A run too short to be seen while active: only its end arrives.
    run(runStatus({ runId: 5, running: false }));
    expect(reasons).withContext('a short run').toBe(4);
    subscription.unsubscribe();
    connection.ngOnDestroy();
  }));

  it('does not load twice for the status that is already known', fakeAsync(() => {
    connect();
    run(runStatus());
    let reasons = 0;

    reasonsToLoad(connection).subscribe(() => reasons++);
    run(runStatus());

    expect(reasons).toBe(1);
    connection.ngOnDestroy();
  }));

  it('loads once more when the first status arrives after it began, as a run may have ended in between', fakeAsync(() => {
    connect();
    let reasons = 0;
    const subscription = reasonsToLoad(connection).subscribe(() => reasons++);
    expect(reasons).toBe(1);

    run(NO_RUN);
    expect(reasons).toBe(2);
    run(NO_RUN);
    expect(reasons).toBe(2);
    subscription.unsubscribe();
    connection.ngOnDestroy();
  }));

  it('loads again when a lost connection returns', fakeAsync(() => {
    connect();
    run(NO_RUN);
    let reasons = 0;
    reasonsToLoad(connection).subscribe(() => reasons++);

    sockets.last.drop();
    expect(reasons).toBe(1);
    tick(1000);
    run(NO_RUN);

    expect(reasons).toBe(2);
    connection.ngOnDestroy();
  }));

  it('keeps what it loaded while loading again and after a failure, and drops overtaken answers', () => {
    const reasons = new Subject<null>();
    const answers: Subject<string>[] = [];
    const seen: Loaded<string>[] = [];
    loading(reasons, () => {
      answers.push(new Subject<string>());
      return answers[answers.length - 1];
    }).subscribe((loaded) => seen.push(loaded));
    const latest = () => seen[seen.length - 1];
    expect(latest()).toEqual({ data: null, failure: null });

    reasons.next(null);
    reasons.next(null);
    answers[0].next('overtaken');
    expect(latest()).toEqual({ data: null, failure: null });
    answers[1].next('first');
    expect(latest()).toEqual({ data: 'first', failure: null });

    reasons.next(null);
    expect(latest().data).withContext('while loading').toBe('first');
    answers[2].error(new Error('broken'));
    expect(latest()).toEqual({ data: 'first', failure: 'The request failed.' });

    // A failure does not end the loading.
    reasons.next(null);
    answers[3].next('second');
    expect(latest()).toEqual({ data: 'second', failure: null });
  });
});
