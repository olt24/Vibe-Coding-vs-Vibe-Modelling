# Tasks

## 1. Domain model

- [x] 1.1 Add `MachineState`, abstract `MonitoringMachine` (Table 5.1 plus `registrationOrder`) and the five subclasses (Table 3.1) to `models/Dtps.umlp`; verify the backend and frontend code generate and compile, and check in the generated SQL how the subclasses and their equally named attributes are stored
- [x] 1.2 Complete the generated mock with a hand-written `DtpsMock` that provides the list of all monitored machines; verify the client test of 3.3 passes with it

## 2. Configuration

- [x] 2.1 Add `backend/src/main/resources/machines.json` and `MachineConfig` (parsing, validation, machine ID, display name) with backend tests for the delivered rows, values and order and for every invalid form; verify `gradle :backend:test` passes
- [x] 2.2 Add locating of `classpath:`, `file:` and plain-path settings, with tests for all three and a missing file; set `dtps.machines.config` in `application.properties`; verify `gradle :backend:test` passes

## 3. Registration and lookups

- [x] 3.1 Add `MachineRegistry` (registration with initial values and invented metrics, skipping unsupported types, lookup in line order and by schedule key) and call it from `DtpsServerApplication.initEntities()`; verify it compiles
- [x] 3.2 Add `DtpsMockTestSetup` tests: six machines in Table 3.2 order with the display names of Table 1.2, subtypes, initial values, temperature and RPM in range over many registrations; line order including additional instances; every schedule key and the not-found cases; a changed external file changing a factor and the instances; an invalid file registering nothing; verify they pass
- [x] 3.3 Add a one-client test that loads all six through `MonitoringMachine` and reads subclass attributes with identifiers and values equal to the backend's; verify it passes

## 4. Documentation

- [x] 4.1 Document the machine configuration file and how to use an external one in `README.md`; verify the documented command starts the backend with the external file
- [x] 4.2 Record the observed MontiGem behaviour for inheritance and the registry layout in the project notes of `AGENTS.md`; verify only the editable section changes

## 5. Integration checks

- [x] 5.1 Verify a clean `gradle build -x testApp` passes (through quiet-gradle)
- [x] 5.2 Verify `gradle :backend:run` starts without a new error and logs the six machines read back from the database in line order, that an invalid external file stops the start with its message, and that `gradle :frontend:runApp` serves the UI with a connected client

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
