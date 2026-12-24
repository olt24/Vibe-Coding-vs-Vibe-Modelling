# Tasks

## 1. The model

- [x] 1.1 Add the entities, enums and `SimulationService` to `models/Dtps.umlp`, and the list of the abstract `SimMachine` to `DtpsMock`; verify the code generates and `gradle build -x testApp` passes, and read the generated command classes for the types they accept (enums, long, boolean), updating the design where one is not supported
- [x] 1.2 Add a mock test that builds a run with its configuration, slots and a result by the generated builders on the backend and reads it on a client, and one that writes it from a second thread; verify both pass, and if the second fails, record that the engine's writes must run on the test's thread

## 2. Publishing progress

- [x] 2.1 Add the run registry and publisher that turn engine snapshots into domain writes (creation at slot start, differences every 200 ms, duration and logs every second, final write at the end) through `DomainWriter`; verify with tests that feed recorded snapshots to it and check what is written and when, without waiting, including that unchanged values are not written again

## 3. The commands

- [x] 3.1 Implement `startSimulation`: checks, seed, run and slot creation, `machineKeys`, identifiers, engine start; verify with mock tests for a full run, a partial run in line order, the stored chances and recovery time, a seed of 0, refused parameters creating nothing, and two concurrent runs
- [x] 3.2 Implement `stopSimulation` and `restartSimulation`; verify with mock tests that a stop ends a running run as `FAILED` with `Stopped by user` and changes an ended run nothing, that a restart of an ended run keeps the old run and equals its plant results, and that a restart of a running run creates nothing
- [x] 3.3 Start the registry and publisher with the application and hand them to the commands; verify the backend starts, a run started through the generated command classes ends, and `DtpsServerApplication` stops them on shutdown

## 4. Acceptance checks

- [x] 4.1 Verify with mock tests AC-5 on a client with the results of SRS Table 7.2, that progress is visible while a run works, that an ended run is final, and that runs are never deleted
- [x] 4.2 Verify with mock tests that monitored machines and the global statistics are unchanged by runs, and that a 1,000-workpiece gripper run at speed 10,000 with domain writes finishes in under 3 s, repeated to check it is stable

## 5. Documentation

- [x] 5.1 Record the model, the service, the publisher and observed traps in the project notes of `AGENTS.md`, and the state of the project in `README.md`; verify only the editable section of `AGENTS.md` changes

## 6. Integration checks

- [x] 6.1 Verify a clean `gradle build -x testApp` passes and leaves every GUI source in place
- [x] 6.2 Verify backend and UI start, the seven views open without browser errors, a run started in the running application reaches an open browser and the backend log shows no new errors

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
