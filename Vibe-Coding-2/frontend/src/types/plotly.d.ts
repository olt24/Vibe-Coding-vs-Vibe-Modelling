/** The parts of Plotly that FT-DT uses; the distribution brings no types. */
declare module 'plotly.js-dist-min' {
  export type PlotData = Readonly<Record<string, unknown>>;
  export type PlotLayout = Readonly<Record<string, unknown>>;
  export type PlotConfig = Readonly<Record<string, unknown>>;

  const Plotly: {
    /** Draws a chart, or updates the one the element already holds. */
    react(element: HTMLElement, data: PlotData[], layout?: PlotLayout, config?: PlotConfig): Promise<unknown>;
    /** Removes a chart and releases what it holds. */
    purge(element: HTMLElement): void;
  };

  export default Plotly;
}
