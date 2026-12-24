# Design

## Context

The engine (step 12) keeps every `LinePackage` (id from 0, colour, transfers, holder, completion); the run controller (step 13) pushes the progress to a `RunStatusSink` about every 250 ms under its lock; the singleton sink writes the generated singleton. The line generates only about 86 packages in 150 simulated minutes at g = 1.0 (back-pressure), so more than 100 packages need runs of several hours. The frontend has `LineSchematic` (step 08), `Monitoring` and the Simulation page with the progress components of step 15. Lessons that apply: helpers called from a `.gui` are instance methods with wrapper return types, one helper per call with different literals, `@iterate` inside its own row or column, widths are `.gui` parameters, the mock transport cannot load singletons, GUI files must be backed up outside the tree during dev-server work. See proposal.md.

## Goals / Non-Goals

**Goals:**
- Persistent, bounded mirror of the engine's packages and a view and schematic markers that follow it.

**Non-Goals:**
- Showing packages of ended runs, results pages (step 18), simulated twins (step 17).

## Decisions

**D1: `PackageSnapshot` selects and describes (plain Java).** `latest(engine, max)` returns the last `max` packages by id with machine name and progress (transfers × 100 ÷ 6 rounded down, clamped; completed: 100 and the last machine). A package not yet in a machine (holder -1, not completed) is shown at the first machine.

**D2: The sink mirrors.** `RunStatusSink` gets two default methods, `packages(List<PackageSnapshot>)` and `clearPackages()`, so existing sinks keep working. `SingletonRunStatusSink` keeps a map id → `SimPackage`, creates missing objects through the generated builder, updates only changed attributes, and deletes objects that are no longer among the snapshots. The controller calls `clearPackages()` before `runStarted`, `packages(...)` with every progress push and once more at the end; the packages of an ended run stay until the next start. `FtdtServerApplication.initEntities` clears at start-up (leftovers of a crash).

**D3: Why not delete by age.** The engine's list is ordered by id, so "the most recent 100" is the tail of the list; no sorting of persistent objects is needed.

**D4: `PackageTracking` component.** Parameters: the list of `SimPackage` (a page parameter of the Simulation page, loaded like the twin lists) and the singleton. While `runActive`: a summary (packages per colour, average lead time in seconds, throughput in packages per hour) and a header row plus one row per package, newest first, from a fresh sorted list of a helper; otherwise the hint. Rows use `@iterate` in their own column; row texts come from per-item helpers.

**D4a: The browser's copy of the list.** The generated page code copies the list into an array once, at `init`, and does not refresh it when packages are created or deleted (found in the browser check: the table stayed empty). Both pages therefore override `notifySimPackageAdded` and `notifySimPackageDeleted` and replace the held list with a fresh list (`PackageTrackingLogic.withAdded`, `without`); on the Java side the list is live, so `withAdded` does not add a package twice.

**D5: Markers.** `LineSchematic` gets `List<SimPackage> simPackages` and `Boolean runActive`. Each box variant (running, overheated, idle) gets three texts, one per colour, from three helpers (`markersRed`, `markersBlue`, `markersWhite`; a `.gui` cannot call one helper with different literals) that return one marker glyph per package of that colour in that machine and an empty text otherwise; colours come from `.scss` by instance name. Completed packages and any package when no run is active give no marker.

**D6: Legend.** A column beside the schematic (in a wrapping row, so it moves below on a narrow screen) iterates over legend lines from a helper, for example `Package 12 (RED) in ConveyorBelt01`, only for packages not completed and only while a run is active.

**D7: Tests.** Backend: `PackageSnapshotTest` (plain) and `PackageMirrorTest` on the mock manager with the fake clock: fields, 100 after more than 150 generated with the highest ids, update without duplicates, deletion at the next start, clear at start-up. Frontend: helper and SimulatedGUI tests (row and legend entry after a package appears in the backend context, no markers without a run). Browser check: a run of several simulated hours at a high speed multiplier; table, legend and markers follow the packages.

## Risks / Trade-offs

- [Each progress push can create, update and delete many objects] -> only changed attributes are written and at most 100 objects exist; the browser check watches the load.
- [The schema changes] -> schema check after the build and deletion of the development database.
- [Three marker texts per box variant make the `.gui` long] -> instance names give the colours; accepted.
