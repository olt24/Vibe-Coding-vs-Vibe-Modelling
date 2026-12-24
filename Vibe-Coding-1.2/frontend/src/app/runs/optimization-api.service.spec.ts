import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { RequestFailure } from '../simulation/simulation-api.service';
import { OptimizationApiService } from './optimization-api.service';
import { suggestions } from './runs.testing';

describe('OptimizationApiService', () => {
  let api: OptimizationApiService;
  let backend: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    api = TestBed.inject(OptimizationApiService);
    backend = TestBed.inject(HttpTestingController);
  });

  afterEach(() => backend.verify());

  it('posts what to keep for a run and gives the answer', () => {
    const received: unknown[] = [];

    api.suggest(7, { fixG: true, fixedMachines: ['HighBay01'] }).subscribe((answer) => received.push(answer));
    const request = backend.expectOne({ method: 'POST', url: '/api/runs/7/optimize' });

    expect(request.request.body).toEqual({ fixG: true, fixedMachines: ['HighBay01'] });
    request.flush(suggestions(7));
    expect(received).toEqual([suggestions(7)]);
  });

  function failureOf(answer: (request: ReturnType<HttpTestingController['expectOne']>) => void) {
    let failure: RequestFailure | undefined;
    api.suggest(9, { fixG: false, fixedMachines: [] }).subscribe({ error: (error) => (failure = error) });
    answer(backend.expectOne('/api/runs/9/optimize'));
    return failure?.message;
  }

  it('says why a request failed', () => {
    expect(failureOf((request) => request.flush({ message: 'Run not found' }, { status: 404, statusText: 'No' })))
      .toBe('Run not found');
    expect(failureOf((request) => request.flush(null, { status: 500, statusText: 'No' })))
      .toBe('The request failed (status 500).');
    expect(failureOf((request) => request.error(new ProgressEvent('error'))))
      .toBe('The backend cannot be reached.');
  });
});
