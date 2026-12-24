# simulation-model Specification

## Purpose

Defines how a simulated run of the line behaves: its workpieces, the work of its slots in plant time, errors and recovery, stopping, the results and action logs it produces, and that equal runs give equal results.

## Requirements

### Requirement: The batch of workpieces
A run's workpieces SHALL be numbered from 1: first the red ones, then the blue ones, in this order for `COLOR_SORTED` and shuffled by the run's seed for `RANDOM`. A workpiece keeps its number and colour. In a partial run every slot SHALL get its own copy of the batch.

#### Scenario: Sorted by colour
- **WHEN** a batch of 2 red and 3 blue workpieces is `COLOR_SORTED`
- **THEN** workpieces 1 and 2 are red and 3 to 5 are blue

#### Scenario: Random order
- **WHEN** a `RANDOM` batch is built twice from the same seed
- **THEN** both have the same order, with the same numbers of each colour and the numbers 1 to N

### Requirement: Slot processes
Each slot SHALL process its workpieces one at a time, running the transitions of SRS Table 4.1 for its slot key in order. A slot SHALL enter a transition's state when the transition succeeds, and only then SHALL the transition's effects and resets on the slot's internal attributes apply.

#### Scenario: One workpiece through a slot
- **WHEN** a vacuum gripper slot processes one workpiece without errors
- **THEN** it enters INIT, ROTATE_ARM_LEFT, GRAB_ITEM, ROTATE_ARM_RIGHT, RELEASE_ITEM and FINALIZING, after 7,000 ms of plant time, holding the item from GRAB_ITEM until RELEASE_ITEM

#### Scenario: Effects and resets
- **WHEN** the high bay stores two workpieces
- **THEN** it counts 2 stored items, and its crane is at home with an empty cantilever

### Requirement: Extra times
The sorting line SHALL take 500 ms (`TOOL_SWAP_MS`) longer for the first transition of a workpiece whose colour differs from the previous one's, the first workpiece counting as a change. Multi-processing SHALL take 500 ms longer for every transition of a red workpiece and the high bay 400 ms for every transition of a blue one. Extra time SHALL be added only to a transition that succeeds. The tool swap happens once per workpiece.

#### Scenario: Tool swaps
- **WHEN** the sorting line processes 2 red and then 3 blue workpieces without errors
- **THEN** its plant duration is 21,000 ms and it logs 2 tool swaps

#### Scenario: Colour surcharge
- **WHEN** the high bay processes 2 red and 3 blue workpieces without errors
- **THEN** its plant duration is 59,600 ms and it logs one surcharge for each blue workpiece

#### Scenario: An errored first transition
- **WHEN** the sorting line's first transition of its first workpiece fails
- **THEN** it took 500 ms of plant time, without a tool swap

### Requirement: Real time and speed
Every plant duration, including recovery, SHALL take its length divided by the speed modifier in real time. Plant durations and all results except real durations SHALL NOT depend on the speed modifier. At speed 10,000 a gripper slot SHALL process 1,000 workpieces in under 3 s (real).

#### Scenario: Real duration
- **WHEN** a partial run of the sorting line and the high bay with 2 red and 3 blue workpieces runs at speed 10
- **THEN** it ends after about 6 s (±10 % or ±1 s)

#### Scenario: A fast run
- **WHEN** a partial run of `vacuumGripper-1` with 1,000 workpieces runs at speed 10,000
- **THEN** it ends in under 3 s

### Requirement: Full runs
In a full run the six slots SHALL work one after another in line order, each processing the whole batch before the next starts. A permanent failure SHALL end the run at once; later slots do not start and stay in INIT.

#### Scenario: AC-5
- **WHEN** a full run with 1 red and 1 blue workpiece, `COLOR_SORTED`, runs at speed 100 without errors
- **THEN** it finishes after about 1 s with the slot results of SRS Table 7.2, 144 Wh in total, 24 Wh on average and 6 machines

#### Scenario: Failure at the first slot (AC-7)
- **WHEN** a full run with 1 red workpiece has an error chance of 100 % of which all are non-recoverable
- **THEN** it fails with `sortingLine: Component broke down, maintenance required` or `sortingLine: Not enough power`; only the sorting line has results (0 processed, 0 errors, 500 ms, 2 Wh, 0 pkg/h), the other five slots stay in INIT, the total is 2 Wh and 1 machine

### Requirement: Partial runs
In a partial run the selected slots SHALL work in parallel and independently. The run SHALL end when all have ended. If any failed permanently, the run SHALL fail with the reason of the failure that happened first in plant time, and of the slot first in line order when two happen at once.

#### Scenario: AC-6
- **WHEN** a partial run of `sortingLine` and `highBay` with 2 red and 3 blue workpieces, `COLOR_SORTED`, finishes
- **THEN** the sorting line shows 5 processed, 21,000 ms, 40 Wh and 857.1 pkg/h, the high bay 5 processed, 59,600 ms, 80 Wh and 302.0 pkg/h, and the run 120 Wh in total and 60 Wh on average

#### Scenario: Another slot goes on
- **WHEN** one slot of a partial run fails permanently while another has work left
- **THEN** the other slot processes its whole batch, and the run then fails

### Requirement: Errors
Each transition SHALL fail with the run's error chance, and a failure SHALL be non-recoverable with the run's non-recoverable share, with a message of the matching group of SRS Table 4.2. A recoverable error SHALL count as one error. A non-recoverable error is permanent at once and does not count.

#### Scenario: Kinds and messages
- **WHEN** errors occur with a non-recoverable share of 0 %, and of 100 %
- **THEN** the messages are `Recalibration needed` or `Overheated` and are counted, or are `Component broke down, maintenance required` or `Not enough power` and are not counted

### Requirement: Recovery and retries
A recoverable error SHALL put the slot in ERROR and wait the recovery time as downtime. Then the workpiece SHALL restart at the first transition, unless it has had more than `maxRetriesPerPackage` recoverable errors: then the failure is permanent.

#### Scenario: Retries used up (AC-8)
- **WHEN** a partial run of `conveyorBelt` with 1 red workpiece has an error chance of 100 %, all recoverable, 2 retries, 10 s recovery and speed 100
- **THEN** it fails after about 0.3 s with `conveyorBelt: Recalibration needed` or `conveyorBelt: Overheated`, with 3 errors, 30,000 ms downtime, 1,500 ms plant duration, 12 Wh, 0 processed and 0 pkg/h

#### Scenario: No retries
- **WHEN** `maxRetriesPerPackage` is 0 and a recoverable error occurs
- **THEN** the slot waits the recovery time and then fails permanently with 1 error

### Requirement: Permanent failure
A permanent failure SHALL put the slot in ERROR and end it, and fail the run with the reason `<slot machine name>: <message>`, where the slot machine names are `sortingLine`, `vacuumGripper`, `conveyorBelt`, `multiProcessing` and `highBay`; both gripper slots are `vacuumGripper`.

#### Scenario: A gripper fails
- **WHEN** `vacuumGripper-2` fails permanently with `Not enough power`
- **THEN** the run fails with `vacuumGripper: Not enough power`

### Requirement: Stopping a run
A stop SHALL end every running slot within 1 s (real) at any speed. Each of them SHALL enter ERROR and keep the results it has reached, with a `duration` of 0. A transition or recovery wait that the stop interrupts adds no time or energy; an error that started the interrupted recovery still counts. The stop SHALL be logged once, on the last slot in line order that was still running, and the run SHALL fail with `Stopped by user`. A run that has ended cannot be stopped.

#### Scenario: Stop at any speed
- **WHEN** a long run is stopped at speed 1, and another at speed 10,000
- **THEN** each has ended within 1 s, failed with `Stopped by user`

#### Scenario: Stop during recovery
- **WHEN** a slot is stopped while it waits for recovery
- **THEN** it has counted the error and added no downtime for that wait

#### Scenario: One stop line
- **WHEN** a partial run with three running slots is stopped
- **THEN** only the one last in line order logs the stop

### Requirement: Run states
A run SHALL be RUNNING from its start, FINISHED when all its slots have processed all their workpieces, and FAILED after a permanent failure or a stop. A slot is in INIT until it starts. A finished slot keeps the last state it entered, FINALIZING.

#### Scenario: A waiting slot
- **WHEN** a full run works on its first slot
- **THEN** the run is RUNNING and the other five slots are in INIT, not running, without results

### Requirement: Slot and run results
Each slot that started SHALL have the results of SRS Table 4.3 from its start, kept up to date while it runs. The real duration in whole seconds is at least 1 when the slot finishes or fails. A run SHALL report its total consumption, its number of machines (all its slots while it runs, the started ones once it has ended), its average consumption rounded down, its failure reason and its real duration in whole seconds, at least 1 at the end.

#### Scenario: Formulas
- **WHEN** a slot executed 6 transitions and had 30,000 ms of downtime
- **THEN** its consumption is 18 Wh, and its throughput is the processed workpieces per hour of plant duration plus downtime

#### Scenario: Average
- **WHEN** a run ends with 25 Wh over 2 started slots
- **THEN** its average consumption is 12 Wh

### Requirement: Action logs
Each slot SHALL keep an action log of lines that begin with the time of day, `HH:mm:ss.SSS`. It SHALL always log errors, retries, fatal errors, tool swaps, colour surcharges, the slot's end and, on one slot, a stop; with verbose logging also each workpiece started and each state entered. A log SHALL keep at most 400 lines, including one leading `<n> lines skipped` line when older lines were dropped.

#### Scenario: Quiet log
- **WHEN** a slot without extra times or errors finishes without verbose logging
- **THEN** its log holds only the line of its end

#### Scenario: A long verbose log
- **WHEN** a verbose slot produces more than 400 lines
- **THEN** its log holds 400 lines: first the number of lines skipped, then the 399 newest

### Requirement: Reproducible runs
All random draws of a run, for the workpiece order and the errors, SHALL derive from its seed, so that equal configurations with equal seeds give equal plant results: run state, failure reason, and each slot's processed workpieces, errors, downtime, plant duration, consumption and throughput.

#### Scenario: Equal seeds at different speeds
- **WHEN** a full run and a partial run with errors are each run at speed 1,000 and again at speed 10,000 with the same seed
- **THEN** each pair ends with equal plant results
