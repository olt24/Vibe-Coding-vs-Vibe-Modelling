/*
 * Plotly behind a module of its own, so that it can be loaded on demand. The library itself is imported
 * statically: the development server cannot serve a dynamic import of a package when the project's folder
 * has an apostrophe in its path.
 */
import * as library from 'plotly.js-dist-min';

export const plotlyLibrary = library;
