/** The bands of the health score (MON-1): 80 and above, 50 to 79, below 50; unknown has no band. */
export type HealthBand = 'good' | 'warn' | 'bad' | 'unknown';

/** A score below 0 (-1) means the health score is unknown. */
export function healthBand(score: number): HealthBand {
  if (score < 0) {
    return 'unknown';
  }
  if (score >= 80) {
    return 'good';
  }
  return score >= 50 ? 'warn' : 'bad';
}

/** The score as a percentage, or N/A when unknown. */
export function formatHealth(score: number): string {
  return score < 0 ? 'N/A' : `${score}%`;
}

/** A total with two decimals and no thousands separator, as the dashboard shows it. */
export function formatTotal(value: number): string {
  return value.toFixed(2);
}
