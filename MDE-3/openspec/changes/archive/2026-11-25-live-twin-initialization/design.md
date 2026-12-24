# Design

## Context

Step 01 left an empty `initEntities()` and the generated `FtdtManager` (builders, `get<Type>List()`, `delete<Type>(gemId)`) plus `FtdtMockTestSetup` for tests. Twin types share the abstract superclasses `…Data`, but each concrete twin type has its own table and list. See `PLAN.md` section 2 for the twin hierarchy decision.

## Goals / Non-Goals

**Goals:** idempotent, testable initialisation; one catalog reused by steps 03, 05 and 06; a visible result on the Start page.

**Non-Goals:** snapshot resume (step 06), reading messages, activity samples.

## Decisions

- **Placement:** `ftdt.ingest.LiveTwinInitializer.ensureTwins()` holds the logic and `initEntities()` only calls it, so tests can call it directly against the mock setup without starting Spring. Alternative (logic inline in `initEntities()`) rejected: not unit-testable.
- **Catalog:** `ftdt.ingest.MachineCatalog` is pure Java (no manager access): an enum `MachineType` (SORTING_LINE, VACUUM_GRIPPER, CONVEYOR_BELT, MULTI_PROCESSING, HIGH_BAY), `machines()` in process order (built on `SimConstants.MACHINES`), `typeOf(name)` returning an `Optional`, and `signalsOf(type)`. Signal names are taken from SRS Table 3.1 (authoritative). PLAN step 03 abbreviates the HighBay signals as `highbayActCantileverUp/Down`; the SRS and M-1 name them `highbayActUp` and `highbayActDown`, so the SRS names are used (step 03 must follow the catalog). The catalog is checked against M-1 in one direction only: M-1 carries many signals that Table 3.1 does not use, so the test asserts that every catalog signal occurs in M-1 for a machine of that type, not the reverse.
- **Algorithm:** for each of the five twin types, read the existing list, group by `machineName`; keep the first (lowest `gemId`) twin of every valid name for that type, delete the others and any twin whose name is not mapped to that type. Then, for each machine in process order lacking a twin, create it with the type's builder with `machineName` and `timestamp` set. Defaults come from the model. `timestamp` is mandatory (`NOT NULL` column), so new twins get the creation time.
- **Start page:** `Start.gui` keeps `NavContainer` and adds an iterated list of rows built from helper lists in a `Start` HWC class that orders the twins by process order (fresh lists, no in-place mutation); the frontend Java stays JSweet-safe.
- **Logging:** `java.util.logging` line with counts of created and deleted twins.

- **Backend classes are transpiled too:** the frontend JSweet run also compiles hand-written backend sources, so backend-only classes (`MachineCatalog`, `LiveTwinInitializer`, `SimConstants`) carry `@jsweet.lang.Erased`; without it `gradle :frontend:sync_gui2java2ts` fails with an internal transpiler error. This applies to every later backend-only class.
- **Domain imports in `.gui`:** domain types are imported with the diagram name (`import Ftdt.SortingLineTwin;`), and `List<DomainType>` page parameters load and subscribe automatically.
- **Frontend rendering:** transpiled enums print as numbers, so the Start HWC writes state names out explicitly and formats the timestamp itself.

## Risks / Trade-offs

- [Mandatory `timestamp` on initial twins looks like data] → The step-06 flush overwrites it with the arrival time; documented in the spec as "creation time".
- [Builders need all mandatory fields] → Set `machineName` and `timestamp` explicitly; test asserts creation succeeds.
- [Signal names in the catalog mistyped] → Test checks every catalog signal against the signal names found in M-1.
- [JSweet `LocalDateTime` getters showed the hour one hour behind the server's local time in the browser (10:32 for 11:32 local)] → Known caveat for step 07 (cards); the Start list is informational only.
