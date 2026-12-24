import { run } from '../core/testing';
import { runSummary } from './run-summary';

describe('run summary', () => {
  it('reads running for a running run', () => {
    expect(runSummary(run({ state: 'RUNNING', duration: 0 }))).toBe('Running for 0 s');
  });

  it('reads completed for a finished run', () => {
    expect(runSummary(run({ state: 'FINISHED', duration: 5 }))).toBe('Completed in 5 s');
  });

  it('gives the reason of a failed run', () => {
    expect(runSummary(run({ state: 'FAILED', duration: 5, failureReason: 'vacuumGripper: Not enough power' })))
      .toBe('Failed after 5 s: vacuumGripper: Not enough power');
  });

  it('reads stopped for a run the user stopped', () => {
    expect(runSummary(run({ state: 'FAILED', duration: 5, failureReason: 'Stopped by user' })))
      .toBe('Stopped by user after 5 s');
  });
});
