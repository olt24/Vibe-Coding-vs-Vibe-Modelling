# Tasks

## 1. Domain model

- [x] 1.1 Add `MachineState`, abstract `MonitoringMachine` and the five subclasses to `models/Dtps.umlp`; verify the build generates them and the schema has no identifiers colliding within 63 bytes

## 2. Configuration and registry

- [x] 2.1 Add `machines.json`, the `dtps.machines.config` property, `MachineConfig` and its loading; verify backend tests for the shipped rows and order, external and classpath locations and every validation error
- [x] 2.2 Add `MachineLine`; verify backend tests for line order including an additional instance, and for the schedule keys
- [x] 2.3 Add `MachineRegistry` and call it from `DtpsServerApplication`; verify `DtpsMockTestSetup` tests for order, display names, topics, factors, initial values, temperature and RPM ranges, repeated registration, unknown type, schedule-key lookup and a changed external configuration
- [x] 2.4 Add a `DtpsMockTestSetup` test with one client loading all six through `MonitoringMachine` and reading subclass attributes including both kinds of `forward`; verify it passes
- [x] 2.5 Document the machine configuration in `README.md`; verify the documented external-file start registers machines from that file

## 3. Integration checks

- [x] 3.1 Verify `python .agents/skills/quiet-gradle/scripts/quiet-gradle.py build -x testApp` passes
- [x] 3.2 Verify backend and UI start, the backend log shows the six registered machines and the seven views still work

## Workflow follow-up

- Verify the change with `openspec-verify-change`.
- Archive the change with `openspec-archive-change`.
