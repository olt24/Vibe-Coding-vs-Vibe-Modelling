# Proposal

## Why

Steps 02 to 06 fill the six live twins, the snapshots and the activity samples, but nobody can see them: the only page is the temporary `Start` list from step 02, which was never opened in a browser. The SRS asks for a monitoring view with one card per machine that updates without reloading (MON-1, MON-3, MON-4, PER-2). It is also the first real use of the frontend, so the way backend changes reach open pages (open risk from steps 02 and 06) has to be settled now.

## What Changes

- New page `gui.Monitoring` inside `NavContainer`: one card per machine in process order showing machine name, `state`, a short attribute summary and a small 60-sample line chart of the machine's activity (1 = RUNNING, 0 otherwise). The page carries the data source label "Live".
- Clicking a card opens a dialog with the machine name, `state`, timestamp and every Table 3.1 attribute of the machine type with its current value (MON-3).
- All data is bound to the synchronised domain objects (five twin lists and the `ActivitySample` list), so changes show up without reload (MON-4); the helpers in the page HWC build fresh lists and never change the bound ones.
- **BREAKING (internal):** the `Start` page, its HWC and its test are removed; the `""` route redirects to `gui/Monitoring`; the navigation entry "Home" becomes "Monitoring".
- First task is a spike on the open propagation risk: in a SimulatedGUI test, backend-side objects do not show up in the client context. The spike finds the cause and either fixes the test setup or documents the fall-back (page lists set directly in tests; live propagation verified in a real browser run).
- Manual verification in a real browser (Chrome plus puppeteer, outside the project) with Mosquitto, backend, frontend and replay running.

## Capabilities

### New Capabilities
- `monitoring-cards`: the monitoring page with one live card per machine (name, state, summary, activity chart), the detail dialog with all Table 3.1 attributes, live updates without reload, and the "Live" data source label.

### Modified Capabilities
- `live-twins`: the requirement "Twins visible on the start page" is removed; the monitoring page replaces the start page and carries that behaviour (new requirement in `monitoring-cards`).

## Impact

- Frontend: new `frontend/src/main/gui/gui/Monitoring.gui`, `Monitoring.scss`, `frontend/src/main/java/gui/Monitoring.java`; deleted `Start.gui`, `Start.java`, `StartTest.java`; edited `AppGemRouting.ts` and `navigation/NavContainer.gui`.
- Tests: new SimulatedGUI test and helper unit tests for the page; possibly a small shared test base for the client setup if the spike finds the cause there.
- No model (`.umlp`), no backend production code and no build file change expected; the backend is only the data source.
- Covers MON-1, MON-3, MON-4, PER-2. MON-2 (schematic) is step 08, MON-5 (simulated twins) is step 17.
