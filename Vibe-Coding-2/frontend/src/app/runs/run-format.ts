import { formatClock } from '../simulation/simulation-form.service';

export const MISSING = '—';

/** How a start time reads, in the time zone of the browser. */
export const TIME_FORMAT = 'yyyy-MM-dd HH:mm:ss';

/** @return a real duration as h:mm:ss, to the nearest second */
export function durationText(millis: number | null): string {
  return millis === null ? MISSING : formatClock(Math.round(millis / 1000));
}

export function twoDecimals(value: number | null): string {
  return value === null ? MISSING : value.toFixed(2);
}

export function countText(value: number | null): string {
  return value === null ? MISSING : String(value);
}

/** @return a difference in % with its sign; what rounds to nothing has none */
export function differenceText(percent: number | null): string {
  if (percent === null) {
    return MISSING;
  }
  const text = percent.toFixed(2);
  if (Number(text) === 0) {
    return '0.00 %';
  }
  return `${percent > 0 ? '+' : ''}${text} %`;
}
