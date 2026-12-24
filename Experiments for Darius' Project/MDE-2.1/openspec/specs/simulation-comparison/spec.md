# simulation-comparison Specification

## Purpose

Defines the comparison of two simulation runs: how the runs are chosen, which aggregated results are shown side by side and how they are computed, and how each side expands to the results of every machine.

## Requirements

### Requirement: Choosing two runs
The comparison view SHALL let the user choose one run for each of its two sides from all runs, each run offered by its `simulationId` and name, and SHALL show a side only once its run is chosen. The same run MAY be chosen for both sides. A choice SHALL stay while the list of runs changes.

#### Scenario: Nothing chosen
- **WHEN** the view is opened
- **THEN** no side shows results and both choices are empty

#### Scenario: A new run appears
- **WHEN** a run is started while the view is open
- **THEN** it is offered in both choices without reloading the page, and an existing choice is kept

### Requirement: Side by side rows
For each chosen run the view SHALL show, in rows that line up between the two sides: status, mode, duration in s, total consumption in Wh, average consumption per machine in Wh, average throughput in pkg/h with one decimal, total downtime in s, processed workpieces, errors, and the number of simulated machines.

#### Scenario: AC-5 against AC-6
- **WHEN** an AC-5 run (full, 1 red, 1 blue, speed 100) is compared with an AC-6 run (partial `sortingLine` and `highBay`, 2 red, 3 blue, speed 10)
- **THEN** AC-5 shows 144 Wh, 24 Wh per machine, 548.6 pkg/h, 0 s downtime, 12 processed workpieces, 0 errors and 6 machines, and AC-6 shows 120 Wh, 60 Wh per machine, 579.6 pkg/h and 2 machines

### Requirement: How the aggregates are computed
The total consumption, the average consumption per machine and the number of machines SHALL be those of the run. The average throughput SHALL be the unrounded mean of the throughput of the machines that have a result and be rounded to one decimal only for display; it is 0 when no machine has a result. The total downtime SHALL be the sum of the machines' downtime in ms shown in s, and the processed workpieces and the errors SHALL be the sums over the machines that have a result.

#### Scenario: Unrounded mean
- **WHEN** the throughputs of a run's machines are 800.0, 514.3, 900.0, 514.3, 252.6 and 310.3 (as unrounded values)
- **THEN** the average throughput is their mean, 548.6 to one decimal, not the mean of rounded values

#### Scenario: Machines that have not started
- **WHEN** a run's machines have not all started
- **THEN** only the machines that have a result count in the throughput mean and in the sums

#### Scenario: Downtime in seconds
- **WHEN** the machines' downtime adds up to 30,000 ms
- **THEN** the total downtime reads `30 s`; when it adds up to 1,500 ms it reads `1.5 s`

### Requirement: Machine results
Each side SHALL be expandable, and collapsed by default, to the results of every machine of the run that has a result (SRS Table 4.3), in line order: its slot key, processed workpieces, errors, downtime in ms, plant duration in ms, real duration in ms and in s, consumption in Wh and throughput in pkg/h with one decimal.

#### Scenario: Collapsed by default
- **WHEN** a run is chosen
- **THEN** only the aggregated rows are shown for it

#### Scenario: Expanding the AC-5 side
- **WHEN** the AC-5 side is expanded
- **THEN** six machines are listed in line order with the results of SRS Table 7.2: processed 2 each, plant durations 9,000, 14,000, 8,000, 14,000, 28,500 and 23,200 ms, consumption 16, 24, 12, 24, 36 and 32 Wh and throughput 800.0, 514.3, 900.0, 514.3, 252.6 and 310.3 pkg/h

#### Scenario: Expanding one side only
- **WHEN** one side is expanded
- **THEN** the other side stays as it was

### Requirement: Live values
The values of a run that works SHALL follow it without reloading the page, and the values of a run that has ended SHALL stay as they were at its end.

#### Scenario: A running run
- **WHEN** a run that works is chosen
- **THEN** its status, duration, consumption and per-machine results change while it runs, and at its end the status reads Finished or Failed with the final values
