# Spec Delta

## ADDED Requirements

### Requirement: Charts of a run
The view of a finished run SHALL chart: the overheating events of each machine, in process order; the generated packages of each simulated hour, labelled "h0", "h1", …; estimated against real throughput in packages per hour; estimated against real time per package in minutes; the total energy over simulated time in Wh; and the energy of each machine in Wh.

#### Scenario: Overheating events
- **WHEN** a user opens the run of AC-5
- **THEN** six bars show 0, 1, 1, 5, 1 and 1 overheating events from `SortingLine01` to `HighBay01`

#### Scenario: Estimated against real
- **WHEN** a run has an estimated time per package of 1 min and a real one of 1.67 min
- **THEN** the two bars have these two heights, not rounded to whole numbers

#### Scenario: Short run
- **WHEN** a run's simulated duration is at most 300 min
- **THEN** its energy over time is charted per simulated minute

#### Scenario: Long run
- **WHEN** a run's simulated duration is more than 300 min
- **THEN** its energy over time is charted per simulated hour

#### Scenario: Running run
- **WHEN** the shown run is still running
- **THEN** there are no charts until it has ended

### Requirement: Machine table of a run
The view of a finished run SHALL list per machine, in process order, its energy (Wh), its share of the total energy (%), its energy per generated package (Wh, 0 if no package was generated), its overheating events and its processed steps, and name the machine or machines with the most overheating events, none if no machine overheated.

#### Scenario: Shares
- **WHEN** a run has used energy
- **THEN** the shares of the six machines add up to 100 % within 0.1

#### Scenario: One machine overheated most
- **WHEN** a user opens the run of AC-5
- **THEN** `VacuumGripper01` is named with its 5 events

#### Scenario: Tie
- **WHEN** two machines share the highest number of overheating events
- **THEN** both are named

#### Scenario: No overheating
- **WHEN** no machine overheated
- **THEN** no machine is named and the view says that none overheated
