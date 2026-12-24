import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { ComponentFixture, discardPeriodicTasks, fakeAsync, flush, TestBed, tick } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { Router, provideRouter } from '@angular/router';

import { AppComponent } from '../app.component';
import { FakeSockets } from '../live/fake-socket.spec';
import { LiveConnection, SOCKET_FACTORY } from '../live/live-connection.service';
import { NO_RUN, runStatus } from '../simulation/run-status.spec';

/** Stands for every view: the offers belong to the shell and must not depend on any of them. */
@Component({ standalone: true, template: '<h1>A view</h1>' })
class ViewStandInComponent {}

describe('the offer of a run\'s results when it ends', () => {
  let sockets: FakeSockets;
  let fixture: ComponentFixture<AppComponent>;
  let element: HTMLElement;
  let router: Router;

  beforeEach(() => {
    sockets = new FakeSockets();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: '', component: ViewStandInComponent },
          { path: 'simulation', component: ViewStandInComponent },
          { path: 'tracking', component: ViewStandInComponent },
          { path: 'runs', component: ViewStandInComponent },
          { path: 'runs/:id', component: ViewStandInComponent },
          { path: '**', component: ViewStandInComponent },
        ]),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideNoopAnimations(),
        { provide: SOCKET_FACTORY, useValue: sockets.factory },
      ],
    });
    router = TestBed.inject(Router);
  });

  function update(): void {
    tick();
    fixture.detectChanges();
  }

  /** Must run inside fakeAsync. */
  function open(url = '/'): void {
    fixture = TestBed.createComponent(AppComponent);
    element = fixture.nativeElement;
    router.navigateByUrl(url);
    update();
  }

  function go(url: string): void {
    router.navigateByUrl(url);
    update();
  }

  function close(): void {
    fixture.destroy();
    TestBed.inject(LiveConnection).ngOnDestroy();
    flush();
    discardPeriodicTasks();
  }

  function receive(type: string, data: unknown): void {
    sockets.last.receive({ type, data });
    update();
  }

  const runEnded = (runId: number) => receive('runEnded', { runId });
  const notices = () => Array.from(element.querySelectorAll<HTMLElement>('app-run-end-offers li'));
  const offered = () => notices().map((notice) => notice.getAttribute('data-run'));
  const clean = (node: Element) => node.textContent!.replace(/\s+/g, ' ').trim();
  const notice = (runId: number) => element.querySelector<HTMLElement>(`app-run-end-offers li[data-run="${runId}"]`)!;

  function click(runId: number, action: 'open' | 'dismiss'): void {
    notice(runId).querySelector<HTMLElement>(`.${action}`)!.click();
    update();
  }

  it('is not there before a run ends, and its status region is', fakeAsync(() => {
    open();

    expect(offered()).toEqual([]);
    expect(element.querySelector('app-run-end-offers [role="status"]')).not.toBeNull();
    close();
  }));

  /** The message that says so is `runEnded`; a status, also of an ended run, is not it. */
  it('follows from the runEnded message and from nothing else', fakeAsync(() => {
    open();

    receive('run', NO_RUN);
    receive('run', runStatus({ runId: 3 }));
    receive('run', runStatus({ runId: 3, running: false }));
    expect(offered()).toEqual([]);

    runEnded(3);
    expect(offered()).toEqual(['3']);
    close();
  }));

  for (const url of ['/', '/simulation', '/tracking', '/runs', '/runs/9', '/no/such/view']) {
    it(`appears on ${url}, names the run, links to its results and navigates nowhere`, fakeAsync(() => {
      open(url);

      runEnded(12);

      expect(clean(notice(12))).toContain('Run 12 has ended.');
      const link = notice(12).querySelector<HTMLAnchorElement>('a.open')!;
      expect(link.getAttribute('href')).toBe('/runs/12');
      expect(clean(link)).toBe('Open results');
      expect(router.url).toBe(url);
      tick(60_000);
      expect(router.url).toBe(url);
      close();
    }));
  }

  it('stays while time passes, views change, the run is opened another way and runs start', fakeAsync(() => {
    open();
    runEnded(4);

    tick(60 * 60 * 1000);
    update();
    expect(offered()).withContext('after an hour').toEqual(['4']);
    for (const url of ['/simulation', '/runs', '/runs/4', '/']) {
      go(url);
      expect(offered()).withContext(url).toEqual(['4']);
    }
    receive('run', runStatus({ runId: 5 }));
    sockets.last.drop();
    update();
    tick(1000);
    update();
    expect(offered()).withContext('a new run and a lost connection').toEqual(['4']);
    close();
  }));

  it('gives each run that ends its own notice, the later one first', fakeAsync(() => {
    open();

    runEnded(4);
    runEnded(5);
    runEnded(6);
    runEnded(5);

    expect(offered()).toEqual(['6', '5', '4']);
    close();
  }));

  it('opens the results of its own run when taken, and leaves the other notices', fakeAsync(() => {
    open('/tracking');
    runEnded(4);
    runEnded(5);
    runEnded(6);

    click(5, 'open');

    expect(router.url).toBe('/runs/5');
    expect(offered()).toEqual(['6', '4']);
    click(4, 'open');
    expect(router.url).toBe('/runs/4');
    expect(offered()).toEqual(['6']);
    close();
  }));

  it('removes only the dismissed notice and stays on the view', fakeAsync(() => {
    open('/simulation');
    runEnded(4);
    runEnded(5);

    click(4, 'dismiss');

    expect(offered()).toEqual(['5']);
    expect(router.url).toBe('/simulation');
    click(5, 'dismiss');
    expect(offered()).toEqual([]);
    // A later end is offered again.
    runEnded(6);
    expect(offered()).toEqual(['6']);
    close();
  }));

  it('names the run in the labels of its two actions', fakeAsync(() => {
    open();

    runEnded(7);

    expect(notice(7).querySelector('.open')!.getAttribute('aria-label')).toBe('Open results of run 7');
    expect(notice(7).querySelector('.dismiss')!.getAttribute('aria-label')).toBe('Dismiss the notice of run 7');
    close();
  }));
});
