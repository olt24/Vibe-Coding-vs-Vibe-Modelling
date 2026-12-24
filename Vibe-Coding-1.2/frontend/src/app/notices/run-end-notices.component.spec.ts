import { ViewportScroller } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { Router, provideRouter, withComponentInputBinding } from '@angular/router';

import { AppComponent } from '../app.component';
import { routes } from '../app.routes';
import { FakeSockets } from '../live/fake-socket.testing';
import { SOCKET_FACTORY } from '../live/live-connection.service';
import { activeRun, idleRun } from '../simulation/run.testing';

/** The notices as the application shell holds them, with the real routes. */
describe('Offer at the end of a run', () => {
  let sockets: FakeSockets;

  beforeEach(() => {
    sockets = new FakeSockets();
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        provideNoopAnimations(),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: SOCKET_FACTORY, useValue: sockets.factory }
      ]
    });
  });

  function shell() {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const router = TestBed.inject(Router);
    const backend = TestBed.inject(HttpTestingController);
    const clean = (node: Element | null) => node?.textContent?.replace(/\s+/g, ' ').trim();
    const notices = () => Array.from(element.querySelectorAll('app-run-end-notices li'))
      .map((notice) => clean(notice.querySelector('.text')));
    const end = (runId: unknown) => {
      sockets.latest.send('runEnded', { runId });
      fixture.detectChanges();
    };
    const click = (selector: string, init: MouseEventInit = {}) => {
      const target = element.querySelector<HTMLElement>(selector)!;
      const event = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0, ...init });
      // Only to keep the test page where it is: what the component did with the click is read first.
      let prevented = false;
      const guard = (seen: Event) => {
        prevented = seen.defaultPrevented;
        seen.preventDefault();
      };
      document.addEventListener('click', guard);
      target.dispatchEvent(event);
      document.removeEventListener('click', guard);
      fixture.detectChanges();
      return prevented;
    };
    const settle = async () => {
      await fixture.whenStable();
      fixture.detectChanges();
    };
    return { fixture, element, router, backend, notices, end, click, settle };
  }

  it('shows nothing, and takes no room, while no run has ended', () => {
    const { element, notices } = shell();

    expect(notices()).toEqual([]);
    expect(element.querySelector('app-run-end-notices ul')).toBeNull();
    expect(element.querySelector<HTMLElement>('app-run-end-notices')!.offsetHeight).toBe(0);
    // The region a screen reader listens to is there before the first notice.
    expect(element.querySelector('app-run-end-notices [role="status"]')).not.toBeNull();
  });

  it('offers the results of a run that has ended, after the view in the page', () => {
    const { element, notices, end } = shell();

    end(7);

    expect(notices()).toEqual(['Run 7 has ended.']);
    const link = element.querySelector<HTMLAnchorElement>('app-run-end-notices a.open')!;
    expect(link.textContent!.trim()).toBe('Open results');
    expect(link.getAttribute('href')).toBe('/runs/7');
    expect(link.getAttribute('aria-label')).toBe('Open results of run 7');
    expect(element.querySelector('button.dismiss')!.getAttribute('aria-label'))
      .toBe('Dismiss the notice about run 7');
    expect(element.querySelector('main')!.compareDocumentPosition(element.querySelector('app-run-end-notices')!))
      .toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });

  it('does not offer a run merely because a run status says none is active', () => {
    const { notices } = shell();

    sockets.latest.send('run', activeRun({ runId: 7 }));
    sockets.latest.send('run', idleRun());

    expect(notices()).toEqual([]);
  });

  it('neither changes the view nor takes the focus by itself', async () => {
    const { element, router, end, settle } = shell();
    await router.navigateByUrl('/simulation');
    await settle();
    const input = element.querySelector<HTMLInputElement>('main input')!;
    input.focus();
    input.value = '12';
    input.dispatchEvent(new Event('input'));
    const navigate = spyOn(router, 'navigate').and.callThrough();
    const byUrl = spyOn(router, 'navigateByUrl').and.callThrough();

    end(7);
    await settle();

    expect(router.url).toBe('/simulation');
    expect(navigate).not.toHaveBeenCalled();
    expect(byUrl).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(input);
    expect(input.value).toBe('12');
  });

  it('keeps one offer for each ended run, the latest first, and none twice', () => {
    const { notices, end } = shell();

    end(7);
    end(8);
    end(7);

    expect(notices()).toEqual(['Run 8 has ended.', 'Run 7 has ended.']);
  });

  it('stays while the user moves through the views', async () => {
    const { router, notices, end, settle } = shell();
    end(7);

    for (const url of ['/', '/simulation', '/tracking', '/runs', '/runs/compare', '/runs/7', '/nowhere']) {
      await router.navigateByUrl(url);
      await settle();
      expect(notices()).withContext(url).toEqual(['Run 7 has ended.']);
    }
  });

  it('removes only the offer that is dismissed, without going anywhere', () => {
    const { router, notices, end, click } = shell();
    const navigate = spyOn(router, 'navigate').and.callThrough();
    end(7);
    end(8);
    end(9);

    click('li[data-run="8"] button.dismiss');

    expect(notices()).toEqual(['Run 9 has ended.', 'Run 7 has ended.']);
    expect(navigate).not.toHaveBeenCalled();
  });

  it('may offer a run again that was dismissed, should it be reported again', () => {
    const { notices, end, click } = shell();
    end(7);
    click('button.dismiss');

    end(7);

    expect(notices()).toEqual(['Run 7 has ended.']);
  });

  it('opens the results of the chosen run, removes its offer alone and scrolls to the top', async () => {
    const { element, router, backend, notices, end, click, settle } = shell();
    await router.navigateByUrl('/tracking');
    const scroll = spyOn(TestBed.inject(ViewportScroller), 'scrollToPosition');
    end(7);
    end(8);

    const handled = click('li[data-run="7"] a.open');
    await settle();

    expect(handled).toBeTrue();
    expect(router.url).toBe('/runs/7');
    backend.expectOne('/api/runs/7');
    expect(notices()).toEqual(['Run 8 has ended.']);
    expect(scroll).toHaveBeenCalledOnceWith([0, 0]);
    expect(element.querySelector('main h1')).not.toBeNull();
  });

  it('takes the offer away also on the page of that very run', async () => {
    const { router, notices, end, click, settle } = shell();
    await router.navigateByUrl('/runs/7');
    end(7);

    click('a.open');
    await settle();

    expect(router.url).toBe('/runs/7');
    expect(notices()).toEqual([]);
  });

  for (const key of ['ctrlKey', 'metaKey', 'shiftKey'] as const) {
    it(`leaves a click with ${key} to the browser, and takes the offer away`, async () => {
      const { router, notices, end, click, settle } = shell();
      await router.navigateByUrl('/tracking');
      end(7);

      const handled = click('a.open', { [key]: true });
      await settle();

      expect(handled).toBeFalse();
      expect(router.url).toBe('/tracking');
      expect(notices()).toEqual([]);
    });
  }
});
