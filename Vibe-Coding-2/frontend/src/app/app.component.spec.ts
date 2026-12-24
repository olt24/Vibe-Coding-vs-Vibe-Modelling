import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { activeRunStatus, allTwins, FakeSocket, fakeSockets } from './live/fake-socket.testing';
import { LiveConnectionService } from './live/live-connection.service';

describe('App shell and routes', () => {
  let sockets: FakeSocket[];

  beforeEach(() => {
    const fake = fakeSockets();
    sockets = fake.sockets;
    TestBed.configureTestingModule({
      // The shell connects to the backend. Requests of the views stay unanswered.
      providers: [provideRouter(routes), provideNoopAnimations(), provideHttpClient(), provideHttpClientTesting(),
        fake.provider],
    });
  });

  /** The service holds a real timer, which must not outlive its test. */
  afterEach(() => TestBed.inject(LiveConnectionService).ngOnDestroy());

  it('shows the application name and navigation to the start page', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const shell: HTMLElement = fixture.nativeElement;

    expect(shell.querySelector('mat-toolbar')?.textContent).toContain('FT-DT');
    const links = Array.from(shell.querySelectorAll('nav a'));
    expect(links.map((link) => link.textContent?.trim())).toEqual(['Monitoring', 'Simulation', 'Tracking', 'Runs']);
    expect(links.map((link) => link.getAttribute('href'))).toEqual(['/', '/simulation', '/tracking', '/runs']);
  });

  describe('run indicator', () => {
    let fixture: ComponentFixture<AppComponent>;

    beforeEach(() => {
      fixture = TestBed.createComponent(AppComponent);
      fixture.detectChanges();
    });

    function receive(type: string, data: unknown): void {
      sockets.at(-1)!.send(type, data);
      fixture.detectChanges();
    }

    const indicator = () => fixture.nativeElement.querySelector('.run-indicator') as HTMLAnchorElement | null;
    const announced = () => fixture.nativeElement.querySelector('[aria-live]').textContent.trim();
    const words = () => indicator()?.textContent?.replace(/\s+/g, ' ').trim();

    it('is absent without a run', () => {
      expect(indicator()).toBeNull();

      receive('run', { ...activeRunStatus(), running: false });

      expect(indicator()).toBeNull();
      expect(announced()).toBe('');
    });

    it('shows on every route that a run is active, and links to the simulation view', async () => {
      receive('run', activeRunStatus({ percentDone: 42.9 }));

      for (const url of ['/', '/simulation', '/tracking', '/runs', '/runs/compare', '/runs/1', '/no/such/view']) {
        await fixture.ngZone!.run(() => TestBed.inject(Router).navigateByUrl(url));
        fixture.detectChanges();
        expect(words()).withContext(url).toBe('Run 3 active · 42 %');
        expect(indicator()!.getAttribute('href')).withContext(url).toBe('/simulation');
      }
      expect(announced()).toBe('Run 3 is active');
    });

    it('follows the run and goes when it ends', () => {
      receive('run', activeRunStatus());
      receive('run', activeRunStatus({ percentDone: 99.99 }));
      expect(words()).toBe('Run 3 active · 99 %');

      receive('run', { ...activeRunStatus(), running: false });

      expect(indicator()).toBeNull();
      expect(announced()).toBe('');
    });

    it('is not taken from the news that some run has ended', () => {
      receive('run', activeRunStatus({ runId: 4 }));

      receive('runEnded', { runId: 3 });

      expect(words()).toBe('Run 4 active · 42 %');
    });

    it('is marked as possibly out of date while the connection is lost', () => {
      receive('liveTwins', allTwins());
      receive('run', activeRunStatus());

      sockets.at(-1)!.drop();
      fixture.detectChanges();

      expect(words()).toBe('Run 3 active · 42 % (may be out of date)');
      expect(indicator()!.classList).toContain('stale');
    });
  });

  it('shows the monitoring view at /', async () => {
    const harness = await RouterTestingHarness.create('/');

    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe('Island 1 monitoring');
  });

  it('shows the simulation view at /simulation', async () => {
    const harness = await RouterTestingHarness.create('/simulation');

    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe('Simulation');
  });

  it('shows the tracking view at /tracking', async () => {
    const harness = await RouterTestingHarness.create('/tracking');

    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe('Package tracking');
  });

  it('shows the run list, the comparison and a run at their addresses', async () => {
    const harness = await RouterTestingHarness.create();
    for (const [url, heading] of [['/runs', 'Stored runs'], ['/runs/compare', 'The latest runs compared'],
      ['/runs/7', 'Run']]) {
      await harness.navigateByUrl(url);

      expect(harness.routeNativeElement?.querySelector('h1')?.textContent?.trim()).withContext(url).toBe(heading);
    }
  });

  it('shows "page not found" with a link to the start page for an unknown route', async () => {
    const harness = await RouterTestingHarness.create('/no/such/view');
    const page = harness.routeNativeElement;

    expect(TestBed.inject(Router).url).toBe('/no/such/view');
    expect(page?.querySelector('h1')?.textContent).toBe('Page not found');
    expect(page?.querySelector('a')?.getAttribute('href')).toBe('/');
  });
});
