import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { LIVE_SOCKET_FACTORY } from '../core/live-data.service';
import { GlobalStats, Machine } from '../core/models';
import { FakeSocket, snapshot } from './fixtures';

export const NO_STATS: GlobalStats = { healthScore: -1, totalCo2Emissions: 0, totalEnergyConsumption: 0 };

/** Creates a component on top of the real LiveDataService with a fake socket and flushed REST snapshots. */
export function createLiveFixture<T>(component: Type<T>, options: { stats?: GlobalStats; machines?: Machine[] } = {}) {
  const socket = new FakeSocket();
  TestBed.configureTestingModule({
    imports: [component],
    providers: [
      provideRouter([]),
      provideHttpClient(),
      provideHttpClientTesting(),
      provideNoopAnimations(),
      { provide: LIVE_SOCKET_FACTORY, useValue: () => socket },
    ],
  });
  const fixture = TestBed.createComponent(component);
  const http = TestBed.inject(HttpTestingController);
  fixture.detectChanges();
  http.expectOne('/api/machines').flush(options.machines ?? snapshot());
  http.expectOne('/api/stats').flush(options.stats ?? NO_STATS);
  fixture.detectChanges();
  return { fixture, socket, root: fixture.nativeElement as HTMLElement, dialog: TestBed.inject(MatDialog) };
}

export const textOf = (el: Element | null | undefined): string => (el?.textContent ?? '').replace(/\s+/g, ' ').trim();
