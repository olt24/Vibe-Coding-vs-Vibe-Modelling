/** What the specs of the run views share: the application's routes with a fake backend and live connection. */

import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { Router, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from '../app.routes';
import { PLOTLY_LOADER } from '../chart/plotly-chart.component';
import { FakeSockets } from '../live/fake-socket.testing';
import { SOCKET_FACTORY } from '../live/live-connection.service';

/** Stands for Plotly, which the tests of a view do not need: it records what it is asked to draw. */
export function fakePlotly() {
  const drawn = jasmine.createSpy('react').and.resolveTo(undefined);
  return { drawn, provider: { provide: PLOTLY_LOADER, useValue: () => Promise.resolve({ react: drawn, purge: () => {} }) } };
}

export function configureRunViews(plotly = fakePlotly()): FakeSockets {
  const sockets = new FakeSockets();
  TestBed.configureTestingModule({
    providers: [
      plotly.provider,
      provideRouter(routes, withComponentInputBinding()),
      provideNoopAnimations(),
      provideHttpClient(),
      provideHttpClientTesting(),
      { provide: SOCKET_FACTORY, useValue: sockets.factory }
    ]
  });
  return sockets;
}

/** Opens an address and helps to answer the view's requests and to read what it shows. */
export async function openView(address: string) {
  const harness = await RouterTestingHarness.create(address);
  const backend = TestBed.inject(HttpTestingController);
  const router = TestBed.inject(Router);
  const element = () => harness.routeNativeElement!;
  const clean = (node: Element | null | undefined) => node?.textContent?.replace(/\s+/g, ' ').trim();
  const text = (selector: string) => clean(element().querySelector(selector));
  const texts = (selector: string) => Array.from(element().querySelectorAll(selector)).map(clean);
  const render = () => harness.detectChanges();
  /** Answers the one request under way to this URL; requests that newer ones replaced do not count. */
  const answer = (url: string, body: unknown, status = 200) => {
    const open = backend.match(url).filter((request) => !request.cancelled);
    expect(open.length).withContext('requests to ' + url).toBe(1);
    open[0].flush(body as object, { status, statusText: status === 200 ? 'OK' : 'No' });
    render();
  };
  return { harness, backend, router, element, text, texts, render, answer };
}
