# simulation-run-details Specification

## Purpose

Defines the details of a simulation run: how they are opened from the run list, the status summary, the slots with their results, states and action logs, and the stop and restart actions.

## Requirements

### Requirement: Details open from the run list
Selecting a run in the list on the simulation overview SHALL open the details of that run, which SHALL stay open while the run works and after it has ended, and SHALL be closable.

#### Scenario: Open and close
- **WHEN** a run is selected in the list
- **THEN** its details are shown, and after closing them the list is shown as before

### Requirement: Run summary
The details SHALL show the run's `simulationId`, its mode (full or partial) and a status summary with d the run's duration in s: `Running for d` while it works, `Completed in d` when it finished, `Failed after d: <reason>` when it failed, and `Stopped by user after d` when it was stopped (failure reason `Stopped by user`).

#### Scenario: A running run
- **WHEN** a run has worked for 12 s
- **THEN** the summary reads `Running for 12 s`

#### Scenario: A finished run
- **WHEN** a run has finished after 1 s
- **THEN** the summary reads `Completed in 1 s`

#### Scenario: A failed run
- **WHEN** a run failed after 3 s with the reason `sortingLine: Not enough power`
- **THEN** the summary reads `Failed after 3 s: sortingLine: Not enough power`

#### Scenario: A stopped run
- **WHEN** a run was stopped by the user after 5 s
- **THEN** the summary reads `Stopped by user after 5 s`

### Requirement: Slots
For each slot of the run, in line order, the details SHALL show its slot key (`sortingLine`, `vacuumGripper-1`, `conveyorBelt`, `vacuumGripper-2`, `multiProcessing`, `highBay`), the workpieces it has processed and the number of workpieces of the run (red plus blue) as `processed / total`, and its current state. A slot that has not started shows 0 processed and the state INIT.

#### Scenario: AC-6 slots
- **WHEN** the details of a finished partial run of `sortingLine` and `highBay` with 2 red and 3 blue workpieces are shown
- **THEN** two slots are listed, `sortingLine` first, each with `5 / 5` processed

#### Scenario: AC-7 slots
- **WHEN** the details of the run that failed at its first slot are shown
- **THEN** `sortingLine` is in ERROR with `0 / 1` processed and the other five slots are in INIT with `0 / 1` processed

#### Scenario: Two grippers
- **WHEN** a full run is shown
- **THEN** the two vacuum grippers are told apart by their slot keys `vacuumGripper-1` and `vacuumGripper-2`

### Requirement: Action logs
Each slot SHALL show its action log, collapsed by default and opened or closed by the user on that slot alone. A log SHALL render at most 400 lines including the line `<n> lines skipped`; an opened log SHALL follow the run and a collapsed log SHALL not be drawn.

#### Scenario: Collapsed by default
- **WHEN** the details are opened
- **THEN** no log line is shown until a slot's log is opened

#### Scenario: Opening one log
- **WHEN** the log of `sortingLine` is opened
- **THEN** its lines are shown and the other slots' logs stay collapsed

#### Scenario: A long log
- **WHEN** a slot's log holds more than 400 lines
- **THEN** at most 400 lines are rendered, the first being the `lines skipped` line

#### Scenario: AC-10 stop line
- **WHEN** a run was stopped and the log of the slot that was working is opened
- **THEN** the stop is its last line, and the slot is in ERROR

### Requirement: Stop and restart
The details SHALL offer stop only while the run is RUNNING and restart only once it has ended (FINISHED or FAILED). Stop sends `stopSimulation` and restart sends `restartSimulation` for that run; a restart creates a new run in the list and leaves this run as it was.

#### Scenario: A running run
- **WHEN** the details of a running run are shown
- **THEN** a stop action is offered and no restart action

#### Scenario: An ended run
- **WHEN** the details of a finished or failed run are shown
- **THEN** a restart action is offered and no stop action

#### Scenario: Stop
- **WHEN** the stop action is used on a run with 50 red and 50 blue workpieces at speed 1 after 5 s
- **THEN** within 1 s the run is FAILED with the reason `Stopped by user`, the summary reads `Stopped by user after 5 s`, and the stopped slot is in ERROR with the stop as its last log line

#### Scenario: Restart
- **WHEN** the restart action is used on an ended run
- **THEN** a new run with the same name, parameters and seed appears in the list, and its slots end with the same results as the first run's

### Requirement: Details follow the run
The details SHALL update while the run works without reloading the page: the summary, the slots' states and processed counts, and the logs. Details and logs SHALL remain available after the run has ended, and a page that shows a long verbose run SHALL stay responsive.

#### Scenario: A run ends
- **WHEN** the details of a running run are open and the run ends
- **THEN** the summary, the states and the logs change to their final values and the offered action changes from stop to restart

#### Scenario: A fast verbose run
- **WHEN** a verbose run with 1,000 red and 1,000 blue workpieces at speed 10,000 works while its details are open
- **THEN** the page stays responsive, new log lines appear at intervals of at most 5 s and the log shows a `lines skipped` line
