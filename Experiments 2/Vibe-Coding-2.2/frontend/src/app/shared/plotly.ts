import { InjectionToken } from '@angular/core';
import type { PlotlyApi } from 'plotly.js-dist-min';

/** Loads Plotly on demand (it is large); tests replace it with a fake. */
export const PLOTLY_LOADER = new InjectionToken<() => Promise<PlotlyApi>>('PLOTLY_LOADER', {
  providedIn: 'root',
  factory: () => () => import('./plotly-api').then((m) => m.default),
});
