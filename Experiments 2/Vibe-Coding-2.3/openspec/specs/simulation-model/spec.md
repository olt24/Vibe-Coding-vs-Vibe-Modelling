# simulation-model Specification

## Purpose
Defines how a simulated slot of the production line processes a batch of workpieces: the batch, the fixed process of each machine, timing, energy, errors and retries, and the results, so that equal inputs always give equal results.

## Requirements

### Requirement: Workpiece batch
A run's workpieces SHALL be numbered from 1: first the red ones, then the blue ones. For the order COLOR_SORTED they stay in that order; for RANDOM they SHALL be shuffled using the run's seed, each workpiece keeping its number and colour. Every slot SHALL get its own copy of the batch in the same order.

#### Scenario: Colour-sorted batch
- **WHEN** 2 red and 3 blue workpieces are created with COLOR_SORTED
- **THEN** the numbers 1 and 2 are red and 3 to 5 are blue, in that order

#### Scenario: Random batch is reproducible
- **WHEN** a RANDOM batch is created twice with the same seed
- **THEN** both batches have the same order, and all workpieces still carry their original number and colour

### Requirement: Machine processes
The six slots SHALL be sortingLine, vacuumGripper-1, conveyorBelt, vacuumGripper-2, multiProcessing and highBay, in that line order, with slot machine names sortingLine, vacuumGripper, conveyorBelt, multiProcessing and highBay (both grippers are vacuumGripper). Each slot SHALL run the fixed chain of transitions of SRS Table 4.1 with its durations, giving cycle times of 4,000, 7,000, 4,000, 7,000, 12,000 and 10,000 ms (sum 44,000 ms) and 4, 6, 3, 6, 9 and 8 transitions (36 in all).

#### Scenario: Cycle times
- **WHEN** the durations of each slot's transitions are added
- **THEN** the sums are 4,000, 7,000, 4,000, 7,000, 12,000 and 10,000 ms

#### Scenario: Transition counts
- **WHEN** the transitions of each slot are counted
- **THEN** the counts are 4, 6, 3, 6, 9 and 8

### Requirement: Internal attributes
Slots SHALL change their internal attributes only when a transition succeeds, as Table 4.1 states: the grippers' `itemGrabbed`; the multi-processing station's `ovenLight`, `itemInOven`, `sawRunning` and `turntablePosition` with its reset; the high bay's `itemOnCantilever`, `cranePosition` and `storedItems` with its reset. `storedItems` SHALL start at 0 in each run.

#### Scenario: Gripper cycle
- **WHEN** a gripper has completed its GRAB_ITEM transition and not yet RELEASE_ITEM
- **THEN** `itemGrabbed` is true, and false after RELEASE_ITEM

#### Scenario: Items stored
- **WHEN** the high bay has processed 2 workpieces
- **THEN** `storedItems` is 2, and its cantilever is empty and its crane at HOME

#### Scenario: No effect on a failed transition
- **WHEN** a transition fails with an error
- **THEN** its effect on the internal attributes is not applied

### Requirement: Extra times
The sorting line SHALL add 500 ms (tool swap) to the first transition of a workpiece whose colour differs from the sorting line's current tool colour, the first workpiece counting as a change. The multi-processing slot SHALL add 500 ms to every transition of a red workpiece and the high-bay slot 400 ms to every transition of a blue workpiece. Extra time SHALL be added only to a transition that succeeds, and a tool swap SHALL be applied once per workpiece, not again on retries.

#### Scenario: Tool swaps in a colour-sorted batch
- **WHEN** the sorting line processes 2 red and 3 blue workpieces in colour order
- **THEN** exactly 2 tool swaps happen

#### Scenario: Extra time not added on error
- **WHEN** the first transition of the first workpiece fails
- **THEN** no tool-swap time is added to the plant duration

### Requirement: Transition execution
A slot SHALL process its workpieces one at a time, running the transitions in order. Each executed transition SHALL advance the slot's plant clock by its duration plus any extra time, consume 2 Wh, and be subject to an error with probability `errorChancePercent` ÷ 100; without an error the slot enters the transition's state.

#### Scenario: Run without errors
- **WHEN** 1 red and 1 blue workpiece are processed with COLOR_SORTED and no errors
- **THEN** the slots' processed counts, plant durations, consumption and throughput are exactly those of this table: sortingLine 2, 9,000 ms, 16 Wh, 800.0 pkg/h; vacuumGripper-1 2, 14,000 ms, 24 Wh, 514.3 pkg/h; conveyorBelt 2, 8,000 ms, 12 Wh, 900.0 pkg/h; vacuumGripper-2 2, 14,000 ms, 24 Wh, 514.3 pkg/h; multiProcessing 2, 28,500 ms, 36 Wh, 252.6 pkg/h; highBay 2, 23,200 ms, 32 Wh, 310.3 pkg/h; all with 0 errors and 0 ms downtime

#### Scenario: Partial selection
- **WHEN** 2 red and 3 blue workpieces are processed with COLOR_SORTED by the sorting line and by the high bay
- **THEN** the sorting line has 5 processed, 21,000 ms, 40 Wh and 857.1 pkg/h, and the high bay 5 processed, 59,600 ms, 80 Wh and 302.0 pkg/h

### Requirement: Non-recoverable errors
An error SHALL be non-recoverable with probability `nonRecoverableErrorChancePercent` ÷ 100. A non-recoverable error SHALL be permanent at once and SHALL NOT count as an error. Its message SHALL be drawn from "Component broke down, maintenance required" and "Not enough power".

#### Scenario: Immediate failure
- **WHEN** the first workpiece's first transition fails with a non-recoverable error (error chance 100 %, non-recoverable 100 %)
- **THEN** the slot fails with the reason "sortingLine: Component broke down, maintenance required" or "sortingLine: Not enough power", with 0 processed, 0 errors, a plant duration of 500 ms, 2 Wh and throughput 0

### Requirement: Recoverable errors and retries
A recoverable error SHALL put the slot in state ERROR, count as one error, and add the recovery time to the slot's downtime, drawing 0.2 Wh per second of downtime. If the workpiece has then had more than `maxRetriesPerPackage` recoverable errors, the failure SHALL become permanent; otherwise the workpiece SHALL restart at the slot's first transition. The message SHALL be drawn from "Recalibration needed" and "Overheated".

#### Scenario: Retries exhausted
- **WHEN** a conveyor-belt slot with error chance 100 %, non-recoverable chance 0 %, 2 retries and 10 s recovery processes 1 red workpiece
- **THEN** it fails with the reason "conveyorBelt: Recalibration needed" or "conveyorBelt: Overheated", with 3 errors, downtime 30,000 ms, plant duration 1,500 ms, consumption 12 Wh, 0 processed and throughput 0

#### Scenario: Recovery then success
- **WHEN** a workpiece has one recoverable error and then no more
- **THEN** it restarts at the first transition, is processed, and the slot has 1 error and one recovery time of downtime

### Requirement: Permanent failure
A permanent failure SHALL leave the slot in state ERROR, end it, and give the failure reason "<slot machine name>: <message>".

#### Scenario: Reason format
- **WHEN** the vacuumGripper-2 slot fails permanently with "Not enough power"
- **THEN** its reason is "vacuumGripper: Not enough power"

### Requirement: Slot counts and times
For each slot the model SHALL provide the processed workpieces, the number of recoverable errors, the downtime in ms, and the plant duration in ms: the sum of the durations and extra times of all executed transitions, without downtime, where a failed transition counts with its duration and without extras.

#### Scenario: Plant duration of a failed transition
- **WHEN** a slot's only executed transition failed
- **THEN** the plant duration is that transition's duration, without extras and without downtime

### Requirement: Consumption and throughput
A slot's consumption SHALL be 2 Wh per executed transition plus 0.2 Wh per second of downtime, rounded to whole Wh, and its throughput SHALL be processed ÷ (plant duration + downtime) in hours, in pkg/h, or 0 if no workpiece was processed.

#### Scenario: Consumption with downtime
- **WHEN** a slot executed 3 transitions and had 30,000 ms downtime
- **THEN** its consumption is 12 Wh

#### Scenario: Throughput of an idle slot
- **WHEN** a slot processed no workpiece
- **THEN** its throughput is 0

### Requirement: Slot outcome
A slot SHALL end as FINISHED when it processed all its workpieces, as FAILED after a permanent failure, and as STOPPED when the run is stopped while it waits, in which case it SHALL be in state ERROR and keep the results reached.

#### Scenario: Finished
- **WHEN** a slot processes all workpieces without a permanent failure
- **THEN** its outcome is FINISHED

#### Scenario: Stopped while waiting
- **WHEN** the waiting mechanism reports that the run was stopped
- **THEN** the slot ends as STOPPED in state ERROR and keeps the results reached so far

### Requirement: Deterministic randomness
All random draws (workpiece order and error rolls) SHALL derive from the run's seed, and each slot SHALL draw independently of the others, so that equal parameters with equal seeds always give equal results, whatever the speed or the order in which slots are processed.

#### Scenario: Equal seeds
- **WHEN** a run with errors and RANDOM order is processed twice with the same seed
- **THEN** every slot has the same state, failure reason, processed count, error count, downtime, plant duration and consumption both times

#### Scenario: Independent slots
- **WHEN** a slot is processed alone or after other slots
- **THEN** its results are the same
