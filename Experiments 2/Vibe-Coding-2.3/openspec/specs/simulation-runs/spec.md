# simulation-runs Specification

## Purpose
Defines how simulation runs are started, executed in scaled real time, finished or failed, and what they keep, so that results can be read while a run is active and after it ends.

## Requirements

### Requirement: Start a run
Starting a run SHALL create it in state RUNNING with its configuration, its seed and its slots, and start it at once. The seed SHALL be the configured one, or for 0 a new random integer from 1 to 2^31 − 1. A full run SHALL get all six slots in line order and a partial run the selected ones in line order. Several runs MAY be active at the same time.

#### Scenario: Seed 0 draws a seed
- **WHEN** a run is started with seed 0
- **THEN** the run's seed is an integer between 1 and 2^31 − 1

#### Scenario: Full and partial slots
- **WHEN** a full run and a partial run of `highBay,sortingLine` are started
- **THEN** the full run has six slots in line order, and the partial run has sortingLine and highBay in that order

#### Scenario: Parallel runs
- **WHEN** two runs are started one after the other
- **THEN** both are RUNNING until they end

### Requirement: Full run order
In a full run the slots SHALL work one after another in line order, each processing the whole batch before the next starts. A permanent failure SHALL end the run at once, and later slots SHALL NOT start.

#### Scenario: Sequential slots
- **WHEN** a full run is executing
- **THEN** a slot starts only after the previous slot has finished

#### Scenario: Failure ends the run
- **WHEN** the sorting line fails permanently in a full run
- **THEN** the run is FAILED, and the other five slots stay in state INIT with no result

### Requirement: Partial run parallelism
In a partial run the selected slots SHALL work in parallel and independently. The run SHALL end when all of them have ended; if any failed permanently, it SHALL fail with the reason of the failed slot with the smallest model time at failure (plant duration plus downtime), the earlier slot in line order on a tie.

#### Scenario: Parallel slots
- **WHEN** a partial run of two slots with different cycle times is executing
- **THEN** both slots work at the same time, and the run ends after the longer one

#### Scenario: First failure
- **WHEN** two slots fail at different model times
- **THEN** the run's failure reason is the one of the slot that failed at the smaller model time

### Requirement: Run state
A run SHALL be RUNNING from its start, FINISHED when all its slots have processed all workpieces, and FAILED after a permanent failure. A slot SHALL be in state INIT until it starts.

#### Scenario: Finished
- **WHEN** all slots of a run process all workpieces
- **THEN** the run is FINISHED with an empty failure reason

#### Scenario: Failed
- **WHEN** a slot fails permanently
- **THEN** the run is FAILED with the failure reason "<slot machine name>: <message>"

### Requirement: Scaled real time
A slot's plant time SHALL take plant time ÷ speed modifier of real time, paced against absolute deadlines measured from the slot's start so that waiting does not accumulate delay, and a slot SHALL end only when it has reached its final model time.

#### Scenario: Acceptance run
- **WHEN** a full run of 1 red and 1 blue workpiece, COLOR_SORTED, runs at speed 100
- **THEN** it is FINISHED after about 1 second real time

#### Scenario: Downtime takes time
- **WHEN** a conveyor-belt run with 3 recoverable errors of 10 s recovery ends at speed 100
- **THEN** it took about 0.3 seconds real time

#### Scenario: Fast gripper
- **WHEN** a gripper slot processes 1,000 workpieces at speed 10,000
- **THEN** it takes less than 3 seconds real time

### Requirement: Speed independence
Plant durations and all results except the real durations SHALL NOT depend on the speed modifier.

#### Scenario: Two speeds
- **WHEN** the same configuration is run at speed 100 and at speed 10,000
- **THEN** all slots have the same processed counts, errors, downtime, plant durations, consumption and throughput

### Requirement: Slot results
Each slot that has started SHALL have a result with processedPackagesCount, totalPackagesCount, errorCount, downtimeMs, simulatedDurationMs, realDurationMs (the slot's wall-clock time), consumption, throughput and duration. The duration SHALL be the real duration in whole seconds rounded down and at least 1, set when the slot ends. A slot that has not started SHALL have no result.

#### Scenario: Short slot
- **WHEN** a slot ends after 0.4 s real time
- **THEN** its realDurationMs is about 400 and its duration is 1

#### Scenario: Unstarted slot
- **WHEN** a slot never started
- **THEN** it has no result and its state is INIT

### Requirement: Run results
A run SHALL have a duration in whole seconds since its start, updated every second while it runs and at least 1 at its end; a totalConsumption equal to the sum of its slots' consumption in Wh; a countMachines equal to its number of slots while running and, once it ends, the number of slots that started; an avgConsumption equal to totalConsumption ÷ countMachines rounded down; and a failureReason that is empty or the reason of the failure.

#### Scenario: Acceptance totals
- **WHEN** the full run of 1 red and 1 blue workpiece finishes
- **THEN** totalConsumption is 144 Wh, avgConsumption is 24 Wh, countMachines is 6, and the slot results are those of the model (sortingLine 16 Wh, vacuumGripper-1 24, conveyorBelt 12, vacuumGripper-2 24, multiProcessing 36, highBay 32)

#### Scenario: Average throughput
- **WHEN** the slot throughputs of that run are averaged
- **THEN** the mean is 548.6 pkg/h

#### Scenario: Partial totals
- **WHEN** the partial run of sortingLine and highBay with 2 red and 3 blue workpieces finishes at speed 10
- **THEN** it takes about 6 seconds, totalConsumption is 120 Wh, avgConsumption 60 Wh, and the average throughput 579.6 pkg/h

#### Scenario: Failed first slot
- **WHEN** a full run fails in its first slot
- **THEN** countMachines is 1, totalConsumption is that slot's consumption, and only that slot has a result

### Requirement: Persistence and retention
A run, its configuration, its slots and their results SHALL be stored in the database with generated unique identifiers, SHALL be kept current while the run is active and written when a slot or the run ends, and SHALL never be deleted.

#### Scenario: Read after the end
- **WHEN** a run has ended and is read later
- **THEN** its final state, results and failure reason are returned

#### Scenario: Unique ids
- **WHEN** several runs with their slots are stored
- **THEN** every run and every slot has its own identifier

### Requirement: Independence of monitoring
A run SHALL NOT change any monitored machine.

#### Scenario: Run beside monitoring
- **WHEN** a run is executing
- **THEN** the monitored machines keep the state and values that messages gave them

### Requirement: Stop a run
While a run is RUNNING it SHALL be possible to stop it. Every running slot SHALL end within 1 second of real time at any speed, also while waiting for a recovery time, enter state ERROR and keep the results it has reached, with duration 0. The run SHALL become FAILED with the failure reason "Stopped by user", even if another slot of a partial run had already failed, and in a full run later slots SHALL NOT start.

#### Scenario: Stop a full run
- **WHEN** a full run of 50 red and 50 blue workpieces at speed 1 is stopped 5 seconds after its start
- **THEN** within 1 second it is FAILED with the reason "Stopped by user", the sorting line is in ERROR with duration 0, the other five slots are still in INIT, and the run's duration is about 5 seconds

#### Scenario: Stop during a recovery wait
- **WHEN** a slot is waiting through a 60-second recovery time at speed 1 and the run is stopped
- **THEN** the slot and the run end within 1 second

#### Scenario: Earlier failure and stop
- **WHEN** one slot of a partial run has already failed and the run is stopped while another still works
- **THEN** the run's reason is "Stopped by user"

#### Scenario: Results kept
- **WHEN** a running slot is stopped after 3 workpieces
- **THEN** its result keeps processed 3, its errors, downtime, plant duration and consumption, and its duration is 0

### Requirement: Stopping an ended run
Stopping a run that has ended SHALL change nothing.

#### Scenario: Ended run
- **WHEN** a stop is requested for a finished run
- **THEN** the run is unchanged

### Requirement: Restart a run
An ended run SHALL offer a restart: a new run with the same name, parameters, machines and seed, started at once, while the old run stays unchanged. A run that is still RUNNING SHALL NOT be restarted.

#### Scenario: Same results
- **WHEN** a finished run with seed 42, errors and RANDOM order is restarted
- **THEN** the new run ends in the same state with the same failure reason, and each slot has the same processed workpieces, errors, downtime, plant duration and consumption

#### Scenario: Old run stays
- **WHEN** a run is restarted
- **THEN** both runs are listed, the old one with its original results

#### Scenario: Running run
- **WHEN** a restart is requested for a RUNNING run
- **THEN** it is refused and no run is created
