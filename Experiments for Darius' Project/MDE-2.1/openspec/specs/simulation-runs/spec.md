# simulation-runs Specification

## Purpose

Defines how simulation runs exist in DTPS: starting one from its parameters, the data a run and its slots hold, how progress reaches open views, stopping, restarting and keeping runs.

## Requirements

### Requirement: A run is data
A run SHALL be held as a `Simulation` with its configuration, one slot for each machine it simulates, and for each slot that has started a result, with the attributes of SRS Table 5.1 and the results of Table 4.3. Every run, slot and result SHALL have a unique identifier, and the run's `simulationId` is that identifier as text. A slot SHALL hold its own copy of the configuration, with the name of its process.

#### Scenario: A started run
- **WHEN** a full run has been started
- **THEN** it has one configuration, six slots in line order, each with its own configuration copy naming its process (`sortItem`, `takeItemOffSortingLine`, `transportItem`, `takeItemOffConveyorBelt`, `handleItem`, `insertItem`), and a `simulationId`

### Requirement: Starting a run
Starting a run SHALL take the parameters of SRS Table 3.3 and create a run in state RUNNING with its configuration, seed and slots, and start it at once. The chances are stored from 0 to 1 and the recovery time in ms. The run records its start time as local time in the form `yyyy-MM-ddTHH:mm:ss.SSS`. Several runs MAY be active at the same time.

#### Scenario: Parameters
- **WHEN** a run is started with an error chance of 30 %, a non-recoverable share of 10 % and a recovery time of 5 s
- **THEN** its configuration holds 0.3, 0.1 and 5,000 ms

#### Scenario: Two runs at once
- **WHEN** a second run is started while the first still runs
- **THEN** both run, each with its own slots and results

### Requirement: Slots and machine keys of a run
A full run SHALL get all six slots in line order and an empty `machineKeys`. A partial run SHALL get the selected slots in line order, each once, and `machineKeys` as their slot keys in line order, separated by commas without spaces.

#### Scenario: A partial run
- **WHEN** a partial run is started with the slot keys `highBay, sortingLine`
- **THEN** it has two slots, SortingLine first, and `machineKeys` is `sortingLine,highBay`

#### Scenario: A full run
- **WHEN** a full run is started
- **THEN** `machineKeys` is empty and the slots are `sortingLine`, `vacuumGripper-1`, `conveyorBelt`, `vacuumGripper-2`, `multiProcessing` and `highBay`

### Requirement: The seed of a run
A run SHALL use the configured seed, or for a configured seed of 0 a new random integer from 1 to 2^31 - 1, and SHALL store the seed it used in its configuration.

#### Scenario: A drawn seed
- **WHEN** a run is started with seed 0
- **THEN** its configuration holds a seed between 1 and 2,147,483,647, and a second such run need not hold the same one

### Requirement: Invalid parameters create no run
A start with parameters that no run can have, such as an unknown slot key, a partial run without a slot, a speed below 1, a chance outside 0 to 100 %, a negative count or no workpiece, SHALL create nothing.

#### Scenario: Refused
- **WHEN** a run is started with an error chance of 120 %
- **THEN** no run exists afterwards that did not before

### Requirement: Slots and results while a run works
A slot SHALL be in INIT and have no result until it starts; its result SHALL be created when it starts and then show the slot's results so far. The run SHALL show its state, `countMachines`, `totalConsumption`, `avgConsumption` and `duration` as SRS Table 4.3 defines them, and its `failureReason` once it has failed.

#### Scenario: A full run in progress
- **WHEN** a full run works on its second slot
- **THEN** the first slot has finished with its result, the second has a result that is growing, and the other four are in INIT without a result

#### Scenario: AC-5
- **WHEN** a full run with 1 red and 1 blue workpiece, `COLOR_SORTED`, at speed 100 has finished
- **THEN** its state is FINISHED and its slots hold the results of SRS Table 7.2, 144 Wh in total, 24 Wh on average and 6 machines

### Requirement: Progress reaches clients
While a run works, changed values of its slots and results SHALL be visible to clients within 200 ms, and at once when a slot starts or ends and when the run ends. The run's `duration` and the action logs of its slots SHALL be updated every second, so that new log lines reach clients in batches at most 5 s apart. When a run has ended, every value SHALL be final, including the last log lines.

#### Scenario: The end of a run
- **WHEN** a run ends
- **THEN** a client that holds it sees its final state, results, duration and complete action logs at once

#### Scenario: A fast run
- **WHEN** a gripper slot processes 1,000 workpieces at speed 10,000 in a partial run
- **THEN** the run and its domain writes are finished in under 3 s

### Requirement: Stopping a run
A run SHALL be stoppable only while it is RUNNING. Stopping SHALL end the run as the simulation model describes: its slots in ERROR with their results kept, the stop logged once, and the run FAILED with the reason `Stopped by user`. Stopping a run that has ended SHALL change nothing.

#### Scenario: A running run
- **WHEN** a running run is stopped
- **THEN** it is FAILED with `Stopped by user` within 1 s, and its running slots are in ERROR

#### Scenario: An ended run
- **WHEN** a run that has finished is stopped
- **THEN** it stays as it was

### Requirement: Restarting a run
An ended run SHALL be restartable: the restart creates a new run with the same name, parameters and seed, and starts it at once, while the old run stays as it was. A run that has not ended cannot be restarted.

#### Scenario: Equal results
- **WHEN** a finished run with errors and a given seed is restarted
- **THEN** a second run exists beside the first, and when it has ended its state, failure reason and the plant results of every slot equal the first run's

#### Scenario: A running run
- **WHEN** a running run is restarted
- **THEN** no new run is created

### Requirement: Runs are kept
A run, with its configuration, slots, results and logs, SHALL stay available after it has ended, and no operation of DTPS SHALL delete one.

#### Scenario: After the end
- **WHEN** a run has ended and others are started and stopped
- **THEN** it and its data are still there, unchanged

### Requirement: Runs leave the line alone
Starting, running, stopping or restarting a run SHALL NOT change any monitored machine or the global statistics.

#### Scenario: Monitored machines
- **WHEN** runs are started, stopped and restarted
- **THEN** every monitored machine and the global statistics hold the values they held before
