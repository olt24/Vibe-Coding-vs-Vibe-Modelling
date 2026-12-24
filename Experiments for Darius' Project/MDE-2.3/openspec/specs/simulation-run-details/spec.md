# simulation-run-details Specification

## Purpose

Shows what happens inside a simulation run and lets the user stop and restart it.

## Requirements

### Requirement: Opening the details of a run
The run list SHALL let the user open the details of any run, also of an ended one. The details SHALL show the simulation identifier and the mode of the run (full or partial).

#### Scenario: Open from the list
- **WHEN** the user opens a run in the list
- **THEN** the details of exactly that run are shown with its identifier and mode

### Requirement: Status summary
The details SHALL summarise the status of the run with its duration d in s as "running for d s", "completed in d s", "failed after d s" followed by the failure reason, or "stopped by user after d s".

#### Scenario: Running
- **WHEN** the shown run is running
- **THEN** the summary reads "running for d s" and d follows the run

#### Scenario: Finished
- **WHEN** the shown run has finished
- **THEN** the summary reads "completed in d s"

#### Scenario: Failed
- **WHEN** the shown run has failed with the reason "sortingLine: Not enough power"
- **THEN** the summary reads "failed after d s: sortingLine: Not enough power"

#### Scenario: Stopped
- **WHEN** a full run with 50 red and 50 blue workpieces at speed 1 is stopped 5 s after its start
- **THEN** within 1 s the summary reads "stopped by user after d s" with d about 5

### Requirement: Slots of a run
The details SHALL show the slots of the run in line order, each with its slot key, its processed and total workpieces and its current state.

#### Scenario: Full finished run
- **WHEN** the details of a finished full run with 1 red and 1 blue workpiece are shown
- **THEN** the six slots are listed from sortingLine to highBay, each with 2 of 2 workpieces and the state FINALIZING

#### Scenario: Slots that never started
- **WHEN** a full run has failed permanently in the sorting line
- **THEN** the other five slots show 0 processed workpieces and the state INIT

### Requirement: Action logs in the details
Each slot SHALL offer its action log, collapsed until the user shows it. A view MUST render at most 400 lines per slot, including the line that tells how many were skipped. A shown log SHALL stay shown while the run changes.

#### Scenario: Collapsed by default
- **WHEN** the details are opened
- **THEN** no log is shown

#### Scenario: Long log
- **WHEN** the user shows the log of a slot of a verbose run that has produced more than 400 lines
- **THEN** at most 400 lines are shown, the first telling how many were skipped

### Requirement: Live and lasting details
Open details SHALL change without reload while the run executes, new log lines appearing at most 5 s apart, and a fast verbose run MUST NOT freeze the page. After the run ends its details and logs SHALL stay available.

#### Scenario: Fast verbose run
- **WHEN** a verbose full run with 1,000 red and 1,000 blue workpieces at speed 10,000 is watched with a log shown
- **THEN** the page keeps responding, the log changes at least every 5 s while the run executes and ends with a "lines skipped" line at its head

#### Scenario: After the end
- **WHEN** the details of an ended run are opened again later
- **THEN** its summary, slots and logs are shown

### Requirement: Stopping and restarting
The details SHALL offer stop only while the run is running and restart only when it has ended. Stop SHALL call the stop action, restart the restart action, which creates a new run and keeps the old one.

#### Scenario: Running run
- **WHEN** the details of a running run are shown
- **THEN** stop is offered and restart is not

#### Scenario: Restart
- **WHEN** the user restarts an ended run
- **THEN** a new run with the same name, parameters and seed appears in the list and the old one stays
