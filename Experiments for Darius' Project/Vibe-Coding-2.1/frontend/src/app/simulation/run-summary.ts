import { Simulation } from '../core/models';

/** The failure reason the backend gives a stopped run (SRS MOD-7). */
const STOPPED_BY_USER = 'Stopped by user';

/** The status summary of a run (SRS SIM-5); its duration is in whole seconds. */
export function runSummary(run: Simulation): string {
  const duration = `${run.duration} s`;
  switch (run.state) {
    case 'RUNNING':
      return `Running for ${duration}`;
    case 'FINISHED':
      return `Completed in ${duration}`;
    case 'FAILED':
      return run.failureReason === STOPPED_BY_USER
        ? `${STOPPED_BY_USER} after ${duration}`
        : `Failed after ${duration}: ${run.failureReason}`;
  }
}
