# Design

## Context

See proposal.md for motivation. The "Domain model", "Identifiers", "Machine configuration" and "Date-time attributes" decisions of `PLAN.md` and Interpretation I-14 apply and are not repeated.

Observed:

- `models/Dtps.umlp` holds only `GlobalStats`. No class in this project uses inheritance or an enum yet, so how MontiGem 7.9.0 generates, stores and synchronises them is unverified. Subclasses share attribute names: `conveyorRunning` occurs in three of them, and `forward` is a boolean on the conveyor belt and a length on the gripper.
- `DtpsServerApplication.initEntities()` creates the initial data; the frontend test calls it without Spring.
- Spring's logging is a no-op here (`SLF4J: NOP`); the generated server code logs with `de.se_rwth.commons.logging.Log`.
- `DtpsMockTestSetup` has no database. Only a running backend exercises the generated H2 schema.

## Goals / Non-Goals

**Goals:**

- Inheritance proven to work in the generated code, the H2 schema and client synchronisation before later steps build on it.
- Configuration parsing that is testable without a domain manager.

**Non-Goals:**

- Applying messages to machines, counters, totals and health score (steps 04, 05).
- Showing machines in the UI (steps 06 to 08), including line order on the client side.
- Reloading the configuration while the backend runs.

## Decisions

**Attribute types.** Booleans as `boolean`; temperature, factors and `rotation` as `double`; `rpm` and the gripper's `height` and `forward` as `int`, since Table 3.1 rounds them to whole millimetres; names, topic and the two maintenance values as `String`; the state as enum `MachineState` in the order the SRS lists it. All attributes of Table 5.1 are on the abstract class, including both factors.

**Registration order is an attribute `registrationOrder` (0, 1, ...) on the abstract class.** Table 5.1 does not list it, but SRS 1.5 allows internal additions, and the order must be stored. The dashboard preview (step 07) needs it on the client. Alternatives: ordering by `gemId` (rejected: relies on how identifiers happen to be assigned); an ordered association from a holder object (rejected: Table 5.1 gives monitored machines no relations).

**Two classes in `backend/src/main/java/dtps`, split at the domain boundary.**
- `MachineConfig`: plain Java. Reads a stream with Jackson's tree model, validates, and returns the base topic and ordered entries. No domain classes, so it is tested in `backend/src/test/java`.
- `MachineRegistry`: creates the machines through the generated builders and offers the two lookups. It keeps no cache: the lookups read the machine list of the domain manager, so they work in whichever context is active. Tested with `DtpsMockTestSetup` in `frontend/src/test/java`.

**The generated test mock is completed with the TOP mechanism** (found while applying task 1.1). The real manager builds the list of an abstract class from the lists of its subclasses, and so does the SQL schema (one table per concrete class). The generated `DtpsMock` instead throws "Not implemented" for the list of an abstract class, also when a client asks for it, because the client's list command runs on that backend. A hand-written `backend/src/main/java/dtps/DtpsMock extends DtpsMockTOP` overrides only that list method and combines the subclass lists in the same order as the real manager. Single lookups already work in the mock. The filtered list stays unimplemented, as nothing uses it. Alternatives: a database test setup (rejected: `PLAN.md` and this step ask for `DtpsMockTestSetup`); binding five subclass lists (rejected: contradicts the "Domain model" decision).

**One list of supported types.** The registry maps each type name of Table 3.2 to the builder of its subtype. Parsing accepts any type name; the registry logs and skips an unmapped one (I-14), so unsupported types are still validated like the others.

**Machine ID, display name and validation.** The machine ID is the last segment of the topic. A topic must have exactly four non-empty segments, because ING-4 identifies a machine by segments 1 to 4 and anything else could never receive a message; the base topic must end in `/`. The ID must end in digits; the display number is their value, so leading zeros vanish. IDs must be unique, because lookups use them. Unknown keys are rejected so that a misspelt key cannot pass as a missing one. The whole file is validated before the first machine is created.

**Lookups.** Line order is the fixed list of the six IDs of Table 1.2; the sort puts those first in that order and everything else behind by `registrationOrder`. The schedule keys map to the same IDs. Both tables are defined once, in the registry.

**Locating the file.** `dtps.machines.config` is set to `classpath:machines.json` in `application.properties`. The value may start with `classpath:` or `file:`; anything else is a file system path. Alternative: Spring's resource loader alone; rejected because it reads a plain path such as `C:\dtps\machines.json` as a classpath resource. The file is opened as a stream, so it works inside the packaged jar. The field in the server application has the same default, so code that creates the application without Spring, such as the test, behaves like a default start.

**Start order and failure.** `initEntities()` reads the configuration first, then creates `GlobalStats` and the machines. A configuration error is thrown with the file location and the problem, which stops the Spring start.

**Visible evidence at start.** After registering, the backend reads the machines back in line order and logs one line with their display names. This is the only read of the machines from the real database in this step, since nothing in the UI shows them yet. Warnings use `Log.warn`.

**Randomness.** The registry receives a `java.util.Random`. Temperature is `43 + nextDouble() × 22`, rounded half up to two decimals; RPM is `100 + nextInt(41)`. Values are written once at registration and nothing later changes them.

**Overriding the setting at start** (found while checking task 4.1). The environment variable `DTPS_MACHINES_CONFIG` is the documented way. A program argument does not work in this application: `spring-shell-starter`, part of the template's dependencies, treats it as a shell command ("No command found") and stops the backend after it has started. This is not changed here, because the step does not cover the dependencies; it also concerns the MQTT settings of step 04.

## Risks / Trade-offs

- [Inheritance, or equal attribute names in sibling classes, may break generation, the H2 schema or deserialisation through the superclass] → The first task generates the model and checks schema and compilation; a client test and a real backend start follow. If MontiGem cannot do it, the model decision of `PLAN.md` has to change, which is a question for the user, not a silent workaround.
- [`DtpsMockTestSetup` does not exercise SQL] → The start-up read-back line and a run of the backend cover the H2 path.
- [With the delivered file inside the jar, "editing the file" means providing an external one] → Documented in `README.md`; the packaged file stays the default.
