# run-storage Specification

## Purpose

Defines what FT-DT stores of each simulation run, when it stores it and what it guarantees about the stored runs.

## Requirements

### Requirement: Stored when a run starts
Before a start is confirmed, FT-DT SHALL store the run with its ID, the name `Run <id>`, the start time, its parameters and the parameter vector, in the order g, `SortingLine01`, `ConveyorBelt01`, `VacuumGripper01`, `VacuumGripper02`, `MultiProcessing01`, `HighBay01`. If that fails, no run starts. (SIM-9, DAT-1)

#### Scenario: Started run
- **WHEN** a run has been started
- **THEN** the database holds its name, start time, parameters and vector, and no end time or results

#### Scenario: Storing fails at the start
- **WHEN** the run cannot be saved
- **THEN** the start is answered with an error and a message, no run is active, and the database holds nothing of it

#### Scenario: Saved but not forced to disk
- **WHEN** the run is saved but cannot be forced to disk
- **THEN** the start is answered with an error and no run is active, and what was saved stays as an interrupted run, since runs are never removed

### Requirement: Stored when a run ends
When a run ends, FT-DT SHALL store in one transaction its end time, its real duration in ms, the stored results of SRS Table 5.1, a result for each of the six machines with energy, overheating counter and processed steps, and a record of each generated package with ID, colour, creation time and completion time. Completed packages, packages per colour, average lead time and energy per package MUST NOT be stored as values of the run. (SIM-9, DAT-1, I-15)

#### Scenario: Ended run
- **WHEN** a run has ended
- **THEN** its stored values and package records agree with its results, and the four computed values follow from the records and the stored totals

#### Scenario: Energy series
- **WHEN** a run is stopped early
- **THEN** its stored energy series end at the stop time

#### Scenario: Failure while storing
- **WHEN** storing the end of a run fails part way
- **THEN** nothing of the end is stored

### Requirement: Runs are kept
Stored runs SHALL survive restarts of the backend. FT-DT MUST never delete a run: it offers no request to delete one and runs no statement that removes data. (SIM-9, DAT-1)

#### Scenario: Restart
- **WHEN** the backend is restarted after runs have been stored
- **THEN** every run, its parameters, machine results and packages are there with the same values

#### Scenario: No way to delete
- **WHEN** a client sends a DELETE request to the simulation API
- **THEN** nothing is removed and the request fails

### Requirement: Run identifiers
A run's ID SHALL be a positive number that the database generates, unique, and later runs MUST get larger IDs, so that runs are ordered by creation by their ID. (DAT-2)

#### Scenario: Across restarts
- **WHEN** runs are started before and after a restart
- **THEN** each has a larger ID than every run before it

### Requirement: Large runs
A run of 365 days with all its packages SHALL be stored completely.

#### Scenario: A year
- **WHEN** a run of 525,600 minutes ends
- **THEN** all its results and every package record are stored

### Requirement: Bound parameters
Every database statement of runs that takes a value SHALL take it as a bound parameter. (SEC-2)

#### Scenario: No built statements
- **WHEN** the backend's database code is inspected
- **THEN** it builds no statement from values and uses no statement without parameter binding
