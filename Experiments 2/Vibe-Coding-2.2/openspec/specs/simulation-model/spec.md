# simulation-model Specification

## Purpose
Defines the simulation model of Chapter 4 as a deterministic library: the workpiece batch, the six slot processes, extra times, the error and retry model, the slot results, the pacer for all waiting, and a single-threaded reference runner for full and partial runs.

## Requirements

### Requirement: Workpiece batch
A run's workpieces SHALL be numbered from 1: first `redPackagesCount` red ones, then `bluePackagesCount` blue ones, shuffled with the run's seed when the order is RANDOM, the numbers staying with their workpieces. Every slot SHALL get its own copy of the batch.

#### Scenario: Colour-sorted order
- **WHEN** a batch of 2 red and 3 blue workpieces is created with COLOR_SORTED
- **THEN** workpieces 1 and 2 are red and 3 to 5 are blue, in that order

#### Scenario: Random order is reproducible
- **WHEN** a RANDOM batch is created twice with the same seed
- **THEN** both batches are identical, and each has the numbers 1 to N with the right colours

### Requirement: Slot processes
Each of the six slots SHALL run the fixed process of Table 4.1 in line order sortingLine, vacuumGripper-1, conveyorBelt, vacuumGripper-2, multiProcessing, highBay, with cycles 4,000, 7,000, 4,000, 7,000, 12,000 and 10,000 ms (sum 44,000 ms) and 4, 6, 3, 6, 9 and 8 transitions. The slot machine names SHALL be sortingLine, vacuumGripper, conveyorBelt, multiProcessing and highBay, both grippers being vacuumGripper.

#### Scenario: Cycles
- **WHEN** the catalog is read
- **THEN** the cycles and transition counts are as above

### Requirement: Internal attributes
A successful transition SHALL apply its effect on the slot's internal attributes (itemGrabbed; ovenLight, itemInOven, sawRunning, turntablePosition; itemOnCantilever, cranePosition, storedItems) as Table 4.1 states, including the resets of multiProcessing and highBay. An effect SHALL NOT apply when the transition fails. storedItems SHALL start at 0 in each run.

#### Scenario: Gripper
- **WHEN** a gripper workpiece passes GRAB_ITEM and RELEASE_ITEM
- **THEN** itemGrabbed is true after the first and false after the second

#### Scenario: High bay storage
- **WHEN** a high-bay slot processes 3 workpieces
- **THEN** storedItems is 3 and the cantilever and crane are back at their reset values

### Requirement: Extra time
A transition SHALL take its duration plus extra time only when it succeeds. Slots other than the sorting line, multiProcessing and highBay SHALL have no extra time.

#### Scenario: Failed transition
- **WHEN** a transition of a red multiProcessing workpiece fails
- **THEN** it takes only its duration, without the 500 ms surcharge

### Requirement: Tool swap
The sorting line SHALL add TOOL_SWAP_MS (500 ms) to the first successful transition of a workpiece whose colour differs from the colour of its tool (none at the start), once per workpiece, and log one line per swap.

#### Scenario: Two swaps
- **WHEN** the sorting line processes 2 red and 3 blue workpieces in colour-sorted order
- **THEN** it logs exactly 2 tool swaps and its plant duration is 21,000 ms

### Requirement: Colour surcharges
multiProcessing SHALL add 500 ms to every successful transition of a red workpiece and highBay 400 ms to every successful transition of a blue workpiece, logging one line per such workpiece.

#### Scenario: Surcharge line
- **WHEN** multiProcessing processes 2 red workpieces
- **THEN** it logs one surcharge line per workpiece and each workpiece takes 12,000 + 9 x 500 ms

### Requirement: Error roll
Each executed transition SHALL consume 2 Wh and roll an error with probability `errorChancePercent`. An error SHALL be non-recoverable with probability `nonRecoverableErrorChancePercent` and recoverable otherwise, its message drawn uniformly from Table 4.2. A non-recoverable error SHALL be permanent at once and not count as an error.

#### Scenario: Non-recoverable error
- **WHEN** the first transition fails non-recoverably
- **THEN** the slot fails at once with 0 errors, 500 ms plant duration and 2 Wh

### Requirement: Recoverable errors and retries
A recoverable error SHALL put the slot in ERROR, count as one error and wait the recovery time as downtime (0.2 Wh per second). If the workpiece has then had more than `maxRetriesPerPackage` recoverable errors, the failure SHALL become permanent; otherwise the workpiece SHALL restart at its first transition.

#### Scenario: Recoverable errors until permanent
- **WHEN** every transition fails recoverably with 2 retries and a recovery time of 10 s
- **THEN** the slot has 3 errors, 30,000 ms downtime, 1,500 ms plant duration and 12 Wh, and fails with a recoverable message

### Requirement: Permanent failure reason
A permanent failure SHALL put the slot in ERROR and end it, with the reason "<slot machine name>: <message>".

#### Scenario: Reason format
- **WHEN** the conveyor belt slot fails with "Overheated"
- **THEN** the reason is "conveyorBelt: Overheated"

### Requirement: Slot results
A slot SHALL report processed workpieces, errors, downtime, plant duration (the sum of durations and extra times of all executed transitions, without downtime), consumption (2 Wh per executed transition plus 0.2 Wh per second of downtime, rounded to whole Wh) and throughput (processed workpieces per hour of plant duration plus downtime, 0 if none).

#### Scenario: Colour-sorted run of the sorting line
- **WHEN** the sorting line processes 1 red and 1 blue workpiece
- **THEN** it reports 2 processed, 9,000 ms, 16 Wh and 800.0 pkg/h

### Requirement: Deterministic randomness
All randomness of a run SHALL derive from its seed: the batch order, and one random generator per slot seeded from the run seed and the slot's line index. Equal seeds SHALL give equal results.

#### Scenario: Equal seeds
- **WHEN** a run with errors and RANDOM order is simulated twice with seed 42
- **THEN** every slot's results, failure reason and log are equal

### Requirement: Stopping and pacing
All waiting SHALL go through a pacer that receives the model time (plant duration plus downtime) after each executed transition and each recovery wait, and can end the slot. A slot ended by the pacer SHALL be in ERROR and keep the results it has reached.

#### Scenario: Stop
- **WHEN** the pacer ends the slot during the third transition
- **THEN** the slot is in ERROR, keeps its results and logs that it ended

### Requirement: Reference runner
A single-threaded runner SHALL simulate a full run (slots one after another in line order, each over its own copy of the batch, ending at the first permanent failure so later slots never start) and a partial run (selected slots independently). It SHALL report FINISHED or FAILED, the failure reason and the results of the started slots.

#### Scenario: Full run of Table 7.2
- **WHEN** a full run of 1 red and 1 blue workpiece in colour-sorted order is simulated without errors
- **THEN** the six slots report 9,000, 14,000, 8,000, 14,000, 28,500 and 23,200 ms, the total is 144 Wh, the average 24 Wh, 6 machines and the average throughput 548.6 pkg/h

#### Scenario: Full run fails in the first slot
- **WHEN** every transition fails non-recoverably in a full run
- **THEN** the run is FAILED with a "sortingLine: ..." reason, only the sorting line has a result and the total is 2 Wh

#### Scenario: Partial run with two slots
- **WHEN** a partial run of sortingLine and highBay with 2 red and 3 blue workpieces is simulated
- **THEN** the slots report 21,000 and 59,600 ms, 40 and 80 Wh, 857.1 and 302.0 pkg/h, the total is 120 Wh and the average throughput 579.6 pkg/h

### Requirement: Partial run failure
In a partial run the run SHALL fail with the reason of the failed slot with the smallest model time at failure (plant duration plus downtime), ties going to the earlier slot in line order.

#### Scenario: First failure
- **WHEN** two selected slots fail permanently at different model times
- **THEN** the run's reason is that of the slot that failed earlier in model time

### Requirement: Run-level results
The runner SHALL report total consumption, average consumption rounded down, the number of started slots, and the average throughput over the slots with a result (0 if none).

#### Scenario: Averages
- **WHEN** a run's slots consumed 120 Wh in two slots
- **THEN** the average consumption is 60 Wh and the machine count 2
