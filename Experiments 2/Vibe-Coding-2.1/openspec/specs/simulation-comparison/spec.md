# simulation-comparison Specification

## Purpose

Defines the comparison view: how two simulation runs are chosen and their results shown side by side.

## Requirements

### Requirement: Choosing two runs
At `/simulation/comparison` the user SHALL choose two runs, each from all runs the backend holds, shown side by side (SIM-10).

#### Scenario: Two runs
- **WHEN** a run is chosen on each side
- **THEN** both are shown next to each other

#### Scenario: Back to the view
- **WHEN** the user leaves the view and returns
- **THEN** the chosen runs are still chosen

### Requirement: Compared values
Each side SHALL show status, mode, duration in s, total consumption in Wh, average consumption per machine in Wh (`avgConsumption`), average throughput in pkg/h with one decimal, total downtime in s, processed workpieces, errors and number of simulated machines (`countMachines`).

#### Scenario: AC-5
- **WHEN** the finished AC-5 run is shown
- **THEN** it reads 548.6 pkg/h, downtime 0 s, 12 processed, 0 errors, 144 Wh, average 24 Wh and 6 machines

### Requirement: Aggregates
Average throughput SHALL be the mean over the slots that have a result, 0 if none (I-16); downtime, processed workpieces and errors SHALL be sums over the slots.

#### Scenario: No results yet
- **WHEN** no slot of a run has a result
- **THEN** throughput reads 0.0 and the sums are 0

#### Scenario: Slots without result
- **WHEN** only one of six slots has a result
- **THEN** the mean is that slot's throughput

### Requirement: Machine results
Each side SHALL be expandable to every machine of the run with its slot key and its results: processed, errors, downtime, plant duration, real duration in ms, duration in s, consumption and throughput (Table 4.3). A machine without a result SHALL say that it has not started.

#### Scenario: Expand
- **WHEN** the side of a full run is expanded
- **THEN** six machines are listed with their results

#### Scenario: Never started
- **WHEN** a full run failed on its first machine
- **THEN** the other five read as not started

### Requirement: Live comparison
The shown values of a running run SHALL update by themselves (GEN-2, I-16).

#### Scenario: Running run
- **WHEN** a chosen run is still running
- **THEN** its values change without a reload

### Requirement: Runs that are gone
If a chosen run is no longer held by the backend, its side SHALL say so instead of showing another run.

#### Scenario: Backend restarted
- **WHEN** the backend is restarted and a new run gets the chosen identifier
- **THEN** the side says that the chosen run is gone
