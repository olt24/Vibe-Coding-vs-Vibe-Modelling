# Tasks

## 1. Thermal model

- [x] 1.1 Add the Table 1.3 constants, heat levels from transfers and cooling at every multiple of 180 s. Verify: tests that receipts count and creation does not, that cooling happens at the multiples with a floor of 0, before transfers of the same instant and not at the end time.
- [x] 1.2 Add overheating: detection above the threshold, counter, reset, the two phases divided by m, the activity timer starting afterwards, blocked "when" exits, twin state and power. Verify: tests at real overheatings of the threshold, of both phase ends to the microsecond with m = 1 and another m, of ConveyorBelt01 and MultiProcessing01 whose condition holds during overheating, of what others see, of energy over one overheating and of an end during a phase.
- [x] 1.3 Show heat level, overload and counter, add the counters to the results, and report each event to a listener after the instant has settled. Verify: tests that reports match the counters, carry the transfer's time, see a settled model, and are the same for any step sizes.

## 2. Existing tests and acceptance

- [x] 2.1 Bring the tests of the previous change in line with the thermal model, without widening any limit, and extend the long-run invariants to overheating. Verify: all engine tests pass, and each changed assertion states what is now true.
- [x] 2.2 Add AC-4, AC-5 and AC-6 to `SimulationAcceptanceTest` and the "no overheating" checks to AC-2 and AC-3. Verify: all five pass within the SRS tolerances and print computed beside expected values.

## 3. Integration

- [x] 3.1 Add the thermal rules to the separate time-stepped simulator and compare it with the engine over many runs with overheating. Verify: no run differs, many overheatings are among them, and a deliberately wrong copy is noticed.
- [x] 3.2 Update the README, and run `gradle clean build` and `gradle bootRun`. Verify: the build passes, the application starts, and the README no longer says that heat is missing.

## Workflow follow-up

- Verify the change, then archive it with the delta specs synced.
