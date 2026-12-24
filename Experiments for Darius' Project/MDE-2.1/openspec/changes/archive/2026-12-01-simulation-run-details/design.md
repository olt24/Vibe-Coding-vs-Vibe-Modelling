# Design

## Context

See proposal.md. The "UI actions", "UI-only computations", "Action log" and "Publishing run progress" decisions of `PLAN.md` apply and are not repeated.

Observed:

- `gui.common.MachineDetails` is the pattern for details: a component with one domain parameter, no dialog of its own, helper getters that accept `null` (a nested component is drawn once before its parameters arrive) and return the same list while the content is unchanged. `MonitoringOverview` shows it in a `GemDialog` selected by a `String` parameter that stays out of the route.
- The simulation overview page (step 11) holds the runs as a page parameter, watches each run with a `SimulationAllObserver` and hands on a new list instance when the order changes; list rows are `GemRow`s of `GemText`.
- A slot's `name` is only its machine type (`vacuumGripper` for both grippers); its configuration copy holds the process name (`takeItemOffSortingLine`, ...), which tells the slots apart. The backend's `ActionLog` keeps at most 400 lines including a first line `<n> lines skipped`, and the slot's `actionLog` holds them joined by a line feed; the backend writes logs every second and states, results and the run's values every 200 ms.
- The run's `failureReason` is empty unless the run failed; a stop sets `Stopped by user`. The run's `duration` is whole real seconds and at least 1 once it has ended. A slot's result exists only once the slot has started, and reading `getResult()` without one logs an error (the browser too): `getResultGem().isPresent()` first.
- Domain enums are joined to text as ordinals in the browser; texts are mapped explicitly. A list bound through a superclass can arrive grouped by subtype: slots are sorted by the page.
- `GemDialog` draws its content outside the view's element, so `:host` rules miss it; `GemButton` and `GemText` set sizes as inline styles.
- Helper methods may be used once per `.gui` file; a `GemTable` fails when its body changes live (step 11).

## Goals / Non-Goals

**Goals:**

- Details whose texts, slot order and log cut are plain, JVM-tested Java, drawn by a reusable component.
- Details that follow a running run live and cost almost nothing while a log is collapsed.

**Non-Goals:**

- The estimate, export and import, the comparison and its averages (steps 13, 14, 19); changing the model or the backend.

## Decisions

**Helpers in `gui/logic`.** `RunDetailText` holds the summary text (the four forms; a stop is a failed run with the reason `Stopped by user`), the mode text, the slot key of a slot (by its process name; a table of the six keys with their process names, compared in a test with the backend's `SlotKey`), the line order of the slots, the processed text `processed / total` (total = red + blue of the run's configuration; processed 0 without a result), the readable state text (every state of the model mapped by name, `FINALIZING` as `Finalizing` and so on) and the log cut: given a log text, at most `MAX_LOG_LINES` (400, in `UiConstants`) lines, keeping a leading `lines skipped` line and the newest lines after it. All accept `null`.

**A reusable `RunDetails(Simulation run)` component.** It brings no dialog and no buttons for opening; it draws the id, mode, summary, the slots in line order and the stop or restart action. The stop and restart actions are `GemButton`s guarded by the run's state (`@guard`, one block each, as two guards in one array do not parse: each gets its own column), sending the commands through the generated `SimulationService`. The overview page shows it in a `GemDialog` and closes it with a button; a close does not stop a run.

**Selecting a run.** Each list row becomes one `GemButton` with the row's cells as its content, as the machine cards are (the shared look of a whole entry as a button is in `styles.scss` and is extended for these rows). The selection is the run's identifier as a `String` page parameter (`selectedRunId`, stays out of the route), and the dialog shows the run whose `simulationId` matches, as a list of none or one that keeps its instance while the choice is the same. A run that is selected stays selected when the list is re-sorted.

**Slots.** The component's slot list is the run's slots sorted by line order, a list that keeps its instance while the run and the slots are the same. Each slot row shows the key, `processed / total`, the state text and a toggle button; the toggle state of each slot is held by the component as a set of open slot keys, kept as a `String` parameter (the keys joined by commas) so that changing it redraws the view. The log of a slot is drawn only if the slot's key is in that set, as one `GemText` with the log cut to 400 lines and line breaks preserved (one text node, not 400 components), so a collapsed slot costs nothing and an open one costs one text per update.

**Live behaviour.** The component reads the run and its slots through its parameters and the domain objects' getters in the template, as the other views do, so the summary, states, counts and logs follow the backend; no timer is used. Texts that depend on the run's state (the summary, the offered action) are recomputed in the template on every change of the run; if a value does not redraw in the browser, the component hands on a fresh value through a parameter, as the overview does.

**Tests.** Plain JVM tests for `RunDetailText` (the four summaries and their forms, mode, slot keys of the six processes, line order, processed text with and without a result, every state text, the log cut with short, exact and long logs, `null`). SimulatedGUI-style tests of the component with `DtpsMockTestSetup`: all four summaries, the slots in line order with their texts, logs collapsed by default and shown after the toggle, the stop and restart offers for each state, and that the commands are sent for the run's id with a recording command handler (a command sent by a simulated client runs on the client's manager). Browser checks of AC-5 to AC-10, the live update, and a verbose run of 1,000 red and 1,000 blue workpieces at speed 10,000.

## Risks / Trade-offs

- [The component may not redraw when a slot's state, result or log changes, because those are read through slot objects and a list of slots] → the browser check follows a run from start to end with its details open; if a value stays stale the component observes the run and its slots with `SimulationAllObserver` and hands on fresh values, as the overview does.
- [A 400-line log set once a second on each open slot may be heavy for a fast run] → one text node per open log, collapsed by default, the cut in plain Java; the verbose 1,000 + 1,000 run at speed 10,000 is the measure, and the page's responsiveness is checked while it runs.
- [A new run's slots arrive in pieces: the list of slots, a slot, its configuration and result each load on their own] → every helper accepts `null` and empty values, and the slot rows are built only from slots that have arrived.
- [Two slots of a full run have the same machine name] → the slot key comes from the process name, never from the machine name or the list position.
- [The log of a slot ended by a stop must show the stop as its last line] → this is the engine's behaviour (step 9); a test and the AC-10 browser check confirm what the page shows.
- [A dialog's content sits outside the view's element] → styles use instance names in `styles.scss` as the machine details dialog does.
