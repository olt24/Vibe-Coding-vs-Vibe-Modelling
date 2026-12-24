# Design

## Context

Backend base from step 01 (JdbcTemplate, `schema.sql`, H2 in memory, Jackson via the web starter). PLAN.md Decisions fix the table design (single table with nullable subtype columns), the config file format and property, the line-order rule and runtime state (live objects in memory, written through to H2). SRS Tables 1.2, 3.1, 3.2, 5.1 were checked against the rendered pages (the text extraction scrambles Table 3.2).

## Goals / Non-Goals

**Goals:** registered, persisted, listable machines with exact initial values; validated configuration.
**Non-Goals:** MQTT parsing and state updates (05), message counting and factors use (06), maintenance dates (SCH-8), push to the UI (later).

## Decisions

- **Config**: `config/machines.json`, record types `MachineConfig` (`baseTopic`, `types[]`) and `MachineTypeConfig` (`type`, `co2PerEvent`, `electricityKwhPerEvent`, `instances[]`), read with Jackson `ObjectMapper` in `MachineConfigLoader`; path from `dtps.machines-file` (`@Value`, default `config/machines.json`). Validation in the loader throws `MachineConfigException` with the file path and problem; because it runs in a bean at startup, Spring aborts startup with that message. Instance suffix `Type/TypeNN` gives machine ID = last segment, which must be unique.
- **Model** (`monitoring`): abstract `MonitoringMachine` (id, machineId, name, displayName, mqttTopic, state, temperature, rpm, co2PerEvent, electricityKwhPerEvent, lastMaintenance, maintenanceDue, lineIndex, registrationIndex) with subclasses `MonitoringSortingLine`, `MonitoringVacuumGripper`, `MonitoringConveyorBelt`, `MonitoringMultiProcessing`, `MonitoringHighBay` holding the Table 3.1 attributes as plain getters/setters (public mutable state for step 05; `synchronized` access is added there). Enum `MachineState` of the seven states. JSON is flat via Jackson getters; `machineId`, `lineIndex`, `registrationIndex` are part of the object.
- **Type mapping**: type name to subclass in a `MachineTypes` switch (ConveyorBelt, HighBay, MultiProcessingwithOven, SortingLine, VacuumGripper); an unknown type fails validation (new types would need code, new instances/factors do not).
- **Line order**: `LineOrder` constant list of the six IDs; `lineIndex` is the index in that list, other machines get 6, 7, ... in registration order; the list endpoint sorts by `lineIndex`.
- **Invented values**: `new java.util.Random()` in the registry; temperature `Math.round((43 + r.nextDouble()*22) * 100) / 100.0`, RPM `100 + r.nextInt(41)`; the `Random` is injectable for tests.
- **Persistence**: table `monitoring_machine(id BIGINT identity PK, machine_id, type, name, display_name, mqtt_topic, state, temperature, rpm, co2_per_event, electricity_kwh_per_event, last_maintenance, maintenance_due, line_index, registration_index, ...subtype columns nullable)`. Subtype columns use the attribute names in snake case; the two `forward` attributes get separate columns `forward_flag BOOLEAN` (ConveyorBelt) and `forward_mm INT` (gripper). `MonitoringMachineRepository` (JdbcTemplate) inserts with `KeyHolder` to get the generated ID, updates all columns, and loads all.
- **Registry service**: `MachineRegistry` (a `@Service` run at startup via `@PostConstruct` or `ApplicationRunner`): loads config, deletes nothing (memory DB is empty at start), creates machines in file order, saves them, keeps the in-memory list; `findAll()` returns line order. Registered once per start; the live objects are the source for the API (the DB holds the persisted copy).
- **API**: `MachineController` `GET /api/machines` returning `registry.findAllInLineOrder()`.
- **Config file location in tests**: tests use `@TestPropertySource`/`@DynamicPropertySource` to point `dtps.machines-file` at a temp or test-resource file; the default file path works from the project root (Gradle `test` working directory is the project dir).
- **application.properties**: add `dtps.machines-file=config/machines.json` as documented default.

## Risks / Trade-offs

- A single table with many nullable columns is wide → accepted by PLAN.md Decisions; mapping code is explicit per subtype.
- Registration happens at startup, so `@SpringBootTest` tests each start their own context and database; machine IDs are unique per context.
- Relative default path depends on the working directory (`gradle bootRun` runs from the project root) → documented in README.
