import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { FakeSockets } from './live/fake-socket.testing';
import { SOCKET_FACTORY } from './live/live-connection.service';
import { activeRun, idleRun } from './simulation/run.testing';

describe('Application shell', () => {
  let sockets: FakeSockets;

  beforeEach(() => {
    sockets = new FakeSockets();
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        provideNoopAnimations(),
        { provide: SOCKET_FACTORY, useValue: sockets.factory }
      ]
    });
  });

  /** The shell, with what its run indicator says (undefined: there is none). */
  function shell() {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const link = () => element.querySelector<HTMLAnchorElement>('mat-toolbar a.run-indicator');
    const indicator = () => link()?.textContent?.replace(/\s+/g, ' ').trim();
    const receive = (data: unknown) => {
      sockets.latest.send('run', data);
      fixture.detectChanges();
    };
    return { fixture, link, indicator, receive };
  }

  it('shows no run indicator without a run, nor before it knows', () => {
    const { indicator, receive } = shell();
    expect(indicator()).toBeUndefined();

    receive(idleRun());

    expect(indicator()).toBeUndefined();
  });

  it('shows the active run with its progress as a link to the simulation view, until it is over', () => {
    const { indicator, link, receive } = shell();

    receive(activeRun());
    expect(indicator()).toBe('Run 3 active · 3.3 %');
    expect(link()!.getAttribute('href')).toBe('/simulation');

    receive(activeRun({ percentage: 99.99 }));
    expect(indicator()).toBe('Run 3 active · 99.9 %');

    receive(idleRun());
    expect(indicator()).toBeUndefined();
  });

  it('says that the indicator may be outdated while the connection is lost', () => {
    const { fixture, indicator, receive } = shell();
    sockets.latest.open();
    receive(activeRun());

    sockets.latest.drop();
    fixture.detectChanges();

    expect(indicator()).toBe('Run 3 active · 3.3 % · may be outdated, connection lost');
  });

  it('shows the name and one navigation entry per planned view', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('.brand')?.textContent).toContain('FT-DT');
    const links = Array.from(element.querySelectorAll('nav a'));
    expect(links.map((link) => link.textContent?.trim())).toEqual([
      'Monitoring', 'Simulation', 'Package tracking', 'Stored runs', 'Run comparison'
    ]);
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/', '/simulation', '/tracking', '/runs', '/runs/compare'
    ]);
  });
});

describe('Routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        provideNoopAnimations(),
        provideHttpClient(),
        // The views must not open a real connection or send a real request in a unit test.
        provideHttpClientTesting(),
        { provide: SOCKET_FACTORY, useValue: new FakeSockets().factory }
      ]
    });
  });

  const views: [string, string][] = [
    ['/', 'Monitoring'],
    ['/simulation', 'Simulation'],
    ['/tracking', 'Package tracking'],
    ['/runs', 'Stored runs'],
    ['/runs/compare', 'Run comparison'],
    // The run view, which says "Run" until its run has been loaded.
    ['/runs/7', 'Run'],
    ['/no-such-view', 'Page not found']
  ];

  for (const [url, heading] of views) {
    it(`shows "${heading}" at ${url}`, async () => {
      const harness = await RouterTestingHarness.create(url);

      expect(harness.routeNativeElement?.querySelector('h1')?.textContent?.trim()).toBe(heading);
    });
  }
});
