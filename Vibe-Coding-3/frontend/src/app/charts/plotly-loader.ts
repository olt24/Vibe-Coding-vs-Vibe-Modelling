import { InjectionToken } from '@angular/core';
import type { PlotlyStatic } from 'plotly.js-dist-min';

export type PlotlyLoader = () => Promise<PlotlyStatic>;

/** Loads Plotly when the first chart is drawn, which keeps its megabytes out of the initial page. */
export const PLOTLY_LOADER = new InjectionToken<PlotlyLoader>('Plotly loader', {
  providedIn: 'root',
  factory: () => {
    let loading: Promise<PlotlyStatic> | undefined;
    return () => {
      // A CommonJS module: the bundler puts it under "default".
      loading ??= import('plotly.js-dist-min').then(
        (module) => module.default ?? (module as unknown as PlotlyStatic),
        (error) => {
          loading = undefined; // The next chart tries again.
          throw error;
        },
      );
      return loading;
    };
  },
});
