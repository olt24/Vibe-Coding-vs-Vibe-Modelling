# Tasks

## 1. Foundations

- [x] 1.1 Make the batch lazy and stop copying it in the processor, with tests for equal random order, a hundred million sorted workpieces and an order too large to hold; verify `gradle test` passes
- [x] 1.2 Add the API exceptions with their handler and `SimulationRequestReader` with tests for every rule, the defaults and machine keys; verify they pass

## 2. Storage

- [x] 2.1 Add the data records, the four tables and `SimulationRepository` with a test that stores, updates and reads full and partial runs with every internal attribute; verify it passes

## 3. Execution

- [x] 3.1 Add `RealPacer` with tests for deadlines, no accumulated delay and ending on the latch; verify they pass
- [x] 3.2 Add the run execution and `SimulationService` (seed, full and partial runs, snapshots, tick, run results, first failure) with service tests for AC-5, AC-7, AC-8, states while running and one failing parallel slot; verify they pass
- [x] 3.3 Add tests for AC-6, equal results at two speeds, several active runs, unchanged monitored machines and PER-4; verify they pass

## 4. API and documentation

- [x] 4.1 Add the controller with HTTP tests for create, list, read, 400 and 404; verify they pass
- [x] 4.2 Update `README.md` with the endpoints and an example; verify the example runs as written

## 5. Integration check

- [x] 5.1 With `gradle bootRun`, verify a `curl` POST of the AC-5 configuration returns RUNNING and `GET` shows FINISHED about 1 s later with total 144 Wh, and that an oversized random batch is refused while the backend keeps serving
- [x] 5.2 Verify `gradle build` passes
