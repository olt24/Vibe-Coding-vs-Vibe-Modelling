import { Location } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from './app.routes';
import { FakeSocket } from './core/testing';

describe('routes', () => {
  const views: [string, string][] = [
    ['/dashboard', 'Dashboard'],
    ['/monitoring', 'Monitoring overview'],
    ['/monitoring/flow', 'Machine flow'],
    ['/simulation', 'Simulation overview'],
    ['/simulation/comparison', 'Simulation comparison'],
    ['/scheduling', 'Scheduling overview'],
    ['/scheduling/time-planning', 'Time planning']
  ];

  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideRouter(routes), new FakeSocket().providers(), provideNoopAnimations()]
  }));

  async function open(url: string): Promise<{ path: string; title: string | undefined }> {
    const harness = await RouterTestingHarness.create(url);
    return {
      path: TestBed.inject(Location).path(),
      title: harness.routeNativeElement?.querySelector('h1')?.textContent?.trim()
    };
  }

  for (const [path, title] of views) {
    it(`shows "${title}" at ${path}`, async () => {
      expect(await open(path)).toEqual({ path, title });
    });
  }

  it('opens on the monitoring overview', async () => {
    expect(await open('/')).toEqual({ path: '/monitoring', title: 'Monitoring overview' });
  });

  it('leads unknown paths to the monitoring overview', async () => {
    expect(await open('/no/such/view')).toEqual({ path: '/monitoring', title: 'Monitoring overview' });
  });
});
