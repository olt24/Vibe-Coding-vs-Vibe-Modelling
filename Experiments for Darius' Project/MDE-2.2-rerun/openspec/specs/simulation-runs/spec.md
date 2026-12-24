# simulation-runs Specification

## Purpose

Defines how simulation runs are started, stopped and restarted, what is kept of every run and how the progress of running ones reaches the clients.

## Requirements

### Requirement: Starting a run
Starting a run with the parameters of Table 3.3 SHALL create a run in state RUNNING with its configuration, seed and slots and start it at once. A full run SHALL get all six slots in line order, a partial run the selected ones in line order. A configured seed of 0 SHALL be replaced by a new random integer from 1 to 2^31 - 1. Several runs SHALL be able to be active at the same time.

#### Scenario: Full run
- **WHEN** a client starts a full run of 1 red and 1 blue workpiece at speed 100
- **THEN** the client sees a RUNNING run with six slots, and about a second later a FINISHED run with the results of Table 7.2, 144 Wh in total, 24 Wh on average and 6 machines

#### Scenario: Partial run
- **WHEN** a client starts a partial run naming highBay and sortingLine
- **THEN** the run has those two slots in line order and lists the keys as `sortingLine,highBay`

#### Scenario: Two runs at once
- **WHEN** a second run is started while a first is running
- **THEN** both progress and end with their own results

### Requirement: Refused configurations
A start with a blank name, no workpiece, a value outside the ranges of Table 3.3, an unknown slot key or a partial run without machines SHALL be refused and create nothing.

#### Scenario: Partial run without machines
- **WHEN** a client starts a partial run naming no machine
- **THEN** the command reports an error and no run exists

### Requirement: What is kept of a run
A run SHALL hold the attributes of Table 5.1: `simulationId`, name, state, failure reason, mode, slot keys (empty for a full run), start time, duration, totals and machine count, its configuration with chances as 0 to 1 and the recovery time in ms, and its slots. A run SHALL stay available after it ends and no operation of DTPS SHALL delete it.

#### Scenario: Configuration of a run
- **WHEN** a client starts a run with error chance 10 % and recovery time 10 s
- **THEN** the run's configuration holds 0.1 and 10,000 ms

### Requirement: Slots and their results
Each slot of a run SHALL hold its own copy of the configuration naming its process, its state, running flag, internal attributes and action log. A slot SHALL get a result, with its own identifier, when it starts.

#### Scenario: Slot that never started
- **WHEN** a full run fails in its first slot
- **THEN** only that slot has a result and the others are in INIT

### Requirement: Progress reaches the clients
While a run is RUNNING its slots' values and results SHALL reach the clients at least at every slot start and end, its duration SHALL be updated every second and new log lines SHALL reach the clients in batches at most 5 s apart. Everything SHALL be complete when a client sees the run ended.

#### Scenario: Running run
- **WHEN** a run has been running for some seconds
- **THEN** the client sees its duration in seconds and the log lines written so far

#### Scenario: Fast run with writes
- **WHEN** a partial run of vacuumGripper-1 with 1,000 workpieces runs at speed 10,000
- **THEN** the client sees it FINISHED with all 1,000 processed in under 3 s

### Requirement: Stopping a run
A RUNNING run SHALL be stoppable; stopping a run that is not RUNNING SHALL be refused.

#### Scenario: Stop
- **WHEN** a client stops a running run
- **THEN** within 1 s it is FAILED with reason `Stopped by user`, and the stop is in a slot's log

#### Scenario: Stop of an ended run
- **WHEN** a client stops a finished run
- **THEN** the command reports an error and the run is unchanged

### Requirement: Restarting a run
An ended run SHALL be restartable as a new run with the same name, parameters and seed, while the old run stays. Restarting a RUNNING run SHALL be refused.

#### Scenario: Restart
- **WHEN** a client restarts a finished run that drew its seed
- **THEN** there is a second run with the same name and seed that ends with the same plant results, and the first is unchanged

### Requirement: Runs leave monitoring alone
A run SHALL NOT change a monitored machine or the global metrics.

#### Scenario: After a run
- **WHEN** a run has ended
- **THEN** every monitored machine and the global metrics have the values they had before
