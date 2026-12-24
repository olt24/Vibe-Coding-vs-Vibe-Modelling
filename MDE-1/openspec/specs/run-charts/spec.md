# run-charts Specification

## Purpose

Defines the charts and the machine table that the run view shows for a stored simulation run.

## Requirements

### Requirement: Overheating events per machine
The run view SHALL chart the overheating events per machine as a bar chart with six bars in process order, taken from the stored results of the machines.

#### Scenario: AC-5 numbers
- **WHEN** a run with the overheating counters 0, 1, 1, 5, 1, 1 is opened
- **THEN** the chart has six bars with the values 0, 1, 1, 5, 1, 1 in process order

### Requirement: Packages per simulated hour
The run view SHALL chart the packages per simulated hour as a bar chart with one bar per hour, labelled "h0", "h1", and so on.

#### Scenario: Three hours
- **WHEN** a run with the packages per hour 36, 34, 16 is opened
- **THEN** the chart has the labels h0, h1, h2 and the values 36, 34, 16

### Requirement: Estimated against real
The run view SHALL show two bar charts with two bars each, one for the estimated and the real throughput in packages per hour and one for the estimated and the real time per package.

#### Scenario: Throughput
- **WHEN** a run with an estimated throughput of 60 and a real throughput of 55.2 packages per hour is opened
- **THEN** the throughput chart has the bars 60 and 55 labelled "Estimated" and "Real"

### Requirement: Energy over simulated time
The run view SHALL chart the total energy over the simulated time as a line chart with one point per entry of the energy series, with x labels in minutes if T is at most 300 minutes and in hours otherwise.

#### Scenario: Minutes
- **WHEN** a run with T = 5 minutes and five series entries is opened
- **THEN** the chart has five points labelled in minutes

#### Scenario: Hours
- **WHEN** a run with T = 1440 minutes and 24 series entries is opened
- **THEN** the chart has 24 points labelled in hours

### Requirement: Energy per machine
The run view SHALL chart the energy of each machine in process order as a bar chart.

#### Scenario: Six machines
- **WHEN** a run is opened
- **THEN** the chart has six bars labelled with the machine names in process order

### Requirement: Machine table
The run view SHALL show a table with one row per machine in process order and the columns energy (Wh), share of the total energy (%), energy per generated package (Wh, 0 if no package was generated) and overheating events. The shares SHALL add up to 100 % within 0.1.

#### Scenario: Shares
- **WHEN** a run with a total energy greater than 0 is opened
- **THEN** the share column adds up to 100 % within 0.1

#### Scenario: No packages
- **WHEN** a run without generated packages is opened
- **THEN** the energy per generated package of every machine is 0

### Requirement: Machines with most overheating events
Below the table the run view SHALL name the machine or machines with the most overheating events, all machines that are tied at the maximum, and SHALL name none if the maximum is 0.

#### Scenario: One machine
- **WHEN** the overheating events per machine are 0, 1, 1, 5, 1, 1
- **THEN** the line names VacuumGripper01

#### Scenario: Tie
- **WHEN** two machines share the maximum of 2 events
- **THEN** the line names both

#### Scenario: No events
- **WHEN** no machine overheated
- **THEN** the line names no machine and says that none overheated
