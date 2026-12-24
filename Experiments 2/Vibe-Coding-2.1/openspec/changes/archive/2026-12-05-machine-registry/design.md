# Design

## Context

The backend has `global_stats`, a `JdbcTemplate` repository and `schema.sql`, which drops and recreates its tables. `config/` does not exist yet. `PLAN.md` fixes the file format, the single table with a subtype per machine type, live objects with write-through, the line order and the API names (Decisions). See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- A machine model that ingestion (step 05) can update and save without changing its shape.

**Non-Goals:**
- Processing messages, counting, health score, push, UI.
- Setting maintenance dates.

## Decisions

**Configuration loading** (`config/` package). `MachineConfigurationLoader` reads the file with Jackson's tree model and checks each field itself, so every error names the place. Binding to classes was rejected: its messages are about Java types. Rules: `baseTopic` non-blank text; `types` an array; each entry has a known `type`, finite non-negative factors and an `instances` array of text; base topic plus suffix gives exactly four non-empty topic segments, because ingestion identifies a machine by segments 1 to 4; the last segment ends in digits; topics and machine IDs are unique; unknown keys are errors, so typing mistakes show. The path is `dtps.machines-file`, default `config/machines.json`, relative to the working directory.

**Failing start.** The loader throws `MachineConfigurationException`; a Spring Boot `FailureAnalyzer` turns it into the "APPLICATION FAILED TO START" report with the file and reason.

**Model** (`monitoring/`). Abstract `MonitoringMachine` and the five subclasses of Table 5.1, mutable, serialised by Jackson from their getters, so Java property names are the API names. An enum `MachineType` maps the configured type names to subclasses; a new type needs code, which MAI-1 leaves to the developer. `lastMaintenance` and `maintenanceDue` are text, holding a date or "Never"/"Unknown". The identifier is served as `id`.

**Line order.** The six IDs of Table 1.2 are a fixed list with `lineIndex` 0 to 5; other machines get 6 upward in registration order. A missing line machine leaves its index unused, so a machine's index never depends on the others.

**Table.** `monitoring_machine` holds all subtypes with nullable subtype columns. `conveyor_running` is shared by the three types that have it. `forward` needs two columns, `belt_forward` (boolean) and `gripper_forward` (integer). The state column is `machine_state`.

**Repository.** Hand-written. It keeps one list of column bindings (column, getter, setter) for the common attributes and one per subtype, and builds insert, update and select from them, so each attribute is named in one place. A separate SQL string per subtype was rejected as repetitive and easy to get out of step.

**Registry.** `MachineRegistry` registers at bean creation, before the web server accepts requests, keeps the live objects and offers them by MQTT topic for ingestion. `GET /api/machines` reads from the database.

**Random values.** Drawn through a `java.util.random.RandomGenerator` passed in, so tests can fix it.

**Tests.** Loader tests on temporary files without Spring. Spring tests with the delivered file; one with another file uses its own in-memory database name, because contexts in one JVM would otherwise recreate each other's tables.

## Risks / Trade-offs

- [The backend now depends on the working directory] -> `gradle bootRun`, tests and Playwright all run from the project root; the failure message prints the absolute path.
- [Generated SQL from column bindings is less readable than literal SQL] -> A round-trip test sets every attribute of every subtype.
