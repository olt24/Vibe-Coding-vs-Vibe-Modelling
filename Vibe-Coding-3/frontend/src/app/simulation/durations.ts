/** A number of seconds as h:mm:ss, rounded to the nearest second; the hours are not capped. */
export function formatClock(seconds: number): string {
  const whole = Math.round(seconds);
  const two = (value: number) => String(value).padStart(2, '0');
  return `${Math.floor(whole / 3600)}:${two(Math.floor(whole / 60) % 60)}:${two(whole % 60)}`;
}

/** How long a run of T simulated minutes takes in real time at speed s, in seconds (SRS SIM-1). */
export function realDurationSeconds(durationMinutes: number, speed: number): number {
  return (durationMinutes * 60) / speed;
}

/** A percentage with one decimal, rounded down, so that 100.0 is shown only at the very end. */
export function formatPercentage(percentage: number): string {
  return (Math.floor(percentage * 10) / 10).toFixed(1);
}
