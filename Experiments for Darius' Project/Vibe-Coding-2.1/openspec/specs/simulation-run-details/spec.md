# simulation-run-details Specification

## Purpose

Defines the details of one simulation run in the UI: its summary, its slots with their action logs, and stopping and restarting it.

## Requirements

### Requirement: Opening the details
Each run in the list SHALL open its details, which show the run's name, `simulationId` and mode (full or partial) and follow the run live until closed (SIM-5, GEN-2).

#### Scenario: Open
- **WHEN** the details of run 3 are opened
- **THEN** they show identifier 3, its name and its mode

### Requirement: Status summary
The details SHALL read `Running for d`, `Completed in d`, `Failed after d: <failure reason>` or, for the reason `Stopped by user`, `Stopped by user after d`, with d the run's `duration` in whole seconds. The summary SHALL stay visible while the rest of the details scrolls.

#### Scenario: Four texts
- **WHEN** runs are running, finished, failed and stopped with a duration of 5
- **THEN** they read `Running for 5 s`, `Completed in 5 s`, `Failed after 5 s: <reason>` and `Stopped by user after 5 s`

#### Scenario: AC-10
- **WHEN** a long run is stopped after about 5 s
- **THEN** within 1 s the summary reads `Stopped by user after 5 s`

#### Scenario: Reading a lower log
- **WHEN** the user scrolls to the end of the details of a full run
- **THEN** the summary is still on screen

### Requirement: Slots
For each slot the details SHALL show its name with its slot key, processed and total workpieces, current state and its action log, collapsed until the user opens it.

#### Scenario: Two grippers
- **WHEN** a full run is shown
- **THEN** both grippers read `vacuumGripper` and differ by their slot keys

### Requirement: Action logs
An open log SHALL show the stored lines and then replace them with every pushed window of that slot, rendering at most 400 lines including the line about skipped ones (SIM-7, PER-5). A stored window loaded later than a pushed one SHALL NOT replace it.

#### Scenario: Live log
- **WHEN** a running slot logs new lines
- **THEN** its open log shows them without a reload

#### Scenario: Late answer
- **WHEN** a window is pushed while the stored run is still loading
- **THEN** the pushed lines stay

### Requirement: Fast runs stay usable
A fast run with verbose logging SHALL NOT freeze the UI; the lines of a collapsed log SHALL NOT be rendered (PER-5).

#### Scenario: Verbose and fast
- **WHEN** a partial run of `multiProcessing` and `highBay` with 500 red and 500 blue workpieces, verbose, at speed 10,000 is watched with open logs
- **THEN** the UI stays responsive, each log has at most 400 lines and shows a line about skipped lines

### Requirement: Stop
While a run is RUNNING its details SHALL offer Stop, and no Restart (SIM-6).

#### Scenario: Stopped
- **WHEN** Stop is used
- **THEN** the run ends and its stopped slot's log ends with `Stopped by user`

### Requirement: Restart
Once a run has ended its details SHALL offer Restart, and no Stop. Restart SHALL open the new run and leave the old one listed (SIM-6).

#### Scenario: Restarted
- **WHEN** an ended run is restarted
- **THEN** the details show the new run and the list holds both

### Requirement: Refusals and lost runs
A refused action SHALL show the backend's message. If the shown run is no longer held by the backend, the details SHALL say so instead of showing another run.

#### Scenario: Backend restarted
- **WHEN** the backend is restarted while details are open
- **THEN** they say that the run is gone
