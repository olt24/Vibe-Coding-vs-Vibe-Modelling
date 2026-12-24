# Design

## Context

`FtdtServerApplication.initEntities()` is an empty hook called after the database is initialised. Each machine type has its own `…Twin` and `…Snapshot` class below the abstract `MachineData`. `Start.gui` shows only the title. See proposal.md for motivation.

PLAN.md step 03 abbreviates the high bay actuator signals as `highbayActCantileverForward/Backward/Up/Down`. SRS Table 3.1 and the recording M-1 name the vertical ones `highbayActUp` and `highbayActDown`.

## Goals / Non-Goals

**Goals:** idempotent twin initialisation; one pure catalog that later steps reuse; a minimal visible list.

**Non-Goals:** signal processing, snapshot resume, the monitoring page (step 07 replaces `Start`).

## Decisions

1. **`ftdt.ingest.MachineCatalog`** is plain Java: a nested enum `MachineType` with the five types, an ordered, unmodifiable list of machine names, `typeOf(name)` returning an `Optional`, and `signalsOf(type)` returning an unmodifiable set. Signal names follow SRS Table 3.1 (`highbayActUp`, `highbayActDown`), not the PLAN.md abbreviation, because SRS identifiers are used verbatim.

2. **Initialisation** works on the five twin lists only, never on `MachineData`, so snapshots are out of its reach. For each machine in catalog order the candidates are the twins with that `machineName` and the matching class; the one with the lowest ID (the oldest) is kept, otherwise one is created through the generated builder. Every other twin, whether a further duplicate, a wrong class or an unknown name, is deleted through the manager's type-specific delete method. Alternative rejected: deleting and recreating all twins, which would lose values on each restart.

3. **Test access:** `initEntities()` stays `protected` in `FtdtServerApplication`; tests in package `ftdt` call it on a plain instance, without Spring.

4. **Start page binding:** `Start` takes the five twin lists as page parameters, which the generator loads and synchronises. A helper in the HWC `gui.Start` returns a fresh list in process order. Binding `List<MachineData>` was rejected because it also contains all snapshots, which grow without bound from step 06 on.

5. **Process order in the frontend** is a constant array in `gui.Start`: frontend code cannot see backend-only classes. A GUI test pins the order.

6. **Row layout:** one `GemRow` of three `GemText` per twin inside a `GemColumn`. State and timestamp text come from helpers; the timestamp is shown as `yyyy-MM-dd HH:mm:ss`. Reading the `LocalDateTime` getters directly is wrong in the browser: JSweet transpiles them to the UTC getters of a JavaScript `Date`, while the runtime parses server timestamps as local time, which shifted the display by the UTC offset. The one formatting method therefore carries a `@jsweet.lang.Replace` body using the local getters, and keeps its Java body for JVM tests. Alternative rejected: adding an offset in Java, which would be wrong on one of the two platforms.

7. **Tests use their own database.** The generated SQL test setup runs `DROP ALL OBJECTS` against the configured database, which on the test classpath would be the developer's `data/ftdt`. `backend/src/test/resources/database.properties` points tests to an in-memory H2 database. This allows one test of the initialisation against real persistence in addition to the mock tests.

## Risks / Trade-offs

- [Initialisation runs only at start, so duplicates created later stay until the next restart] → nothing but this method creates twins.
- [An environment variable `database_url` overrides the test database too] → documented in `AGENTS.md`; it is unset in normal development and CI.
- [Machine order is stated twice, backend catalog and start page] → tests assert both; step 07 builds the monitoring page on the same helper idea.
