## Context

The engine knows every package, its transfers and which machine holds it. `RunController` publishes progress every 250 ms. The schematic takes six machine states; GUI pages load lists of domain objects as parameters and follow additions and removals. PLAN fixes `SimPackage`, the 100 most recent, progress per interpretation 5, and a package view.

## Goals / Non-Goals

**Goals:** SIM-8 and the package part of MON-2, without letting a long run grow the database.

**Non-Goals:** simulated machine states in the schematic (17), any history of packages.

## Decisions

**D1 – A mirror in `ftdt.sim`.** `PackageMirror` belongs to the controller. On each publication it takes the last `MAX_PACKETS` packages of the engine, creates the missing objects, sets only changed attributes and deletes those that fell out. It remembers the object of each package ID, so it never searches the database. Writing every package of a run was rejected: a year-long run has hundreds of thousands. Tracking only serves the views, so a failure to update it is logged and does not keep a run from starting or ending.

**D2 – Clean-up.** All `SimPackage` objects are deleted when a run starts (before the first publication) and in `initEntities()`. After a run ends they stay until then; the views show them only while a run is active.

**D3 – A page of its own**, `gui.PackageTracking`, linked as "Packages". A section of the simulation page would push a list of up to 100 rows under the form. It takes the packages as a list parameter and shows rows from an `@iterate`, newest first.

**D4 – Markers are the box's business.** `LineSchematic` gets the packages to draw as one list parameter beside the six states and hands it to each `LineMachineBox`, which finds the package its machine holds (a machine holds at most one) and shows `#<ID>` in one of three `@guard` variants for the colour. The legend, beside the grid, iterates over the same list.

**D5 – The page decides whether there is anything to draw.** `Monitoring` passes the packages that are not completed while a run is active, and an empty list otherwise, so the schematic needs to know nothing about runs.

**D6 – Reading as established:** the service through `SimulationServiceAccess`, attributes of packages through methods with a `SimPackage` parameter, no generic loops. A package still being loaded has no values yet and is left out.

## Risks / Trade-offs

- [At s = 500 many objects are created and deleted per second] → at most about one package per 120 ms at the shortest interval; checked in the browser.
- [Observation of list items through nested components] → verified in a real browser.
- [Schema change] → set `backend/data/` aside.

## Open Questions

None.
