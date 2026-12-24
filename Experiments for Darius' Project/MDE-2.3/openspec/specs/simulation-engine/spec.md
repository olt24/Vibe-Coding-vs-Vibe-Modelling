# simulation-engine Specification

## Purpose

Defines how a run of the DTPS line model behaves: what its slots do, how errors and stops end them, which results and log lines come out, and that a seed fixes all of it.

## Requirements

### Requirement: Workpiece batch
A run's workpieces SHALL be numbered from 1, first the red ones and then the blue ones, and SHALL be shuffled with the run's seed only when the order is RANDOM. In a partial run every slot SHALL get its own copy of the batch.

#### Scenario: Sorted by colour
- **WHEN** a batch of 2 red and 3 blue workpieces is built with order COLOR_SORTED
- **THEN** workpieces 1 and 2 are red and 3 to 5 are blue

#### Scenario: Random order
- **WHEN** a batch is built twice with order RANDOM and the same seed
- **THEN** both have the same order of colours

### Requirement: Slot processes
Each slot SHALL run the transitions of its process in SRS Table 4.1 one workpiece after another. A transition SHALL take its plant duration, consume 2 Wh and, without an error, make the slot enter its state and apply its effect. The extra times of Table 4.1 SHALL be added to successful transitions only, the tool swap once at the first successful first transition of a workpiece with a colour change.

#### Scenario: Full run without errors
- **WHEN** a full run processes 1 red and 1 blue workpiece with order COLOR_SORTED
- **THEN** every slot has the processed workpieces, plant duration, consumption and throughput of SRS Table 7.2 and the run consumes 144 Wh, 24 Wh on average over 6 machines

#### Scenario: Extra times
- **WHEN** a partial run of sortingLine and highBay processes 2 red and 3 blue workpieces
- **THEN** sortingLine takes 21,000 ms, consumes 40 Wh and logs two tool swaps, and highBay takes 59,600 ms and consumes 80 Wh

### Requirement: Run modes
In a full run the slots SHALL work one after another in line order, each on the whole batch, and a permanent failure SHALL end the run without starting later slots. In a partial run the selected slots SHALL work in parallel and independently, and the run SHALL end when all have ended, failing with the reason of the failure that came first on the plant clock, ties going to line order.

#### Scenario: Failure in a full run
- **WHEN** a full run of 1 red workpiece has error chance 100 % and non-recoverable share 100 %
- **THEN** only sortingLine has a result, with 0 processed, 0 errors, 500 ms and 2 Wh, the other slots stay in INIT, and the run fails with a non-recoverable message of sortingLine, counting 1 machine and 2 Wh

#### Scenario: Parallel slots
- **WHEN** a partial run of several slots has one slot that fails permanently
- **THEN** the other slots finish their batch and the run fails afterwards

### Requirement: Error rolls
A transition SHALL err with the configured probability, non-recoverably with the configured share, with a message drawn from the matching group of SRS Table 4.2.

#### Scenario: Only non-recoverable errors
- **WHEN** error chance and non-recoverable share are 100 %
- **THEN** the first transition fails with "Component broke down, maintenance required" or "Not enough power"

### Requirement: Recovery and retries
A recoverable error SHALL count as one error, put the slot in ERROR and wait the recovery time as downtime, drawing 0.2 Wh per second. After that wait the failure SHALL become permanent when the workpiece has had more than the configured retries, and otherwise the workpiece SHALL restart at the first transition.

#### Scenario: Retries exhausted
- **WHEN** a partial run of conveyorBelt with 1 red workpiece has error chance 100 %, non-recoverable share 0 %, 2 retries and 10 s recovery
- **THEN** it fails with a recoverable message of conveyorBelt, with 3 errors, 30,000 ms downtime, 1,500 ms plant duration, 12 Wh, 0 processed and 0 throughput

### Requirement: Permanent failure
A non-recoverable error SHALL be permanent at once and not count as an error. A permanent failure SHALL leave the slot in ERROR and give the reason `<slot machine name>: <message>`, both gripper slots being named vacuumGripper.

#### Scenario: Gripper failure
- **WHEN** the slot vacuumGripper-2 fails permanently
- **THEN** the reason starts with "vacuumGripper: "

### Requirement: Stop
A stop SHALL end every running slot within 1 s of real time at any speed. Each SHALL enter ERROR and keep its results with duration 0, an interrupted transition or recovery wait SHALL not count, the stop SHALL be logged once on the last slot in line order that was still running, and the run SHALL fail with "Stopped by user".

#### Scenario: Stopping a full run
- **WHEN** a full run of 50 red and 50 blue workpieces at speed 1 is stopped after some seconds
- **THEN** within 1 s it has failed with "Stopped by user", and sortingLine is in ERROR with the stop as its last log line and a duration of 0

### Requirement: Slot results
Each slot that started SHALL have processed workpieces, errors, downtime, plant duration, real duration, consumption in whole Wh and throughput as defined in SRS Table 4.3.

#### Scenario: Nothing processed
- **WHEN** a slot fails before completing a workpiece
- **THEN** its throughput is 0

### Requirement: Run state and totals
A run SHALL be RUNNING from its start, FINISHED when all its slots have processed all workpieces and FAILED after a permanent failure or a stop. It SHALL have a total consumption, a number of machines (its slots, once ended the slots that started), the average consumption rounded down and, once ended, a duration in whole seconds of at least 1.

#### Scenario: Ended run
- **WHEN** a run has ended
- **THEN** its number of machines is the number of slots that started and its average consumption is the total divided by it, rounded down

### Requirement: Action log
Each slot SHALL keep timestamped log lines, always of errors, retries, fatal errors, tool swaps, colour surcharges and its end, and of a stop on one slot, and with verbose logging also of each workpiece started and each state entered. It SHALL keep at most 400 lines, one of which tells how many earlier lines were skipped.

#### Scenario: Long verbose run
- **WHEN** a verbose run logs more than 400 lines on a slot
- **THEN** the log holds 400 lines, the first saying how many lines were skipped and the last the slot's end

### Requirement: Seeded and speed-independent
All random draws of a run SHALL derive from its seed, and all results except real durations SHALL not depend on the speed modifier. Plant time SHALL take plant time divided by the speed modifier of real time.

#### Scenario: Equal seeds
- **WHEN** two runs with errors have the same parameters and seed but speeds 1,000 and 10,000
- **THEN** they end in the same state with the same reason, and every slot has equal processed workpieces, errors, downtime, plant duration and consumption

#### Scenario: Throughput of the engine
- **WHEN** a partial run of vacuumGripper-1 processes 1,000 workpieces at speed 10,000
- **THEN** it finishes in under 3 s
