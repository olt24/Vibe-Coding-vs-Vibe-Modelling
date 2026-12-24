# Tasks

## 1. Dashboard

- [x] 1.1 Add the health bands and formatting with Karma tests for all bands, their limits and N/A; verify `gradle :frontend:testUnit` passes
- [x] 1.2 Build the dashboard (score, totals, strip, preview, link) with Karma tests for order, active marking, preview order, live updates and opening details; verify they pass

## 2. Machine flow

- [x] 2.1 Add the state colours with a test for seven distinct values; verify it passes
- [x] 2.2 Add the flow layout and the SVG view with Karma tests for six nodes, the six connections, colour changes and selection by click and keyboard; verify they pass

## 3. Browser tests and documentation

- [x] 3.1 Add Playwright tests: six strip entries, preview order, six nodes, six edges, details from both views, temperature and RPM ranges, and the form of the metrics (browser tests do not assume an empty database); verify `gradle testApp` passes
- [x] 3.2 Update `README.md`; verify its statements in the integration check

## 4. Integration check

- [x] 4.1 With a freshly started backend and UI, verify AC-4 in the browser; then publish one replay pass and verify the dashboard shows 41000.00 g, 109.21 kWh and N/A and both views changed without reload; check screenshots of both views
- [x] 4.2 Verify `gradle build` passes
