/** How the figures of stored runs are written. A missing one is a dash. */

import { formatDuration } from '../simulation/run-format';
import { RunState } from './runs.model';

export const MISSING = '—';

/** The mark of a run that has not ended with results; ended runs carry none. */
export const STATE_MARKS: Readonly<Record<RunState, string | null>> = {
  ENDED: null,
  ACTIVE: 'Active',
  INTERRUPTED: 'Interrupted'
};

/** Real time as h:mm:ss, to the nearest second. */
export function realDuration(millis: number | null): string {
  return millis === null ? MISSING : formatDuration(Math.round(millis / 1000));
}

export function twoDecimals(value: number | null): string {
  return value === null ? MISSING : value.toFixed(2);
}

export function whole(value: number | null): string {
  return value === null ? MISSING : String(value);
}

/** With two decimals and its sign; what rounds to nothing has none. */
export function signedPercent(value: number | null): string {
  if (value === null) {
    return MISSING;
  }
  const rounded = value.toFixed(2);
  if (Number(rounded) === 0) {
    return '0.00 %';
  }
  return `${value > 0 ? '+' : ''}${rounded} %`;
}
