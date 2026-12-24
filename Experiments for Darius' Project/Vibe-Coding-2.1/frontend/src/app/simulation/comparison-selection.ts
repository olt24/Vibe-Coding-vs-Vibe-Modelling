import { Injectable } from '@angular/core';

export type Side = 'first' | 'second';

/** A chosen run. With the identifier the start time names it: a restarted backend counts from 1 again. */
export interface Choice {
  simulationId: number;
  startTime: string;
}

/** What each side of the comparison shows; kept while the user moves between views. */
@Injectable({ providedIn: 'root' })
export class ComparisonSelection {
  readonly chosen: Record<Side, Choice | null> = { first: null, second: null };
  readonly expanded: Record<Side, boolean> = { first: false, second: false };
}
