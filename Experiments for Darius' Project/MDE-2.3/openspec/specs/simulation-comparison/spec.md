# simulation-comparison Specification

## Purpose

Sets two simulation runs side by side, with the totals of each run and the results of its machines.

## Requirements

### Requirement: Choosing two runs
The comparison view SHALL let the user choose two of all runs, one for each side, each independently of the other. A side without a chosen run SHALL show no values. A run created after the view was opened SHALL be offered.

#### Scenario: Nothing chosen
- **WHEN** the comparison view is opened
- **THEN** neither side shows values and both offer all runs, newest first

#### Scenario: New run
- **WHEN** a run is started while the view is open
- **THEN** both sides offer it

### Requirement: Totals of a run
Each side SHALL show the run's status, mode, duration in s, total consumption in Wh, average consumption per machine in Wh, average throughput in pkg/h with one decimal, total downtime in s, processed workpieces, errors and number of simulated machines. Throughput MUST be the mean of the unrounded throughputs of the machines that have a result, and downtime, processed workpieces and errors MUST be summed over the machines.

#### Scenario: Full run of two workpieces
- **WHEN** a finished full run with 1 red and 1 blue workpiece at speed 100 is chosen
- **THEN** its side shows finished, full, 144 Wh, 24 Wh per machine, 548.6 pkg/h, 0 s downtime, 12 processed, 0 errors and 6 machines

#### Scenario: Partial run
- **WHEN** a finished partial run of sortingLine and highBay with 2 red and 3 blue workpieces at speed 10 is chosen
- **THEN** its side shows 120 Wh, 60 Wh per machine and 579.6 pkg/h

#### Scenario: Run with errors
- **WHEN** a run whose conveyor belt had 3 errors with 30,000 ms of recovery is chosen
- **THEN** its side shows 3 errors and 30 s downtime

### Requirement: Results of the machines
Each side SHALL be expandable, collapsed at first, to every machine of the run in line order with its processed workpieces, errors, downtime in ms, plant duration in ms, real duration in ms and in s, consumption in Wh and throughput in pkg/h with one decimal. A machine that has not started SHALL be shown as not started.

#### Scenario: Expanding a side
- **WHEN** the user expands the side of the finished full run with 2 workpieces
- **THEN** six machines are listed with the values of SRS Table 7.2, and the other side stays as it was

#### Scenario: Machine that never started
- **WHEN** a side with a run that failed in the sorting line is expanded
- **THEN** the other five machines are shown as not started

### Requirement: Live values
While a chosen run executes, the values of its side and of its expanded machines SHALL change without reload.

#### Scenario: Running run
- **WHEN** a running run is chosen
- **THEN** its duration, consumption and processed workpieces grow on the page until it ends
