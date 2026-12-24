import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { LoadFailure, RunsApiService } from './runs-api.service';
import { recentRun, runDetails, runPage, runSummary } from './runs.testing';

describe('RunsApiService', () => {
  let api: RunsApiService;
  let backend: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    api = TestBed.inject(RunsApiService);
    backend = TestBed.inject(HttpTestingController);
  });

  afterEach(() => backend.verify());

  it('asks for a page of 50 runs, the recent runs and one run', () => {
    const received: unknown[] = [];
    api.page(2).subscribe((data) => received.push(data));
    api.recent().subscribe((data) => received.push(data));
    api.run('7').subscribe((data) => received.push(data));

    const page = runPage([runSummary(1)]);
    backend.expectOne({ method: 'GET', url: '/api/runs?page=2&size=50' }).flush(page);
    backend.expectOne({ method: 'GET', url: '/api/runs/recent' }).flush([recentRun(1)]);
    backend.expectOne({ method: 'GET', url: '/api/runs/7' }).flush(runDetails(7));

    expect(received).toEqual([page, [recentRun(1)], runDetails(7)]);
  });

  it('keeps whatever stands in the address from reaching another request', () => {
    for (const [id, url] of [['a b', '/api/runs/a%20b'], ['../simulation', '/api/runs/..%2Fsimulation'],
      ['1?x=2', '/api/runs/1%3Fx%3D2']]) {
      api.run(id).subscribe({ error: () => {} });
      backend.expectOne(url).flush({ message: 'Run not found' }, { status: 404, statusText: 'Not Found' });
    }
  });

  function failureOf(answer: (request: ReturnType<HttpTestingController['expectOne']>) => void) {
    let failure: LoadFailure | undefined;
    api.run('9').subscribe({ error: (error) => (failure = error) });
    answer(backend.expectOne('/api/runs/9'));
    return failure;
  }

  it('says whether there is nothing at the address, and why else a request failed', () => {
    expect(failureOf((request) => request.flush({ message: 'Run not found' }, { status: 404, statusText: 'No' })))
      .toEqual({ message: 'Run not found', notFound: true });
    expect(failureOf((request) =>
      request.flush({ message: 'The runs could not be read.' }, { status: 500, statusText: 'No' })))
      .toEqual({ message: 'The runs could not be read.', notFound: false });
    expect(failureOf((request) => request.error(new ProgressEvent('error'))))
      .toEqual({ message: 'The backend cannot be reached.', notFound: false });
  });
});
