# simulation-engine Specification

## Purpose

Defines how a simulated run of the production line behaves: its workpieces, processes, errors, stop, results and action log, independent of how runs are stored or shown.

## Requirements

### Requirement: Workpiece batch
A run's workpieces SHALL be numbered from 1, first all red then all blue, and SHALL be shuffled with the run's seed only when the order is RANDOM. In a partial run every slot SHALL get its own copy of the batch.

#### Scenario: Sorted colours
- **WHEN** a batch of 2 red and 3 blue workpieces is COLOR_SORTED
- **THEN** workpieces 1 and 2 are red and 3 to 5 blue, in that order

#### Scenario: Random order
- **WHEN** the order is RANDOM
- **THEN** the same seed gives the same order and the batch keeps its colours and numbers

### Requirement: Processes of the slots
Each slot SHALL process its workpieces one at a time through the transitions of Table 4.1 in order, advancing its plant clock by each duration plus extra time, applying the effects and resets of a transition only when it succeeds. Extra time SHALL be added only to a successful transition: the tool swap once per colour change at the first successful first transition, a colour surcharge on every successful transition of the colour concerned.

#### Scenario: Full run of one red and one blue workpiece
- **WHEN** a full run of 1 red and 1 blue workpiece, COLOR_SORTED, without errors ends
- **THEN** it is FINISHED with the slot results of Table 7.2, total consumption 144 Wh, average 24 Wh and 6 machines

#### Scenario: Partial run of sorting line and high bay
- **WHEN** a partial run of sortingLine and highBay with 2 red and 3 blue workpieces ends
- **THEN** sortingLine has 5 processed, plant duration 21,000 ms, 40 Wh, 857.1 pkg/h and 2 tool-swap log lines, highBay 5 processed, 59,600 ms, 80 Wh and 302.0 pkg/h, total 120 Wh and average 60 Wh

### Requirement: Run modes
In a full run the slots SHALL work one after another in line order, each on the whole batch, and a permanent failure SHALL end the run at once. In a partial run the selected slots SHALL work in parallel and independently until all have ended; if any failed permanently the run SHALL fail with the reason of the failure earliest on the plant clock, ties by line order.

#### Scenario: Failure in the first slot of a full run
- **WHEN** a full run of 1 red workpiece has error chance 100 % and non-recoverable share 100 %
- **THEN** it fails with `sortingLine: ` and a non-recoverable message, only sortingLine has a result (0 processed, 0 errors, 500 ms, 2 Wh, 0 pkg/h), the other five slots stay in INIT, total 2 Wh and 1 machine

#### Scenario: One failing slot of a partial run
- **WHEN** one slot of a partial run fails permanently while others still work
- **THEN** the others complete their batch and the run then fails with the first failure's reason

### Requirement: Run and slot states
A run SHALL be RUNNING from its start, FINISHED when all its slots processed all workpieces and FAILED after a permanent failure or a stop. A slot SHALL be in INIT until it starts.

#### Scenario: Before the start of a later slot
- **WHEN** a full run is working on its first slot
- **THEN** the run is RUNNING and the other slots are in INIT without a result

### Requirement: Errors
Every executed transition SHALL consume 2 Wh and fail with the configured error chance. A failure SHALL be non-recoverable with the configured share and recoverable otherwise, its message drawn from the matching group of Table 4.2. A non-recoverable error SHALL be permanent at once and not count as an error.

#### Scenario: Non-recoverable error
- **WHEN** the first transition of a slot fails non-recoverably
- **THEN** the slot fails at once with 0 errors and 2 Wh

### Requirement: Recovery and permanent failure
A recoverable error SHALL put the slot in ERROR, count as one error and wait the recovery time as plant-time downtime drawing 0.2 Wh per second. Then the failure SHALL become permanent if the workpiece has had more recoverable errors than the retries allowed, else the workpiece SHALL restart at the first transition. A permanent failure SHALL put the slot in ERROR, end it and give the reason `<slot machine name>: <message>`, both grippers named `vacuumGripper`.

#### Scenario: Retries exhausted
- **WHEN** a partial run of conveyorBelt with 1 red workpiece has error chance 100 %, non-recoverable share 0 %, 2 retries and 10 s recovery
- **THEN** it fails with `conveyorBelt: ` and a recoverable message, 3 errors, 30,000 ms downtime, 1,500 ms plant duration, 12 Wh, 0 processed and 0 pkg/h

### Requirement: Stop
A stop SHALL end every running slot within 1 s of real time at any speed, put it in ERROR, keep the results it reached with duration 0, count no interrupted transition and no unfinished recovery time, log the stop once on the last slot in line order that was still running and fail the run with `Stopped by user`.

#### Scenario: Stop at any speed
- **WHEN** a run at speed 1 or 10,000 is stopped
- **THEN** it has ended within 1 s

#### Scenario: Stop of a partial run
- **WHEN** a partial run with several running slots is stopped
- **THEN** each is in ERROR with duration 0 and exactly one log, that of the last of them in line order, ends with the stop

#### Scenario: Stop during a recovery wait
- **WHEN** a run is stopped while a slot waits for recovery
- **THEN** the error counts and its recovery time is not added to the downtime

### Requirement: Results
For each slot that started the run SHALL give processed workpieces, errors, downtime, plant duration, real duration in ms and in whole seconds (at least 1, 0 after a stop), consumption in whole Wh and throughput in pkg/h as defined in Table 4.3, updated while the slot runs; and for the run its duration, total consumption, machine count (the slots, once ended the started slots), average consumption rounded down and failure reason.

#### Scenario: Real duration follows the speed
- **WHEN** the full run of one red and one blue workpiece runs at speed 100
- **THEN** it takes about 1 s of real time

### Requirement: Results independent of speed and timing
All random draws of a run SHALL derive from its seed, and plant durations and all results except real durations SHALL NOT depend on the speed modifier.

#### Scenario: Equal seeds at different speeds
- **WHEN** two full runs, or two partial runs, with errors and the same configuration and seed run at speed 1,000 and 10,000
- **THEN** they end in the same state with the same reason and every slot has the same processed workpieces, errors, downtime, plant duration and consumption

### Requirement: Speed of fast runs
At speed 10,000 a gripper slot SHALL process 1,000 workpieces in under 3 s of real time.

#### Scenario: Thousand workpieces
- **WHEN** a partial run of vacuumGripper-1 with 1,000 workpieces runs at speed 10,000
- **THEN** it finishes in under 3 s

### Requirement: Action log
Each slot SHALL keep a log of timestamped lines. It SHALL always log errors, retries, fatal errors, tool swaps, colour surcharges, the slot's end and a stop, and with verbose logging also each workpiece started and each state entered. A log SHALL hold at most 400 lines, of which the first then reads `<n> lines skipped`.

#### Scenario: Long verbose log
- **WHEN** a verbose run produces more than 400 lines in a slot
- **THEN** the slot's log holds 400 lines: one saying how many were skipped and the 399 newest

#### Scenario: Quiet log
- **WHEN** a run without errors and verbose logging ends
- **THEN** a slot's log holds only its tool swaps, colour surcharges and its end

### Requirement: Internal faults
A run whose engine fails unexpectedly SHALL end as FAILED with the reason `Internal error`, with none of its slots left running.

#### Scenario: Fault while running
- **WHEN** an unexpected error occurs inside a running run
- **THEN** the run ends FAILED with `Internal error` and reports its end
