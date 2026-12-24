# Design

## Context

Step 01 delivered the model with ten twin/snapshot classes and an empty `FtdtServerApplication.initEntities()`. See proposal.md for motivation. The generated manager offers, per class, `get<Class>List()`, `<class>Builder()` and `delete<Class>(gemId)`. `timestamp` has no default in `MachineData`, so builders must set `machineName` and `timestamp` before `build().get()`. The generated mock test setup (`FtdtMockTestSetup`) provides a backend context without a database server.

## Goals / Non-Goals

**Goals:**
- Idempotent creation of exactly one live twin per machine, testable without Spring.
- A catalog that later steps (message processing, flush, snapshots) reuse for names, types, order and signals.
- A read-only twin list on `Start`.

**Non-Goals:**
- Resuming twin values from snapshots (step 06), live updates of the UI (steps 06/07), message handling (step 03).

## Decisions

1. **`ftdt.ingest.MachineCatalog` is plain Java** (no generated types, no Spring): an enum `MachineType` (`SORTING_LINE`, `VACUUM_GRIPPER`, `CONVEYOR_BELT`, `MULTI_PROCESSING`, `HIGH_BAY`) and static methods `machineNames()` (process order), `typeOf(String)` returning an `Optional`, `isKnownMachine(String)` and `signalsOf(MachineType)`. Signal names are those of SRS Table 3.1; `isExecuting` belongs to every type, `command` to SortingLine only. Alternative: derive types from the twin classes; rejected, the helper must stay unit-testable without the generated model.
2. **`ftdt.service.LiveTwinInitializer`** is a plain class with a static `initialize()` called from `FtdtServerApplication.initEntities()`. It lives in `ftdt.service` so it sits next to the later Spring beans that use the twins, but it is not itself a bean (nothing needs injection; the managers are static). Alternative: put the code inline in `initEntities()`; rejected, the generated mock test setup cannot start the server class.
3. **Idempotence by machine name.** For each of the five twin classes `initialize()` reads the existing list, groups by `machineName`, keeps the first (lowest `gemId`) per name, deletes the rest through `delete<Class>`, deletes twins whose name does not belong to that type, and creates the missing ones with `machineName`, `state` IDLE and `timestamp` = now. All other attributes come from the model defaults.
4. **Start page.** `Start` takes the five twin lists as page parameters (domain types load automatically) and a Java HWC `Start` (JSweet-safe, no streams) exposes `getTwinRows()` that merges them in process order into a fresh `List<String>` of `"<machineName>  <state>  <timestamp>"`. The page iterates the rows in their own column. Alternative: five separate iterations; rejected, process order across types would be lost.

## Risks / Trade-offs

- [Builder fails because a mandatory field is missing] → `machineName` and `timestamp` are always set; the test asserts successful creation for all five types.
- [`getXList()` returns lazily loaded or live lists that change while deleting] → copy into a plain `ArrayList` before deleting.
- [Page parameters do not auto-load as expected] → check with a SimulatedGUI test (`page.init()`) and fall back to loading in the HWC `init`.
- [Timestamp shown at start is the creation time, not a measurement] → acceptable; real values come with step 05/06.
