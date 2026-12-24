import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { NavigationStart, provideRouter, Router } from '@angular/router';

import { AppComponent } from '../app.component';
import { routes } from '../app.routes';
import { activeRunStatus, allTwins, FakeSocket, fakeSockets } from '../live/fake-socket.testing';
import { LiveConnectionService } from '../live/live-connection.service';

const ROUTES = ['/', '/simulation', '/tracking', '/runs', '/runs/compare', '/runs/3', '/runs/1', '/no/such/view'];

describe('Notices of ended runs in the app shell', () => {
  let sockets: FakeSocket[];
  let fixture: ComponentFixture<AppComponent>;
  let router: Router;

  beforeEach(() => {
    const fake = fakeSockets();
    sockets = fake.sockets;
    TestBed.configureTestingModule({
      // Requests of the views stay unanswered.
      providers: [provideRouter(routes), provideNoopAnimations(), provideHttpClient(), provideHttpClientTesting(),
        fake.provider],
    });
    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
  });

  afterEach(() => TestBed.inject(LiveConnectionService).ngOnDestroy());

  const shell = () => fixture.nativeElement as HTMLElement;
  const notices = () => Array.from(shell().querySelectorAll<HTMLElement>('app-run-ended-notices li'));
  const words = () => notices().map((notice) => notice.querySelector('.ended')!.textContent!.trim());

  function receive(type: string, data: unknown): void {
    sockets.at(-1)!.send(type, data);
    fixture.detectChanges();
  }

  async function go(url: string): Promise<void> {
    await fixture.ngZone!.run(() => router.navigateByUrl(url));
    fixture.detectChanges();
  }

  /** Clicks the action of this name in the notice of a run. */
  async function use(run: number, name: 'Open results' | 'Dismiss'): Promise<void> {
    const notice = shell().querySelector(`app-run-ended-notices li[data-run="${run}"]`)!;
    const action = Array.from(notice.querySelectorAll<HTMLElement>('a, button'))
      .find((each) => each.textContent!.trim() === name)!;
    fixture.ngZone!.run(() => action.click());
    await fixture.whenStable();
    fixture.detectChanges();
  }

  it('offers on every route the results of a run whose end is announced, and stays on it', async () => {
    let navigations = 0;
    router.events.subscribe((event) => (navigations += event instanceof NavigationStart ? 1 : 0));
    for (const [i, url] of ROUTES.entries()) {
      await go(url);
      const run = i + 1;
      navigations = 0;

      receive('runEnded', { runId: run });
      await fixture.whenStable();

      expect(words()).withContext(url).toEqual([`Run ${run} has ended.`]);
      const open = notices()[0].querySelector('a')!;
      expect(open.textContent!.trim()).toBe('Open results');
      expect(open.getAttribute('href')).withContext(url).toBe(`/runs/${run}`);
      expect(notices()[0].querySelector('button')!.textContent!.trim()).toBe('Dismiss');
      expect(navigations).withContext(url).toBe(0);
      expect(router.url).toBe(url);
      await use(run, 'Dismiss');
    }
  });

  it('keeps a notice while the user moves between views', async () => {
    receive('runEnded', { runId: 3 });

    for (const url of ROUTES) {
      await go(url);
      expect(words()).withContext(url).toEqual(['Run 3 has ended.']);
    }
  });

  it('opens the results of that run and removes only its notice', async () => {
    await go('/tracking');
    receive('runEnded', { runId: 3 });
    receive('runEnded', { runId: 4 });
    expect(words()).toEqual(['Run 4 has ended.', 'Run 3 has ended.']);

    await use(3, 'Open results');

    expect(router.url).toBe('/runs/3');
    expect(words()).toEqual(['Run 4 has ended.']);
  });

  it('dismisses only the chosen notice, without leaving the view', async () => {
    await go('/tracking');
    receive('runEnded', { runId: 3 });
    receive('runEnded', { runId: 4 });
    receive('runEnded', { runId: 5 });

    await use(4, 'Dismiss');

    expect(words()).toEqual(['Run 5 has ended.', 'Run 3 has ended.']);
    expect(router.url).toBe('/tracking');
    await use(5, 'Dismiss');
    await use(3, 'Dismiss');
    expect(notices()).toEqual([]);
  });

  it('lists a run once, however often its end is announced', () => {
    receive('runEnded', { runId: 3 });
    receive('runEnded', { runId: 4 });
    receive('runEnded', { runId: 3 });

    expect(words()).toEqual(['Run 3 has ended.', 'Run 4 has ended.']);
  });

  it('offers nothing without the announcement of an end', () => {
    receive('liveTwins', allTwins());
    receive('run', activeRunStatus());
    receive('run', { ...activeRunStatus(), running: false });
    // A new connection that finds the last run ended.
    sockets.at(-1)!.drop();
    receive('run', { ...activeRunStatus(), running: false });

    expect(notices()).toEqual([]);
  });

  it('keeps its notices while the connection is lost', () => {
    receive('runEnded', { runId: 3 });

    sockets.at(-1)!.drop();
    fixture.detectChanges();

    expect(words()).toEqual(['Run 3 has ended.']);
  });

  it('is read out politely, takes no focus and says which run its actions are about', () => {
    const region = shell().querySelector('app-run-ended-notices .ended-runs')!;
    expect(region.getAttribute('aria-live')).toBe('polite');
    const focused = document.activeElement;

    receive('runEnded', { runId: 3 });

    expect(document.activeElement).toBe(focused);
    for (const action of Array.from(notices()[0].querySelectorAll('a, button'))) {
      const description = shell().querySelector(`#${action.getAttribute('aria-describedby')}`)!;
      expect(description.textContent!.trim()).toBe('Run 3 has ended.');
    }
  });
});
