/** Types for the parts of Plotly that FT-DT uses; the minified package has none. */
declare module 'plotly.js-dist-min' {
  export type PlotlyTrace = Record<string, unknown>;
  export type PlotlyLayout = Record<string, unknown>;
  export type PlotlyConfig = Record<string, unknown>;

  export interface Plotly {
    /** Draws a chart in the element, or updates the one already there. */
    react(element: HTMLElement, data: PlotlyTrace[], layout?: PlotlyLayout, config?: PlotlyConfig): Promise<unknown>;
    /** Frees what a chart holds. */
    purge(element: HTMLElement): void;
  }

  const plotly: Plotly;
  export default plotly;
}
