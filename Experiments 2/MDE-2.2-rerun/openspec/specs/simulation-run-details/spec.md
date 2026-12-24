# simulation-run-details Specification

## Purpose

Defines what the user sees of one simulation run on the simulation overview, how it stays current and which actions the run offers.

## Requirements

### Requirement: Opening a run
Every run in the list SHALL be openable to its details, which SHALL stay open while the run changes, also when it leaves the current filter or moves in the list, until the user closes them.

#### Scenario: Run leaves the filter
- **WHEN** the list is filtered by running and the opened run finishes
- **THEN** its details stay open and show the finished run

### Requirement: Run summary
The details SHALL show the `simulationId`, the mode, the total and average consumption, the number of machines and a status summary with the run duration d: `running for d`, `completed in d`, `failed after d` followed by the failure reason, or `stopped by user after d`.

#### Scenario: Four summaries
- **WHEN** a running, a finished, a failed and a stopped run are opened
- **THEN** each shows its own summary

#### Scenario: Stopped run
- **WHEN** a full run of 50 red and 50 blue workpieces at speed 1 is stopped after 5 s
- **THEN** within 1 s its summary reads stopped by user after about 5 s, and the sorting line is in ERROR with the stop as its last log line and a duration of 0 s

### Requirement: Slots of a run
The details SHALL show the slots in line order, each with its slot key, processed and total workpieces, current state and, once it has started, its errors, downtime, plant duration, real duration, consumption and throughput.

#### Scenario: Results of a full run
- **WHEN** the full run of 1 red and 1 blue workpiece at speed 100 has finished
- **THEN** the six slots show the values of Table 7.2, with total consumption 144 Wh, average 24 Wh and 6 machines

#### Scenario: Slot that never started
- **WHEN** a full run failed in its first slot
- **THEN** the other slots show 0 processed, INIT and no results

### Requirement: Action logs
Each slot's action log SHALL be collapsed until the user shows it, SHALL then follow new lines and SHALL render at most 400 lines including the line that says how many were skipped.

#### Scenario: Collapsed by default
- **WHEN** the user opens a run
- **THEN** no log is shown until the user asks for one

#### Scenario: Fast verbose run
- **WHEN** a verbose run of 1,000 red and 1,000 blue workpieces at speed 10,000 is open with a log shown
- **THEN** the page stays responsive, new lines appear at most 5 s apart and a lines skipped line is shown

### Requirement: Stop and restart
The details SHALL offer stop only while the run is RUNNING and restart only once it has ended. A restart SHALL leave the opened run as it is.

#### Scenario: Running run
- **WHEN** the opened run is running
- **THEN** only stop is offered

#### Scenario: Restart an ended run
- **WHEN** the user restarts an ended run
- **THEN** a new run with the same name appears in the list and the opened one is unchanged
