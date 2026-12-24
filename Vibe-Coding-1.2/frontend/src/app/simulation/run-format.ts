/** Whole seconds as h:mm:ss, with as many digits of hours as needed. */
export function formatDuration(seconds: number): string {
  const twoDigits = (value: number) => String(value).padStart(2, '0');
  return `${Math.floor(seconds / 3600)}:${twoDigits(Math.floor(seconds / 60) % 60)}:${twoDigits(seconds % 60)}`;
}

/** A percentage with one decimal, rounded down, so that 100.0 is shown only when it is reached. */
export function formatPercentage(percentage: number): string {
  return (Math.floor(percentage * 10) / 10).toFixed(1);
}
