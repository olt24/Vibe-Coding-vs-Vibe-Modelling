# simulation-run-details Specification

## Purpose
Defines what the user sees and can do for one simulation run: its summary, the progress, states and action logs of its slots, and stopping and restarting it.

## ADDED Requirements

### Requirement: Opening a run
A run in the simulation list SHALL open its details, showing the simulationId, the run name, the status summary and the mode (full or partial).

#### Scenario: Open from the list
- **WHEN** the user opens run 3 from the list
- **THEN** its details show simulationId 3, its name, summary and mode

### Requirement: Status summary
The summary SHALL read "Running for d s" while the run is RUNNING, "Completed in d s" when FINISHED, "Stopped by user after d s" when FAILED with the reason "Stopped by user", and "Failed after d s: reason" for any other failure, with d the run duration in whole seconds.

#### Scenario: Four summaries
- **WHEN** runs of 5 s are running, finished, stopped and failed with "highBay: Jam"
- **THEN** they read "Running for 5 s", "Completed in 5 s", "Stopped by user after 5 s" and "Failed after 5 s: highBay: Jam"

### Requirement: Slots
The details SHALL list every slot of the run in line order with its slot machine name and slot key, processed and total workpieces and current state. A slot that has not started SHALL show 0 processed workpieces.

#### Scenario: Two grippers
- **WHEN** a full run is open
- **THEN** six slots are listed and the two grippers are told apart by vacuumGripper-1 and vacuumGripper-2

### Requirement: Action logs
Each slot SHALL have an action log that is collapsed by default and can be expanded and collapsed. An expanded log SHALL show the slot's current window of at most 400 lines, including a "lines skipped" line when there is one. Lines of a collapsed log SHALL not be rendered.

#### Scenario: Collapsed by default
- **WHEN** the details are opened
- **THEN** no log lines are shown

#### Scenario: Long log
- **WHEN** a slot had more than 400 lines and the user expands its log
- **THEN** 400 lines are shown, the first reading "N lines skipped"

### Requirement: Live details
Open details SHALL follow the run without reloading: summary, progress and states from the pushed run, and each log from the pushed window of its slot. Older data arriving late SHALL not undo newer data: an ended run does not return to running and a log does not lose newer lines. After a lost connection is restored the details SHALL be loaded again.

#### Scenario: Run ends while open
- **WHEN** the open run finishes
- **THEN** the summary changes to "Completed in d s" and the slots show their final values

#### Scenario: Late snapshot
- **WHEN** the end of the run was pushed before an older answer with the run still RUNNING arrives
- **THEN** the details still show the ended run

### Requirement: Stop
While a run is RUNNING its details SHALL offer Stop, and not Restart. Stopping SHALL show the run as stopped. A refusal of the backend SHALL be shown as its message.

#### Scenario: Stop a long run
- **WHEN** the user stops a full run of 50 red and 50 blue at speed 1 about 5 s after the start
- **THEN** the summary reads "Stopped by user after d s" with d about 5, and the sortingLine slot is in ERROR with "Stopped by user" as its last log line

### Requirement: Restart
Once a run has ended its details SHALL offer Restart, and not Stop. Restarting SHALL show the new run in the details, and the old run SHALL stay in the list.

#### Scenario: Restart
- **WHEN** the user restarts an ended run
- **THEN** the details show a new simulationId in state running and the list holds both runs

### Requirement: Responsiveness with fast runs
Open details SHALL stay usable while a fast verbose run produces many log lines.

#### Scenario: Fast verbose run
- **WHEN** a partial run of multiProcessing and highBay with 500 red and 500 blue, verbose, at speed 10000 is open
- **THEN** the user can expand a log and close the details while it runs, and no slot shows more than 400 lines
