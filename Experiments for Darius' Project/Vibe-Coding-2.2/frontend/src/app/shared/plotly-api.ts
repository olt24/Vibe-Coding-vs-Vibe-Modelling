import Plotly from 'plotly.js-dist-min';

/**
 * Plotly behind one app module, so that `import('./plotly-api')` makes a lazy chunk of it. (A dynamic import of the
 * package itself is rewritten by the dev server into a single-quoted absolute path, which breaks when the project
 * folder name contains an apostrophe.)
 */
export default Plotly;
