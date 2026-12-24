import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { activeRunStatus } from '../live/fake-socket.testing';
import { SimulationApiService, UNREACHABLE_MESSAGE } from './simulation-api.service';

describe('SimulationApiService', () => {
  let api: SimulationApiService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    api = TestBed.inject(SimulationApiService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  /** @return the message for a start that the given answer ends */
  function failureOfStart(answer: (url: string) => void): string {
    let message = '';
    api.start(activeRunStatus().parameters).subscribe({
      error: (failure) => (message = api.failureMessage(failure)),
    });
    answer('/api/simulation/start');
    return message;
  }

  it('starts a run with the parameters as the body', () => {
    let runId = 0;
    api.start(activeRunStatus().parameters).subscribe((result) => (runId = result.runId));

    const request = http.expectOne({ method: 'POST', url: '/api/simulation/start' });
    expect(request.request.body).toEqual(activeRunStatus().parameters);
    expect(request.request.detectContentTypeHeader()).toBe('application/json');
    request.flush({ runId: 4 }, { status: 201, statusText: 'Created' });

    expect(runId).toBe(4);
  });

  it('stops the run', () => {
    let runId = 0;
    api.stop().subscribe((result) => (runId = result.runId));

    http.expectOne({ method: 'POST', url: '/api/simulation/stop' }).flush({ runId: 4 });

    expect(runId).toBe(4);
  });

  it("gives the backend's message for a refused request", () => {
    const message = failureOfStart((url) =>
      http.expectOne(url).flush({ message: 'A run is already active' }, { status: 409, statusText: 'Conflict' }));

    expect(message).toBe('A run is already active');
  });

  it('names the status of an answer without a message', () => {
    const message = failureOfStart((url) =>
      http.expectOne(url).flush('<html></html>', { status: 502, statusText: 'Bad Gateway' }));

    expect(message).toBe('The request failed (HTTP 502).');
  });

  it('says that the backend could not be reached when no answer comes', () => {
    const message = failureOfStart((url) => http.expectOne(url).error(new ProgressEvent('error')));

    expect(message).toBe(UNREACHABLE_MESSAGE);
    expect(api.failureMessage(new Error('anything else'))).toBe(UNREACHABLE_MESSAGE);
  });
});
