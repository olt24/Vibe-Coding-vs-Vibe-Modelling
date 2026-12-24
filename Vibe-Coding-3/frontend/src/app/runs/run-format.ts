/** How the views of stored runs write values. */
import { formatClock } from '../simulation/durations';
import { RunState } from './runs.model';

/** Written for a value a run does not have. */
export const MISSING = '—';

/** For Angular's date pipe, which writes in the browser's local time. */
export const DATE_TIME = 'yyyy-MM-dd HH:mm:ss';

/** A real duration as h:mm:ss. */
export function formatDuration(millis: number | null): string {
  return millis === null ? MISSING : formatClock(millis / 1000);
}

export function twoDecimals(value: number | null): string {
  return value === null ? MISSING : value.toFixed(2);
}

export function wholeNumber(value: number | null): string {
  return value === null ? MISSING : String(value);
}

/** With its sign; what rounds to zero has none. */
export function signedPercent(value: number | null): string {
  if (value === null) {
    return MISSING;
  }
  const written = value.toFixed(2);
  if (Number(written) === 0) {
    return '0.00 %';
  }
  return `${value > 0 ? '+' : ''}${written} %`;
}

/** The word that marks a run which has not simply ended; null for one that has. */
export function stateMark(state: RunState): string | null {
  return state === 'RUNNING' ? 'Active' : state === 'INTERRUPTED' ? 'Interrupted' : null;
}
