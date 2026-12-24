# simulation-run-details-view Specification

## Purpose
Defines the details dialog of a simulation run: the summary and slot rows, Stop and Restart, live logs from REST and WebSocket, and the limits that keep long logs from freezing the page.

## Requirements

### Requirement: Run details dialog
Selecting a run in the simulation list SHALL open a details dialog showing the `simulationId`, a status summary, the mode (full or partial) and, per slot in line order, its name together with its slot key, the processed and total workpieces, its current state and its action log, collapsed by default.

#### Scenario: Slots
- **WHEN** the details of a finished full run with 1 red and 1 blue workpiece are open
- **THEN** six slots are shown with name and slot key, "2 / 2" processed, and a collapsed log each

#### Scenario: The two grippers
- **WHEN** both vacuum grippers are shown
- **THEN** their slot keys vacuumGripper-1 and vacuumGripper-2 tell them apart

### Requirement: Status summary
The summary SHALL read "Running for d" while RUNNING, "Completed in d" when FINISHED, "Failed after d: <failure reason>" when FAILED, and "Stopped by user after d" when the failure reason is "Stopped by user", with d the run's duration in whole seconds.

#### Scenario: Four texts
- **WHEN** runs are RUNNING with duration 12, FINISHED with 1, FAILED "Fatal" with 3 and stopped with 5
- **THEN** the summaries are "Running for 12 s", "Completed in 1 s", "Failed after 3 s: Fatal" and "Stopped by user after 5 s"

### Requirement: Stop and restart
The dialog SHALL offer Stop while the run is RUNNING and Restart once it has ended. Stop SHALL end the run through the backend; Restart SHALL start a new run with the same parameters, open the new run's details and leave the old run listed.

#### Scenario: Stop a run
- **WHEN** Stop is pressed in the details of a running run
- **THEN** the dialog shows "Stopped by user after" and offers Restart

#### Scenario: Restart
- **WHEN** Restart is pressed
- **THEN** the details of a new RUNNING run are shown and the list has both runs

### Requirement: Live logs
The details SHALL load the run with its logs from the REST interface and then follow the WebSocket: each `simulation` message replaces the run data and each `simulationLog` message replaces its slot's window. After a reconnect they SHALL be reloaded.

#### Scenario: Log window replaced
- **WHEN** a `simulationLog` message arrives for a slot with a new window
- **THEN** the slot's log shows exactly that window

### Requirement: Log display limits
A slot SHALL render at most 400 lines, including a "lines skipped" line, and only while its log is expanded, so that a fast run with verbose logging does not freeze the page.

#### Scenario: Long verbose run
- **WHEN** a partial run of multiProcessing and highBay with 500 red and 500 blue workpieces, verbose log and speed 10000 has finished and a log is expanded
- **THEN** at most 400 lines are shown, the first being a "lines skipped" line, and the page stays responsive
