# Design

## Context

The engine (step 12/11) exposes per machine the state shown (MOD-9), the Table 4.2 state name, the heat level and the overheating count. The run controller pushes the progress about every 250 ms under its lock to a `RunStatusSink`; step 16 added packages to it the same way. The `Monitoring` page (steps 07/08/15/16) takes the six live twin lists and the activity samples as parameters and calls helpers with all of them. Lessons that apply: helpers called from a `.gui` are instance methods with wrapper return types and one name per call with different literals, the mock transport cannot load singletons, the browser holds a copy of every list parameter (created and deleted objects need the notification overrides of step 16), and the GUI files must be backed up while dev servers run. See proposal.md.

## Goals / Non-Goals

**Goals:**
- Simulated twins and samples in the backend; the cards, schematic, chart, label and details of `Monitoring` follow them during a run.

**Non-Goals:**
- Simulated twins of other pages, run lists and views (step 18).

## Decisions

**D1: `TwinSnapshot` (plain).** The state, name, heat level, counter and the overload (`(heat × 100 + T/2) ÷ T` in whole numbers, which is the rounded percentage) of a machine at one moment; `all(engine)` gives the six in process order.

**D2: The sink mirrors.** `RunStatusSink` gets the default methods `twins(List<TwinSnapshot>)` and `resetTwins()`. `SingletonRunStatusSink.initTwins()` (called at start-up) loads or creates the six twins and deletes stray samples; `resetTwins()` sets all twins back and deletes the samples (called by the controller before `runStarted`); `twins(...)` writes only changed attributes and, on every fourth push (about once a second), one `SimulatedActivitySample` per machine, keeping the newest 60.

**D3: Separate sample class.** The simulated samples are a separate class, so that live and simulated samples never mix and no live code changes.

**D4: Heat after the event.** The engine sets the heat level back to 0 at the overheating event (MOD-6), so a twin never shows 21 afterwards; a heat level of 21 (overload 105 %) exists only inside the event. The case "heat level 21, one event counted" is therefore tested at the level of the formula and the snapshot (heat 21, counter 1 gives 105 %), and the engine test checks heat 0 and counter 1 after the event.

**D5: Display logic in the page.** New helper methods of `Monitoring` take, besides the live lists, the simulated twins and the run state: one state helper per machine for the schematic (a `.gui` cannot call one helper with different literals), the card state and summary texts, the detail rows (live rows prefixed "live", simulated rows prefixed "simulation"), the chart data (simulated samples while a run is active) and the source label. They delegate to the existing live helpers, which stay unchanged, so the existing tests keep working. The simulated lookup by machine name is plain Java.

**D6: Lists in the browser.** `Monitoring` overrides the notifications for added and deleted `SimulatedActivitySample` (and `ActivitySample`) objects and replaces the held lists with fresh lists, as `PackageTracking` does (step 16).

**D7: Tests.** Backend: `TwinSnapshotTest` (plain) and `TwinMirrorTest` (mock manager, fake clock): six twins at start-up and no duplicates, update from the engine, at most 60 samples, reset at the next start, overload consistent with the formula. Frontend: helper tests and SimulatedGUI tests (label switches with `runActive`, card state follows the simulated twin, the dialog rows). Browser check with a long run: label, schematic colours differing from the live ones, chart, details.

## Risks / Trade-offs

- [Six twins plus samples are written every 250 ms / 1 s] -> only changed attributes are written, samples once a second; the browser check watches the load.
- [Many extra parameters in the `.gui` calls] -> accepted; the old helpers are untouched.
- [The schema changes] -> schema check and deletion of the development database.
