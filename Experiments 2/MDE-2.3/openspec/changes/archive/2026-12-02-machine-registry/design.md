# Design

## Context

`models/Dtps.umlp` holds only `GlobalStats`; `DtpsServerApplication.init()` creates it through `GlobalStatsInitializer`. The decisions "Domain model", "Identifiers" and "Machine configuration" and interpretation I-14 of `PLAN.md` apply and are not repeated. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**

- Configuration reading, naming, ordering and drawing of invented values testable without Spring or database.
- Later UI steps can order machines without repeating Table 1.2.

**Non-Goals:**

- No message processing, no counting, no health score (steps 04 and 05).
- No view of the machines (step 06 onwards).

## Decisions

### Model
Abstract `MonitoringMachine` with the attributes of Table 5.1 and enum `MachineState`; five subclasses with the attributes of Table 3.1. `rotation` is `double`, gripper `height` and `forward` are `int` (the source rule rounds to whole millimetres), the factors and the temperature are `double`, `rpm` is `int`. `forward` is a boolean on `MonitoringConveyorBelt` and an int on the gripper, as the SRS names both; the two classes are siblings.

### Two stored positions
Besides the attributes of Table 5.1 each machine stores `registrationIndex` (position in the file) and `lineIndex` (position in line order per I-14). Both are computed once at registration, so the backend and later the UI sort by a number instead of repeating Table 1.2. Alternative: derive the order from identifiers or from a table in the frontend; rejected because gemId order is not a documented contract and a second table would drift.

### Package `dtps.machines`
- `MachineConfig`: reads the JSON (Jackson, already on the classpath through Spring) from a stream into records and validates it: non-empty base topic; every type has a name, two non-negative numeric factors and a non-empty instance list; every instance suffix ends in digits; no instance twice.
- `MachineLine`: Table 1.2 as one constant list of machine ID, schedule key and slot key, plus line-order computation.
- `MachineRegistry`: creates the domain objects through the generated builders if none exist, and offers `inLineOrder()` and `findByScheduleKey(key)`.

The machine ID is the last segment of the topic. Types are mapped to subclasses by name; an unknown type is logged and skipped before indices are assigned.

### Loading the configuration
`dtps.machines.config` defaults to `classpath:machines.json`. A value with `classpath:` is read from the classpath, one with `file:` or without a prefix from the file system, always as a stream so that it works from a JAR. A missing or invalid file fails the start with a message naming the location and the problem; starting with no or half the machines would silently distort every later view.

### Completing the generated mock manager
The generator leaves the list of an abstract class unimplemented in the in-memory manager of the mock test setup (`DtpsMock` throws "Not implemented"), while the database-backed manager and the client implement it. A hand-written `dtps.DtpsMock extends DtpsMockTOP` overrides only that list as the union of the five subclass lists, so that the registry and later UI tests can load machines through `MonitoringMachine`. Alternative: have the registry concatenate the five lists itself; rejected because the "Domain model" decision binds lists through the superclass. The filtered variant of that list stays unimplemented until a step needs it. One additional test runs the registry on the generated H2 test setup, because the mock replaces persistence.

### Randomness
The registry takes a `java.util.Random`, so tests can seed it. Temperature is `43 + nextDouble() * 22` rounded to two decimals, RPM `100 + nextInt(41)`.

### Tests
Pure JUnit tests in `backend/src/test` for configuration reading, errors, display names and line order. `DtpsMockTestSetup` tests in `frontend/src/test` for registration, initial values, ranges, the lookups, an external configuration file and loading all six through `MonitoringMachine` on a client.

## Risks / Trade-offs

- [The generator may not support the equally named `forward` attributes of different type in sibling classes] -> the first build after the model change shows it; a mock-setup test reads both on a client.
- [Identifiers of the generated schema could collide on other databases] -> DTPS uses H2 only (CON-4); the schema check of the schema skill is run once anyway.
