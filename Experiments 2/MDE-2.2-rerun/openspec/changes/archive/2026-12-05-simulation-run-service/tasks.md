# Tasks

## 1. Model

- [x] 1.1 Add the classes, enums, compositions and `SimulationService` to `models/Dtps.umlp`, generate, and check the schema's identifiers and column types

## 2. Backend

- [x] 2.1 Run service: validation, creation of the domain objects, seed, engine start, stop and restart
- [x] 2.2 Publisher: results at slot start, values periodically, logs and duration, end of a run
- [x] 2.3 Command implementations and application start and shutdown; extend the hand-written mock manager as needed
- [x] 2.4 Engine: end a run as FAILED after an internal fault

## 3. Tests

- [x] 3.1 Mock setup tests by command, asserting on the client: AC-5 results, partial run and its keys, two concurrent runs, refused starts
- [x] 3.2 Stop and refused stop; restart with identical seed and plant results while the old run remains; monitored machines and metrics unchanged
- [x] 3.3 Logs and duration while running; 1,000 gripper workpieces at speed 10,000 including domain writes under 3 s
- [x] 3.4 Engine test of an internal fault
- [x] 3.5 Describe starting and the data of runs in the README and the project context

## 4. Verification

- [x] 4.1 `gradle build -x testApp` passes and the GUI sources are intact
- [x] 4.2 Backend and UI start; against the running backend a run can be started, stopped and restarted
- [x] 4.3 Run the backend-reviewer and implementation-reviewer checks over the changed files
