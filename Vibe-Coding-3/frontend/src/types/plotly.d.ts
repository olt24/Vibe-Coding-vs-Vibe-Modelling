/** The part of Plotly that FT-DT uses; the package ships no type declarations. */
declare module 'plotly.js-dist-min' {
  export interface PlotlyStatic {
    /** Draws, or updates an existing chart in place. */
    react(element: HTMLElement, data: object[], layout?: object, config?: object): Promise<unknown>;
    /** Removes a chart and what it holds on to. */
    purge(element: HTMLElement): void;
  }

  const Plotly: PlotlyStatic;
  export default Plotly;
}
