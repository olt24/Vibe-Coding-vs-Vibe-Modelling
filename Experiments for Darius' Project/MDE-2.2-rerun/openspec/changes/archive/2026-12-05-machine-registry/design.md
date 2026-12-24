# Design

## Context

`Dtps.umlp` holds only `GlobalStats`; `DtpsServerApplication` creates it after the database is ready. SLF4J has no provider in the backend, while `java.util.logging` output is visible. `PLAN.md` fixes the Decisions Domain model, Identifiers, Machine configuration and Constants, and I-14.

## Goals / Non-Goals

**Goals:** registered machines with stable names and orders that ingestion, UI and scheduling can rely on.

**Non-Goals:** processing messages (steps 04, 05), any UI (step 06 onwards), applying maintenance dates (step 18).

## Decisions

- **Model.** `abstract class MonitoringMachine` with the attributes of Table 5.1 and `MachineState state`; the five subclasses add exactly the Table 3.1 attributes. Gripper `rotation` is `double`, gripper `height` and `forward` are `int` (mm); the belt's `forward` is `boolean`. Temperature and factors are `double`, `rpm` is `int`, maintenance values are `String`.
- **Two order attributes.** `registrationIndex` and `lineIndex` are added to `MonitoringMachine` beyond Table 5.1. The line index is computed once at registration (I-14), so backend and UI sort by one stored value instead of each repeating the rule. Alternative: derive order from identifiers or topics; rejected, `gemId` order is not a contract and the UI would duplicate Table 1.2.
- **Table 1.2 in one place.** A backend enum lists machine ID, schedule key and slot key in line order.
- **Configuration.** `MachineConfiguration` is a pure reader (Jackson, already on the classpath) that validates the whole file and returns instances in file order with type, topic, display name and factors. The location accepts `classpath:`, `file:` or a plain path and is read as a stream.
- **Registry.** `MachineRegistry` creates the domain objects from a configuration and a `Random` (injectable for tests), does nothing if machines exist, and offers registration order, line order and lookup by schedule key. `DtpsServerApplication` reads `dtps.machines.config` and registers after creating `GlobalStats`.
- **Types.** The configured type name selects the subclass; `MultiProcessingwithOven` maps to `MonitoringMultiProcessing`. Unknown types are skipped with a warning (I-14).
- **Strictness.** Other defects of the file stop the start. A machine ID without a trailing number counts as a defect because the display name cannot be formed.
- **Backend-only code is erased.** The frontend build transpiles hand-written backend Java too; the classes in `dtps.machines` are annotated `@jsweet.lang.Erased`.
- **List queries on `MonitoringMachine` in the test mock.** The generated in-memory mock manager leaves list queries on abstract classes unimplemented (the database and client managers implement them), so no client in a `DtpsMockTestSetup` test could load machines through the superclass. A small hand-written `dtps.DtpsMock` (TOP mechanism) concatenates the five subclass lists. It is not erased, because the transpiled generated mock constructs it. Alternative: query the five subclasses everywhere; rejected, the Decision "Domain model" binds lists through the superclass.
- **Logging** with `java.util.logging`: one line per registered machine with topic and factors, so an external configuration can be checked from the log.
- **Tests.** Reader tests in `backend/src/test/java`; registry and client tests on `DtpsMockTestSetup` in `frontend/src/test/java` (Tests decision).

## Risks / Trade-offs

- [Sibling subclasses use `forward` with different types, and inheritance may map them to shared columns] → check the generated schema and cover both on a client by test.
- [Filtered list queries on `MonitoringMachine` stay unimplemented in the test mock] → nothing uses them yet; extend `DtpsMock` if a later step does.
- [A plain path in `dtps.machines.config` is relative to the backend's working directory] → `README.md` shows an absolute `file:` location.
