# Proposal

## Why

The live twins are now kept current and persisted, but the only view is a plain text list on a placeholder start page. Production analysts need to see the six machines at a glance, how each has behaved recently, and the full detail of one machine on demand, updating by itself (MON-1, MON-3, MON-4, PER-2).

## What Changes

- New monitoring page `gui.Monitoring` inside the navigation container: one card per machine in process order, each with the machine name, its `state`, a short attribute summary and a small chart of the last 60 activity samples drawn as a 0/1 step series (1 = RUNNING).
- Clicking a card opens a details dialog with the machine name, `state` and every attribute of SRS Table 3.1 for the machine's type with its current value.
- All data is bound to the synchronised twins and activity samples, so changes appear without reloading the page; lists are rebuilt, never mutated in place.
- The page shows the data-source label "Live" (prepared for the simulation view of a later step).
- The monitoring page becomes the default route and gets the navigation entry "Monitoring"; the placeholder `Start` page is removed.
- **BREAKING** The requirements for the placeholder start page (`project-skeleton`) and for the twin list on it (`live-twin-registry`) are removed; the monitoring page replaces them.

## Capabilities

### New Capabilities
- `live-monitoring`: the monitoring page with machine cards, the recent-activity chart, the details dialog, live updating, the "Live" source label, default route and navigation entry.

### Modified Capabilities
- `project-skeleton`: the requirement "Start page" is removed (the default route now shows the monitoring page).
- `live-twin-registry`: the requirement "Twin overview on the start page" is removed (replaced by the cards).

## Impact

- Frontend: new `Monitoring.gui` and `Monitoring.java`, optionally a `Monitoring.scss`; `NavContainer.gui` and `AppGemRouting.ts` updated; `Start.gui`, `Start.java` and `StartTest` deleted; new SimulatedGUI tests.
- No backend, model or schema change.
- Covers MON-1, MON-3, MON-4, PER-2.
- Out of scope: the line schematic (step 08), simulated twins and the source switch (later steps), absolute timestamps in the details (the transpiled `LocalDateTime` getters do not match local time, see the step 02 note).
