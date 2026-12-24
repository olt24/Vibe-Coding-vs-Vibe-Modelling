# run-charts Specification

## Purpose
Shows the results of a stored run as charts and as a per-machine energy table.

## Requirements

### Requirement: Overheating chart
The results page of a run SHALL show a bar chart of the overheating events per machine with one bar per machine in process order, taken from the stored overheating counter of each machine result.

#### Scenario: AC-5 run
- **WHEN** the results of the AC-5 run are shown
- **THEN** the chart has six bars with the values 0, 1, 1, 5, 1, 1 in the order SortingLine01, VacuumGripper02, ConveyorBelt01, VacuumGripper01, MultiProcessing01, HighBay01

### Requirement: Packages per hour chart
The results page SHALL show a bar chart of the packages per simulated hour with the labels "h0", "h1", ... and one bar per stored hour.

#### Scenario: Three hours
- **WHEN** a run stored the packages per hour 36, 34 and 16
- **THEN** the chart has the labels h0, h1, h2 with the values 36, 34, 16

### Requirement: Estimate against real
The results page SHALL show two bar charts with two bars each: estimated against real throughput in packages per hour, and estimated against real time per package in minutes.

#### Scenario: Throughput
- **WHEN** a run has estimated throughput 60 and real throughput 34.4
- **THEN** the throughput chart shows the bars 60 and 34.4

### Requirement: Energy over time chart
The results page SHALL show a line chart of the stored energy series. The x labels SHALL be minutes (1, 2, ...) if the configured duration is at most 300 minutes and hours (1, 2, ...) otherwise.

#### Scenario: Short run
- **WHEN** a run with T = 150 min has an energy series of 150 entries
- **THEN** the line chart has 150 points labelled in minutes

#### Scenario: Long run
- **WHEN** a run with T = 600 min has an energy series of 10 entries
- **THEN** the line chart has 10 points labelled in hours

### Requirement: Energy per machine chart
The results page SHALL show a bar chart of the energy per machine in Wh, one bar per machine in process order.

#### Scenario: Six bars
- **WHEN** a run is shown
- **THEN** the chart has six bars, one per machine, with the stored energy of the machine

### Requirement: Machine table
The results page SHALL show a table with one row per machine in process order: energy in Wh, share of the total energy in percent, energy per generated package in Wh (0 if no package was generated) and overheating events. The shares SHALL sum to 100 % within 0.1; if the total energy is 0, all shares are 0.

#### Scenario: Shares
- **WHEN** the AC-5 run is shown
- **THEN** the share column sums to 100 % within 0.1

#### Scenario: No packages
- **WHEN** a run generated 0 packages
- **THEN** the energy per package of every machine reads 0

### Requirement: Most overheating machines
Below the table the results page SHALL name the machine or machines with the most overheating events, all machines tied at the maximum, and name none when the maximum is 0.

#### Scenario: Single maximum
- **WHEN** the overheating counters are 0, 1, 1, 5, 1, 1
- **THEN** the line names VacuumGripper01

#### Scenario: Tie
- **WHEN** two machines share the maximum of 3
- **THEN** the line names both

#### Scenario: No overheating
- **WHEN** all counters are 0
- **THEN** the line names no machine and says there was no overheating
