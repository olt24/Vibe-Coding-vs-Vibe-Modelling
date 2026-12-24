import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { createRunForm, runParameters } from './run-form';
import { RequestFailure, SimulationApiService } from './simulation-api.service';

describe('SimulationApiService', () => {
  let api: SimulationApiService;
  let backend: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    api = TestBed.inject(SimulationApiService);
    backend = TestBed.inject(HttpTestingController);
  });

  afterEach(() => backend.verify());

  it('posts the parameters as JSON to start a run', () => {
    const parameters = runParameters(createRunForm());
    let done = false;
    api.start(parameters).subscribe(() => (done = true));

    const request = backend.expectOne('/api/simulation/start');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(parameters);
    expect(request.request.detectContentTypeHeader()).toBe('application/json');
    request.flush({ runId: 1 }, { status: 201, statusText: 'Created' });
    expect(done).toBeTrue();
  });

  it('posts to stop the active run', () => {
    let done = false;
    api.stop().subscribe(() => (done = true));

    const request = backend.expectOne('/api/simulation/stop');
    expect(request.request.method).toBe('POST');
    request.flush({ runId: 1 });
    expect(done).toBeTrue();
  });

  /** The failure that a start reports when the backend answers like this. */
  function failureOf(answer: (request: ReturnType<HttpTestingController['expectOne']>) => void) {
    let failure: RequestFailure | undefined;
    api.start(runParameters(createRunForm())).subscribe({ error: (error) => (failure = error) });
    answer(backend.expectOne('/api/simulation/start'));
    return failure;
  }

  const answered = (status: number, body: unknown) =>
    failureOf((request) => request.flush(body as object, { status, statusText: 'No' }));

  it("passes on the backend's message and marks a refusal over the active run", () => {
    const message = 'A run is already active. Stop it or wait for it to end.';

    expect(answered(409, { message })).toEqual({ message, conflict: true });
    expect(answered(400, { message: 'speedMultiplier must be from 1 to 500' }))
      .toEqual({ message: 'speedMultiplier must be from 1 to 500', conflict: false });
    expect(answered(500, { message: 'The run could not be stored and was not started.' }))
      .toEqual({ message: 'The run could not be stored and was not started.', conflict: false });
  });

  it('names the status of an answer without a message', () => {
    for (const body of [null, 'Bad gateway', {}, { message: '' }, { message: 5 }]) {
      expect(answered(502, body)).toEqual({ message: 'The request failed (status 502).', conflict: false });
    }
  });

  it('says that the backend cannot be reached when there is no answer', () => {
    expect(failureOf((request) => request.error(new ProgressEvent('error'))))
      .toEqual({ message: 'The backend cannot be reached.', conflict: false });
  });
});
