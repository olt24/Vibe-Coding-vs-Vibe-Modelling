import { InjectionToken } from '@angular/core';

/** The part of Plotly the charts use. */
export interface PlotlyLib {
  react(root: HTMLElement, data: unknown[], layout?: unknown, config?: unknown): Promise<unknown>;
  purge(root: HTMLElement): void;
}

/** Loads Plotly on first use, so that it is a separate chunk and tests can replace it. */
export const PLOTLY = new InjectionToken<() => Promise<PlotlyLib>>('PLOTLY', {
  providedIn: 'root',
  factory: () => () => import('plotly.js-dist-min').then((module) => module.default ?? (module as unknown as PlotlyLib)),
});
