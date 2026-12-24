# simulation-comparison Specification

## Purpose
Defines the view that puts two simulation runs side by side: how they are chosen, which values are compared and how the results of their machines are shown.

## Requirements

### Requirement: Choosing two runs
The comparison view SHALL let the user choose a run for the left and a run for the right side independently from all runs, and SHALL show on a side without a chosen run that none is chosen.

#### Scenario: Nothing chosen yet
- **WHEN** the user opens the comparison view
- **THEN** both sides say that no run is chosen

#### Scenario: Run started later
- **WHEN** a run is started while the view is open
- **THEN** it can be chosen without reloading

### Requirement: Compared values
Each side SHALL show its run's name, status, mode, duration in s, total consumption in Wh, average consumption per machine in Wh, average throughput, total downtime in s, processed workpieces, errors and number of simulated machines. Average throughput SHALL be the mean of the unrounded throughputs of the machines that have a result, shown with one decimal in pkg/h; downtime, processed workpieces and errors SHALL be sums over those machines.

#### Scenario: Full run against partial run
- **WHEN** the user compares the finished run of AC-5 with the finished run of AC-6
- **THEN** the first side shows 144 Wh, 24 Wh per machine, 548.6 pkg/h, 0 s downtime, 12 processed, 0 errors and 6 machines, and the second 120 Wh, 60 Wh and 579.6 pkg/h

#### Scenario: No results yet
- **WHEN** no machine of the chosen run has a result
- **THEN** the throughput is shown as not available and the sums are 0

### Requirement: Results of each machine
Each side SHALL be expandable and collapsible, and expanded SHALL show for every machine of its run, named by its slot key and in line order, the processed workpieces, errors, downtime, plant duration, real duration in ms and in s, consumption and throughput. A machine without a result SHALL say so.

#### Scenario: Expanded AC-5 run
- **WHEN** the user expands the side of the AC-5 run
- **THEN** its six machines show the results of Table 7.2

### Requirement: Live comparison
The values and machine results of a running run SHALL update without reloading.

#### Scenario: Running run
- **WHEN** a chosen run is still running
- **THEN** its status, duration, totals and machine results change on the view until it ends
