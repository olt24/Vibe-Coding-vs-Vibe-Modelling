# simulation-runs Specification

## Purpose

Keeps simulation runs as domain data: starting, stopping and restarting them by command, storing their configuration, slots, results and logs, and bringing their progress to clients while they execute.

## Requirements


### Requirement: Starting a run
The start action SHALL take every parameter of SRS Table 3.3 as a scalar argument, create a run in state RUNNING with its configuration, seed and slots, and start executing it at once. The run MUST have a name, an empty failure reason, its local start time with milliseconds, and a simulation identifier equal to its system-generated identifier. Several runs SHALL be able to execute at the same time.

#### Scenario: Full run started by command
- **WHEN** a client starts a full run with 1 red and 1 blue workpiece, COLOR_SORTED, speed 100
- **THEN** the client sees a RUNNING run that later becomes FINISHED with the slot results of SRS Table 7.2, total consumption 144 Wh, average 24 Wh and 6 machines

#### Scenario: Two runs at once
- **WHEN** a second run is started while a first one executes
- **THEN** both execute and each ends with its own results

### Requirement: Run configuration
A run SHALL own a configuration with speed modifier, error chance and non-recoverable share stored as fractions from 0 to 1, retries per workpiece, recovery time in ms, seed, red and blue workpiece counts, package order and the verbose flag. The seed MUST be the configured one, or for 0 a new random integer from 1 to 2^31 − 1.

#### Scenario: Percentages and seconds
- **WHEN** a run is started with error chance 30 %, non-recoverable share 10 % and recovery time 10 s
- **THEN** its configuration holds 0.3, 0.1 and 10,000 ms

#### Scenario: Drawn seed
- **WHEN** a run is started with seed 0
- **THEN** its configuration holds a seed from 1 to 2^31 − 1

### Requirement: Slots of a run
A run SHALL own its slots in line order: all six for a full run, the selected ones for a partial run. A full run MUST store the machine keys as an empty string, a partial run the selected slot keys in line order, comma-separated without spaces. Each slot SHALL be of its machine's type, carry the slot machine name and own a copy of the run's configuration that also holds the slot's process name.

#### Scenario: Partial run with keys out of order
- **WHEN** a partial run is started with machine keys `highBay,sortingLine`
- **THEN** it stores `sortingLine,highBay` and owns a sorting line slot and a high bay slot in that order, with process names sortItem and insertItem

### Requirement: Refusing invalid parameters
The start action SHALL create nothing and report an error for a blank name, no workpiece, a speed below 1, a negative number, more than 100,000 red or 100,000 blue workpieces, a chance or share outside 0 to 100 %, a partial run without machines, or an unknown slot key.

#### Scenario: Partial run without machines
- **WHEN** a partial run without machine keys is started
- **THEN** the action fails and no run exists

#### Scenario: Too many workpieces
- **WHEN** a run with 100,001 red workpieces is started
- **THEN** the action fails and no run exists

### Requirement: Slot progress and results
While a run executes, each slot SHALL show whether it is running, the last state it entered and its internal attributes, which start at the values of SRS Table 5.1. A slot's result SHALL be created when the slot starts, carry its own identifier and machine name, and hold the values of SRS Table 4.3. A slot that never started MUST stay in INIT without a result.

#### Scenario: Full run that fails in the first slot
- **WHEN** a full run fails permanently in the sorting line
- **THEN** only the sorting line slot has a result, the other five slots stay in INIT, the total is 2 Wh and the run counts 1 machine

#### Scenario: Internal attributes
- **WHEN** a full run with 2 workpieces has finished
- **THEN** the high bay slot has stored 2 items and its crane is at HOME

### Requirement: Run totals and ending
A run SHALL hold its total consumption, average consumption, machine count, state, failure reason and duration as defined in SRS Table 4.3. The duration MUST be updated every second while the run executes. Once a run has ended, all its slots, results and logs SHALL show their final values.

#### Scenario: Duration while running
- **WHEN** a run at speed 1 has executed for more than 2 s
- **THEN** its duration is at least 2 and it is still RUNNING

### Requirement: Action logs reach clients in batches
Each slot SHALL hold its action log as one text of at most 400 lines. New lines of a running slot MUST reach clients in batches at most 5 s apart, and the complete log MUST be there when the slot ends.

#### Scenario: Long log stored
- **WHEN** a verbose run produces more than 400 lines in a slot
- **THEN** the slot's stored log has 400 lines, the first telling how many were skipped

### Requirement: Publishing keeps the engine fast
Writing run progress into domain data SHALL NOT delay the execution of a run, and changed values MUST be written at least every 200 ms and at once at slot start, slot end and run end.

#### Scenario: Fast gripper run
- **WHEN** a partial run of one gripper with 1,000 workpieces at speed 10,000 is started with domain writes active
- **THEN** it is FINISHED with 1,000 processed workpieces in under 3 s

### Requirement: Stopping a run
The stop action SHALL stop a run that is RUNNING, which then becomes FAILED with failure reason "Stopped by user" as the simulation model defines. For an ended run the action MUST fail and change nothing.

#### Scenario: Stop a running run
- **WHEN** a running run is stopped
- **THEN** within 1 s a client sees it FAILED with reason "Stopped by user" and no slot running

#### Scenario: Stop an ended run
- **WHEN** a finished run is stopped
- **THEN** the action fails and the run stays FINISHED

### Requirement: Restarting a run
The restart action SHALL, for an ended run only, create and start a new run with the same name, parameters and seed, and keep the old run unchanged. For a running run the action MUST fail and create nothing.

#### Scenario: Restart gives the same plant results
- **WHEN** a finished run with errors and a drawn seed is restarted
- **THEN** a second run with the same seed ends in the same state with the same slot results except real durations, and the first run is unchanged

### Requirement: Runs are kept and isolated
No action SHALL delete a run, its configuration, slots, results or logs. A run MUST NOT change a monitored machine or the global metrics.

#### Scenario: Monitoring unchanged
- **WHEN** runs have been started, stopped and finished
- **THEN** every monitored machine and the global metrics have the values they had before
