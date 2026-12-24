import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { FakeSockets } from './live/fake-socket.spec';
import { LiveConnection, SOCKET_FACTORY } from './live/live-connection.service';
import { NO_RUN, runStatus } from './simulation/run-status.spec';

describe('AppComponent', () => {
  let sockets: FakeSockets;

  beforeEach(() => {
    sockets = new FakeSockets();
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        provideHttpClient(),
        // The views opened by the routes ask the backend: nothing goes over the network.
        provideHttpClientTesting(),
        provideNoopAnimations(),
        { provide: SOCKET_FACTORY, useValue: sockets.factory },
      ],
    });
  });

  afterEach(() => TestBed.inject(LiveConnection).ngOnDestroy());

  /** The shell, with a way to let a message arrive. */
  function shell() {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const receive = (data: unknown) => {
      sockets.last.receive({ type: 'run', data });
      fixture.detectChanges();
    };
    const indicator = () => element.querySelector<HTMLAnchorElement>('.run-indicator');
    const words = () => indicator()?.textContent?.replace(/\s+/g, ' ').trim();
    const announcement = () => element.querySelector('[role="status"]')?.textContent?.trim();
    return { fixture, element, receive, indicator, words, announcement };
  }

  it('links to the monitoring, simulation, tracking and runs views', () => {
    const { element } = shell();

    expect(Array.from(element.querySelectorAll('nav a')).map((a) => a.getAttribute('href'))).toEqual([
      '/',
      '/simulation',
      '/tracking',
      '/runs',
    ]);
  });

  it('shows no sign of a run while none is active', () => {
    const { receive, indicator, announcement } = shell();
    expect(indicator()).toBeNull();

    receive(NO_RUN);

    expect(indicator()).toBeNull();
    expect(announcement()).toBe('');
  });

  it('shows an active run with its progress, as a link to the simulation view', () => {
    const { receive, indicator, words, announcement } = shell();

    receive(runStatus());

    expect(words()).toBe('Run 3 active · 33.3 %');
    expect(indicator()!.getAttribute('href')).toBe('/simulation');
    expect(announcement()).toBe('A simulation run is active');
    const same = indicator();
    receive(runStatus({ percentageDone: 66.66 }));
    expect(words()).toBe('Run 3 active · 66.6 %');
    expect(indicator()).toBe(same);
    expect(announcement()).toBe('A simulation run is active');
  });

  it('removes it when the run ends', () => {
    const { receive, indicator, announcement } = shell();
    receive(runStatus());

    receive(runStatus({ running: false, percentageDone: 100 }));

    expect(indicator()).toBeNull();
    expect(announcement()).toBe('');
  });

  it('marks it as possibly out of date while the connection is lost', () => {
    const { fixture, receive, indicator, words } = shell();
    receive(runStatus());

    sockets.last.drop();
    fixture.detectChanges();

    expect(indicator()!.classList).toContain('stale');
    expect(words()).toBe('Run 3 active · 33.3 % (connection lost)');
  });

  for (const [url, heading] of [
    ['/runs', 'Runs'],
    ['/runs/compare', 'The latest runs compared'],
  ]) {
    it(`shows its own view at ${url}`, async () => {
      const harness = await RouterTestingHarness.create(url);

      expect(harness.routeNativeElement?.querySelector('h1')?.textContent?.trim()).toBe(heading);
      expect(TestBed.inject(Router).url).toBe(url);
    });
  }

  it('shows the view of one run at /runs/:id', async () => {
    const harness = await RouterTestingHarness.create('/runs/42');

    expect(harness.routeNativeElement?.tagName.toLowerCase()).toBe('app-run-view');
    expect(TestBed.inject(Router).url).toBe('/runs/42');
  });

  it('shows the tracking view at /tracking', async () => {
    const harness = await RouterTestingHarness.create('/tracking');

    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe('Package tracking');
    expect(TestBed.inject(Router).url).toBe('/tracking');
  });

  it('shows the simulation view at /simulation', async () => {
    const harness = await RouterTestingHarness.create('/simulation');

    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe('Simulation');
    expect(TestBed.inject(Router).url).toBe('/simulation');
  });

  it('shows the shell with a navigation link to the start page', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('mat-toolbar .title')?.textContent).toContain('FT-DT');
    expect(element.querySelector('nav a')?.getAttribute('href')).toBe('/');
  });

  for (const url of ['/', '/no/such/view']) {
    it(`shows the monitoring view at ${url} and keeps the address`, async () => {
      const harness = await RouterTestingHarness.create(url);

      expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe('Live twins');
      expect(TestBed.inject(Router).url).toBe(url);
    });
  }
});
