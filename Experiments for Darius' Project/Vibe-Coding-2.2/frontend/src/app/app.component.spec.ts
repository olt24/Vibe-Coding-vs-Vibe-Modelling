import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { LIVE_SOCKET_FACTORY } from './core/live-data.service';
import { VIEWS } from './core/views';
import { FakeSocket } from './testing/fixtures';

describe('application shell', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        provideRouter(routes),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideNoopAnimations(),
        { provide: LIVE_SOCKET_FACTORY, useValue: () => new FakeSocket() },
      ],
    });
  });

  it('offers a navigation link for each of the seven views', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const hrefs = Array.from(fixture.nativeElement.querySelectorAll('nav a') as NodeListOf<HTMLAnchorElement>)
      .map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual(VIEWS.map((v) => v.path));
    expect(hrefs.length).toBe(7);
  });

  it('redirects the empty path to /monitoring', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/');
    expect(TestBed.inject(Router).url).toBe('/monitoring');
  });

  it('redirects unknown paths to /monitoring', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/nonsense/path');
    expect(TestBed.inject(Router).url).toBe('/monitoring');
  });

  it('shows only the title of the views not built yet and the title in the built views', async () => {
    const harness = await RouterTestingHarness.create();
    for (const view of VIEWS) {
      await harness.navigateByUrl(view.path);
      const shown = harness.routeNativeElement?.textContent?.trim() ?? '';
      if (['/monitoring', '/dashboard', '/monitoring/flow', '/simulation', '/simulation/comparison', '/scheduling', '/scheduling/time-planning'].includes(view.path)) {
        expect(shown).toContain(view.title);
      } else {
        expect(shown).toBe(view.title);
      }
    }
  });
});
