declare module 'plotly.js-dist-min' {
  export function newPlot(root: HTMLElement | string, data: unknown[], layout?: unknown, config?: unknown): Promise<unknown>;
  export function react(root: HTMLElement | string, data: unknown[], layout?: unknown, config?: unknown): Promise<unknown>;
  export function purge(root: HTMLElement | string): void;
  const Plotly: { newPlot: typeof newPlot; react: typeof react; purge: typeof purge };
  export default Plotly;
}
