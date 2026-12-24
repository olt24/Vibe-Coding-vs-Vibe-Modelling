import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideIsoDateAdapter } from './shared/iso-date-adapter';
import { NEVER } from 'rxjs';
import { SOCKET_FACTORY } from './core/live-data.service';
import { Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideRouter } from '@angular/router';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { routes } from './app.routes';
import { NAV_ENTRIES } from './shared/nav.component';
import { AppComponent } from './app.component';

describe('routing', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        provideNoopAnimations(),
        provideIsoDateAdapter(),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: SOCKET_FACTORY, useValue: () => NEVER },
      ],
    });
  });

  it('offers a navigation entry for each of the seven views', () => {
    expect(NAV_ENTRIES.map((e) => e.path)).toEqual([
      '/dashboard', '/monitoring', '/monitoring/flow', '/simulation',
      '/simulation/comparison', '/scheduling', '/scheduling/time-planning',
    ]);
  });

  it('redirects empty and unknown paths to /monitoring', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/');
    expect(TestBed.inject(Router).url).toBe('/monitoring');
    await harness.navigateByUrl('/nowhere/at/all');
    expect(TestBed.inject(Router).url).toBe('/monitoring');
  });

  it('marks exactly the entry of the shown view, also on sub-views', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    const router = TestBed.inject(Router);
    for (const e of NAV_ENTRIES) {
      await router.navigateByUrl(e.path);
      fixture.detectChanges();
      await fixture.whenStable();
      fixture.detectChanges();
      const marked = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('nav a.active')).map((a) =>
        a.getAttribute('data-testid'),
      );
      expect(marked).withContext(e.path).toEqual(['nav-' + e.id]);
    }
  });

  it('shows a title for every nav entry', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    const router = TestBed.inject(Router);
    for (const e of NAV_ENTRIES) {
      await router.navigateByUrl(e.path);
      fixture.detectChanges();
      await fixture.whenStable();
      expect(fixture.nativeElement.querySelector('[data-testid="view-title"]')).not.toBeNull();
      expect(fixture.nativeElement.querySelectorAll('app-nav a').length).toBe(7);
    }
  });
});
