import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { discardPeriodicTasks, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { Observable, of, Subject, throwError } from 'rxjs';

import { activeRunStatus, allTwins, FakeSocket, fakeSockets, NO_RUN } from '../live/fake-socket.testing';
import { LiveConnectionService } from '../live/live-connection.service';
import { Loaded, RunChanges } from './run-changes.service';
import { RunsApiService } from './runs-api.service';

describe('RunChanges and RunsApiService', () => {
  let sockets: FakeSocket[];

  beforeEach(() => {
    const fake = fakeSockets();
    sockets = fake.sockets;
    TestBed.configureTestingModule({ providers: [fake.provider, provideHttpClient(), provideHttpClientTesting()] });
  });

  function stop(): void {
    TestBed.inject(LiveConnectionService).ngOnDestroy();
    discardPeriodicTasks();
  }

  const send = (type: string, data: unknown) => sockets.at(-1)!.send(type, data);

  it('asks for pages, the recent runs and one run', fakeAsync(() => {
    const api = TestBed.inject(RunsApiService);
    const http = TestBed.inject(HttpTestingController);

    api.list(3).subscribe();
    api.recent().subscribe();
    api.get('12').subscribe();
    api.get('a/b?c').subscribe();

    for (const url of ['/api/runs?page=3&size=50', '/api/runs/recent', '/api/runs/12', '/api/runs/a%2Fb%3Fc']) {
      expect(http.expectOne(url).request.method).withContext(url).toBe('GET');
    }
    http.verify();
    stop();
  }));

  it('emits at once and when runs start and end, but not as they go on', fakeAsync(() => {
    const changes = TestBed.inject(RunChanges);
    let count = 0;
    const subscription = changes.changes$.subscribe(() => count++);
    const expectAfter = (expected: number, what: string, action?: () => void) => {
      action?.();
      expect(count).withContext(what).toBe(expected);
    };

    expectAfter(1, 'at once');
    expectAfter(1, 'no run', () => send('run', NO_RUN));
    expectAfter(2, 'connected', () => send('liveTwins', allTwins()));
    expectAfter(3, 'a run starts', () => send('run', activeRunStatus()));
    expectAfter(3, 'it goes on', () => {
      send('run', activeRunStatus({ percentDone: 60 }));
      send('liveTwins', allTwins());
    });
    expectAfter(4, 'it is no longer active', () => send('run', { ...activeRunStatus(), running: false }));
    expectAfter(5, 'its end is stored', () => send('runEnded', { runId: 3 }));
    // A run that began and ended between two messages.
    expectAfter(6, 'a short run', () => send('runEnded', { runId: 4 }));
    subscription.unsubscribe();
    stop();
  }));

  it('emits once more when the connection is there again, not when it is lost', fakeAsync(() => {
    let count = 0;
    const subscription = TestBed.inject(RunChanges).changes$.subscribe(() => count++);
    send('liveTwins', allTwins());
    count = 0;

    sockets[0].drop();
    expect(count).withContext('lost').toBe(0);
    tick(1000);
    send('run', NO_RUN);
    send('liveTwins', allTwins());

    expect(count).toBe(1);
    subscription.unsubscribe();
    stop();
  }));

  it('starts with the run that is active, and does not repeat for one already connected', fakeAsync(() => {
    TestBed.inject(LiveConnectionService);
    send('run', activeRunStatus());
    send('liveTwins', allTwins());
    let count = 0;

    const subscription = TestBed.inject(RunChanges).changes$.subscribe(() => count++);

    expect(count).toBe(1);
    subscription.unsubscribe();
    stop();
  }));

  it('loads after each change, keeps what it has when loading fails, and notes what is not there', fakeAsync(() => {
    const answers: Observable<string>[] = [
      of('first'),
      throwError(() => new HttpErrorResponse({ status: 500 })),
      of('third'),
      throwError(() => new HttpErrorResponse({ status: 404 })),
    ];
    const again = new Subject<void>();
    const seen: Loaded<string>[] = [];

    const subscription = TestBed.inject(RunChanges).load(() => answers.shift()!, again)
      .subscribe((loaded) => seen.push(loaded));
    send('runEnded', { runId: 1 });
    again.next();
    send('runEnded', { runId: 2 });

    expect(seen).toEqual([
      { data: 'first', failed: false, notFound: false },
      { data: 'first', failed: true, notFound: false },
      { data: 'third', failed: false, notFound: false },
      { failed: false, notFound: true },
    ]);
    subscription.unsubscribe();
    stop();
  }));

  it('lets a newer load replace one still under way', fakeAsync(() => {
    const first = new Subject<string>();
    const second = new Subject<string>();
    const requests = [first, second];
    const seen: (string | undefined)[] = [];
    const subscription = TestBed.inject(RunChanges).load(() => requests.shift()!, new Subject())
      .subscribe((loaded) => seen.push(loaded.data));

    send('runEnded', { runId: 1 });
    second.next('newer');
    first.next('older, arriving late');

    expect(seen).toEqual(['newer']);
    subscription.unsubscribe();
    stop();
  }));
});
