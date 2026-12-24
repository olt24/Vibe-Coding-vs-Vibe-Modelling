# Design

## Context

The engine (`SimulationEngine`) exposes `packages()` in ID order, `heldPackage(machine)` and, per `Package`, its transfer count and completion. Run control (`RunController`) pushes the status every 250 ms through a sink and is driven by a fake clock in tests. The UI only gets synchronised domain objects. A very long run can create about 500,000 packages, so only the newest 100 may ever be touched in a mirror step. Findings of the steps before apply: a singleton is a plain page parameter that the page loads once and passes down, `0L`/`0.0` literals for long/double defaults, `gem-column` sizes need `!important`, mock tests preload the singleton, enums print as numbers after transpilation so text comes from helpers, and every page using `NavContainer` passes `simulationService`.

## Decisions

- **Model.** `class SimPackage {long packageId; Colour colour; String machineName; int progressPercent; boolean completed;}` without associations. Generated API (read from `backend/build/umlp2java`): `FtdtManager.simPackageBuilder()` with boxed setters `packageId(Long)`, `colour(Colour)`, `machineName(String)`, `progressPercent(Integer)`, `completed(Boolean)` and `build().get()`; `FtdtManager.getSimPackageList()`, `simPackageOpt(long)` and `deleteSimPackage(Long)` (returns boolean); boxed setters `setColour`, `setMachineName`, `setProgressPercent`, `setCompleted` and getters `getPackageId()`, `getColour()`, `getMachineName()`, `getProgressPercent()`, `isCompleted()`. All attributes are mandatory in the builder.
- **Mirror interface.** `ftdt.sim.PackageMirror` with `clear()` and `sync(SimulationEngine)`; `RunController` gets it like it gets the status sink (default production implementation, recording or real implementation in tests). `SimPackageMirror` is the production implementation over the generated manager; it keeps a map from package ID to its `SimPackage`.
- **Sync algorithm.** Window = packages with index ≥ max(0, N − `MAX_PACKETS`). For each package in the window: create the object if missing, otherwise set only the attributes that differ. Then delete every object whose ID is below the window. The work per sync is bounded by the window, independent of N. The machine of a package is found from `heldPackage(i)` of the six machines (done once per sync into a small map); a completed package shows `HighBay01` and 100.
- **Progress.** `round(transfers × 100 ÷ 6)` for packages in the line (0, 17, 33, 50, 67, 83), 100 when completed (interpretation 5).
- **When.** `start()` clears and syncs once (package 0 exists at time 0); the 250 ms progress step syncs; `end()` does a final sync so the last state is visible; `reset()` (backend start-up) clears. Objects stay after a run ends and are removed by the next start (the plan says delete at start and start-up).
- **Failures.** A mirror failure is logged and must never stop the run or the status updates.
- **Engine accessor.** `SimulationEngine.holderOf(Package)` returns the machine index holding it or -1 (O(6)); no behaviour change.
- **GUI.**
  - `PackageTracking(SimulationService simulationService, List<SimPackage> simPackages)` page in `NavContainer` (entry "Packages"): when `runActive`, a list of the last 100 packages newest first (ID, colour, machine, progress %) built from `GemRow`s and a line with packages per colour, average lead time and real throughput; otherwise "No run active". Rows come from a fresh list built by a helper.
  - `LineSchematic` gets a `List<SimPackage>` parameter; each machine box gets a marker (label "#ID", colour variant by guard, instance names per colour, fixed package colours in the SCSS because package colours are data, not theme) and a legend column lists "Package ID (COLOUR) in MACHINE" for packages in the line. `Monitoring` loads `List<SimPackage>` and passes the packages only while `runActive`.
  - `PackageRules` (plain, JSweet-safe) holds the text and ordering helpers: colour text, progress text, row text, newest-first ordering, per-machine lookup, legend lines. Unit tested.
- **Tests.** Backend with fake clock: 150 packages give exactly 100 objects with the highest IDs; progress and machine values for packages in the line and after completion; only changed attributes are written; start and reset clear; mirror failure does not stop the run. Frontend: helper tests; page tests (row after a package appears, hint without a run, statistics); schematic tests (marker, legend entry, no markers without a run); structural check that the page passes the singleton on. Browser: a real run with the table, markers and legend following the packages.

## Findings during apply

- **`GemTable` cannot grow.** The first version used `GemTable` with an `@iterate` body. In the browser the table stayed at its first row and Angular logged `NotFoundError: Failed to execute 'insertBefore' on 'Node'` on every update; the unit tests could not see it. The page now uses a header `GemRow` and a `GemColumn` of `GemRow`s per package (the pattern the Monitoring cards already use for dynamic lists); a placement test forbids `@GemTable` on this page.
- **Browser evidence.** 240 simulated minutes at speed 500 (137 packages): the list grew with the run and held exactly 100 rows once IDs passed 99; the database kept 100 `SimPackage` rows with IDs 37 to 136; markers, legend and statistics followed the packages on the Monitoring and Package tracking pages in separate tabs; after the run the page showed "No run active." and the schematic no markers. (`gradle --stop`, used before a GUI sync, also stops a `bootRun` backend, which has to be started again.)
- **Per-machine helpers.** The schematic needs twelve zero-argument helpers (label and colour per machine) because the GUI generator reads one helper called with different literal arguments as overloading.

## Risks / Trade-offs

- [Sync cost at s = 500] → bounded by 100 packages and writes only changes; checked in the browser and by a speed test with a large run.
- [Package colours are not theme colours] → they are domain data (red, blue, white); the white marker gets a border so that it is visible on light backgrounds.
- [Machine lookup after completion] → `HighBay01` by definition, as in the plan.
