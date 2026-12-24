# Design

## Context

`RunList` shows `RunRow`s whose visibility follows each run's state. Findings of the previous step: values update live only when the template reaches them by attribute path; a list that grows in place does not recompute a child; rows can be hidden by filter or status order at any time. Stop and restart are `StopSimulation` and `RestartSimulation` commands. The database stores no explicit slot order.

## Goals / Non-Goals

**Goals:**
- Everything of one run in one place, live, cheap enough for a fast verbose run.

**Non-Goals:**
- Comparison of runs, export and import, estimates.

## Decisions

**Dialog owned by the list.** `RunRow` gets a button and reports the picked run through an event; `RunList` keeps the chosen `simulationId` and shows `RunDetails` in a `GemDialog`. A dialog owned by a row would close when the row is hidden. The list passes the chosen run to the dialog by looking it up by identifier.

**Components.** `RunDetails(run)` for summary, actions and slots; `SlotDetails(slot, config)` for one slot with its log (the generator cannot type attributes reached through the association inside a call argument, so the configuration is passed on its own); `SlotResultView(result, config)` for the results, so that their attributes are reached by path once the result exists (guarded in `SlotDetails`).

**Slot results are shown** although SIM-5 does not list them: AC-5 to AC-10 are to be read in the UI and consist of them.

**Slot keys** come from the process name of each slot's configuration, which tells the two grippers apart. **Slot order** is that of their identifiers: the backend creates a run's slots in line order, and the order of the association is not stored.

**Log.** Collapsed state per `SlotDetails`; while shown, one text element holds the whole log string, which changes at most once a second. The view cuts to the skip line and the newest 399 lines should it ever receive more. Collapsed logs are not rendered at all. The log box is laid out from the bottom, so that it stays at the newest line unless the user scrolls up.

**Wording** in `gui.logic.RunDetailsText` (summary, slot keys, numbers), plain JSweet-safe Java. A run counts as stopped when its failure reason is `Stopped by user`.

## Risks / Trade-offs

- Passing an event from a child component is new in this project; checked by build and browser.
- The generator's live updating can only be proven in the browser; the mock tests cover wording, defaults and commands.
- Every client receives all logs, whether a log is shown or not (unchanged from step 10).
