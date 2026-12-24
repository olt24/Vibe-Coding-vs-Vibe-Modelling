// The UI server forwards backend requests, so no CORS setup is needed.
// The browser tests point DTPS_BACKEND_URL at their own backend.
const target = process.env.DTPS_BACKEND_URL || 'http://127.0.0.1:8080';

module.exports = {
  '/api': { target, secure: false },
  '/ws': { target, secure: false, ws: true }
};
