# run-list Specification

## Purpose

Defines the page that lists the stored simulation runs, newest first, in windows of 50 that are loaded on demand.

## Requirements

### Requirement: Runs page in the navigation
The application SHALL offer a page "Runs" reachable from the navigation entry "Runs".

#### Scenario: Navigation entry
- **WHEN** a user looks at the navigation
- **THEN** it contains the entry "Runs" that opens the run list

### Requirement: Runs newest first
The run list SHALL show the stored runs in descending order of their ID, each with name, start time, real duration and a parameter summary.

#### Scenario: Three runs
- **WHEN** three runs are stored
- **THEN** the list shows them with the newest (highest ID) first

### Requirement: Parameter summary
The parameter summary of a run SHALL read "s = <speed multiplier>, g = <package generation interval>, <n> machines with m ≠ 1.0", where n counts the six machine power multipliers that are not equal to 1.0.

#### Scenario: One changed machine
- **WHEN** a run has only the multiplier of VacuumGripper01 set to 2.0
- **THEN** its summary contains "1 machines with m ≠ 1.0"

### Requirement: Windowed loading
The run list SHALL load only the runs of the window it shows: the newest 50 (`RUN_PAGE_SIZE`), and a button "Show more" SHALL add 50 more; it SHALL never load all runs.

#### Scenario: Many runs
- **WHEN** more than 50 runs are stored
- **THEN** the list shows 50 runs and a button "Show more"

#### Scenario: Show more
- **WHEN** the user presses "Show more"
- **THEN** the list shows the next 50 older runs as well

### Requirement: Loading time
The first page of the run list SHALL load in under 3 seconds with 20,000 stored runs (PER-5).

#### Scenario: Twenty thousand runs
- **WHEN** 20,000 runs are stored and the first window is loaded
- **THEN** loading takes less than 3 seconds

### Requirement: Opening a run
Selecting a run in the list SHALL open the page `gui/RunView/<id>` of that run.

#### Scenario: Select a row
- **WHEN** the user selects a run in the list
- **THEN** the run view of that run opens
