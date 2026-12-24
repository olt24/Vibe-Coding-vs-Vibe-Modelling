# Tasks

## 1. Domain model

- [x] 1.1 Add `MachineState`, abstract `MonitoringMachine` and its five subclasses to `models/Dtps.umlp`; verify the backend compiles and the generated schema keeps both `forward` attributes with their types

## 2. Configuration

- [x] 2.1 Add `machines.json` and the property `dtps.machines.config`; implement the configuration reader and Table 1.2 enum; verify backend tests for Table 3.2 rows and order, display names, topics, external file, unknown type and each defect

## 3. Registry

- [x] 3.1 Implement `MachineRegistry` (registration, initial values, temperature and RPM, line order, schedule keys) and call it from `DtpsServerApplication`; verify `DtpsMockTestSetup` tests for order, display names, initial values, ranges, repeated registration, lookups, an additional instance and a changed external file
- [x] 3.2 Add a client test that loads all six through `MonitoringMachine` and reads subclass attributes of both `forward` kinds; verify it passes

- [x] 3.3 Provide list queries on `MonitoringMachine` in the test mock and keep backend-only classes out of the transpiled frontend; verify a clean rebuild shows no transpiler error

## 4. Documentation and integration

- [x] 4.1 Document the machine configuration in `README.md`; verify the backend started with the documented external-file override logs the changed values
- [x] 4.2 Verify `gradle build -x testApp` passes
- [x] 4.3 Verify backend and UI start with the shipped configuration and the backend logs the six machines

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
