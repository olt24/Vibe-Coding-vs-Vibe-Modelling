# simulation-comparison Specification

## Purpose
Defines the view that shows two simulation runs side by side with their aggregated and per-machine results.

## ADDED Requirements

### Requirement: Choosing runs
The comparison view SHALL let the user choose two runs, each from all runs the system holds, including running ones. A side without a chosen run SHALL show no values.

#### Scenario: Two runs
- **WHEN** the user chooses run 1 on the left and run 2 on the right
- **THEN** their values are shown side by side

### Requirement: Run values
Each side SHALL show status (running, finished, failed), mode (full, partial), duration in s, total consumption in Wh, average consumption per machine in Wh and the number of simulated machines.

#### Scenario: Acceptance run
- **WHEN** the finished full run with 1 red, 1 blue and speed 100 is chosen
- **THEN** it shows finished, full, 144 Wh total, 24 Wh average and 6 machines

### Requirement: Aggregated machine values
Each side SHALL show the average throughput (mean over the machines that have a result, in pkg/h with one decimal, 0 if none) and the total downtime in whole seconds, the processed workpieces and the errors, each summed over the machines.

#### Scenario: Acceptance aggregates
- **WHEN** the same acceptance run is chosen
- **THEN** it shows 548.6 pkg/h, downtime 0 s, 12 processed workpieces and 0 errors

#### Scenario: No results yet
- **WHEN** a run has no machine result
- **THEN** throughput is 0.0, downtime 0 s, processed 0 and errors 0

### Requirement: Machine results
Each side SHALL be expandable and collapsible to the results of every machine, collapsed by default: slot key, processed workpieces, errors, downtime in ms, plant duration in ms, real duration in ms, duration in s, consumption in Wh and throughput in pkg/h. A machine that has not started SHALL be listed without values.

#### Scenario: Expand
- **WHEN** the user expands the side of the acceptance run
- **THEN** six machines are listed, sortingLine with 2 processed, 9000 ms plant duration, 16 Wh and 800.0 pkg/h

### Requirement: Live values
The values of a chosen run that is running SHALL update without reloading the page, and SHALL be loaded again after a lost connection is restored.

#### Scenario: Running run finishes
- **WHEN** a chosen running run finishes
- **THEN** its side shows finished and the final values
