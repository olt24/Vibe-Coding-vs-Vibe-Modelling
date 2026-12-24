# Spec Delta

## Purpose

Lets a user find any stored simulation run and read its parameters and results.

## ADDED Requirements

### Requirement: Run list
A page "Runs" SHALL list the stored runs newest first, by descending run ID, each with its name, start time, real duration and the parameter summary "s = <s>, g = <g>, <n> machines with m ≠ 1.0", where n counts the `machinePowerMultipliers` other than 1.0. It SHALL show the newest `RUN_PAGE_SIZE` (50) runs and offer 50 more while older ones exist.

#### Scenario: Newest first
- **WHEN** three runs are stored
- **THEN** the list shows the one started last at the top

#### Scenario: Summary
- **WHEN** a run was configured with s = 2, g = 1.0 and only `VacuumGripper01` at 2.0
- **THEN** its summary reads "s = 2, g = 1.0, 1 machines with m ≠ 1.0"

#### Scenario: More than a page
- **WHEN** 60 runs are stored
- **THEN** 50 are listed with a button "Show more", and after pressing it all 60 are listed and the button is gone

#### Scenario: A run starts
- **WHEN** a run is started while the list is open
- **THEN** it appears at the top without a reload

#### Scenario: Many stored runs
- **WHEN** 20,000 runs are stored
- **THEN** the first page of the list is loaded within 3 s

### Requirement: Opening a run
Selecting a run in the list SHALL open `gui/RunView/<id>` of that run.

#### Scenario: Selecting a row
- **WHEN** a user selects a run
- **THEN** the view of that run opens

### Requirement: Run view
The view of a run SHALL show its parameters (simulated duration T in minutes, s, g and the multiplier of each machine by name) and its stored results: expected and generated packages, estimated and real throughput, estimated and real time per package, packages per simulated hour, total energy, energy per package (total energy ÷ generated packages, 0 if none) and per machine its energy, overheating counter and processed steps.

#### Scenario: A finished run
- **WHEN** a user opens a finished run
- **THEN** its parameters and results are shown

#### Scenario: No package
- **WHEN** a run generated no package
- **THEN** its energy per package reads 0

#### Scenario: Running run
- **WHEN** the shown run is still running
- **THEN** the view says so, and shows the results once the run has ended, without a reload

### Requirement: Unknown run
Opening a run ID that does not exist SHALL show the message "Run not found".

#### Scenario: Unknown ID
- **WHEN** a user opens `gui/RunView/999999` and there is no such run
- **THEN** the page shows "Run not found" and no results
