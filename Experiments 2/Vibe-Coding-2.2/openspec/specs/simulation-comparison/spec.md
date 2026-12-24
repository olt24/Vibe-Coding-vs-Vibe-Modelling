# simulation-comparison Specification

## Purpose
Defines the comparison view of two simulation runs: choosing the runs, the compared values and their aggregation, the expandable machine results and the live updates.

## Requirements

### Requirement: Choosing two runs
The comparison view at `/simulation/comparison` SHALL let the user choose two runs from all runs and show them side by side, each in its own panel.

#### Scenario: Two panels
- **WHEN** two runs are chosen
- **THEN** two panels show the data of the chosen runs, left and right

### Requirement: Compared values
Each panel SHALL show the run's status, mode (full or partial), duration in seconds, total consumption in Wh, average consumption per machine in Wh, average throughput in pkg/h with one decimal, total downtime in seconds, processed workpieces, errors and the number of simulated machines. The average throughput SHALL be the mean over the slots that have a result, 0 if none; processed workpieces, errors and downtime SHALL be summed over the slots.

#### Scenario: AC-5
- **WHEN** the finished AC-5 run is shown
- **THEN** the panel shows average throughput 548.6, downtime 0 s, 12 processed, 0 errors, 144 Wh total, 24 Wh average and 6 machines

#### Scenario: Run without results
- **WHEN** a run in which no slot has a result yet is shown
- **THEN** the average throughput is 0.0 and the sums are 0

### Requirement: Machine results
Each panel SHALL expand to the results of every started machine: processed workpieces, errors, downtime, plant duration, real duration in ms, duration in s, consumption and throughput.

#### Scenario: Expand
- **WHEN** the panel of a finished full run is expanded
- **THEN** six machine rows are shown

### Requirement: Live comparison
Values of a running run SHALL update without a page reload.

#### Scenario: A run finishes
- **WHEN** a pushed message reports the shown run as FINISHED with 144 Wh
- **THEN** the panel shows "finished" and 144 without a reload
