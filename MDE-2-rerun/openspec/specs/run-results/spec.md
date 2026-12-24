# run-results Specification

## Purpose

Defines the results a simulation run yields, from package counts and throughput to energy per machine and over time (SRS Table 4.3).

## Requirements

### Requirement: Package counts and rates
For a run with configured duration T and interval g the results SHALL give expected packages ⌈T ÷ g⌉, generated packages N, completed packages, estimated throughput as expected ÷ (T ÷ 60) rounded down, real throughput N ÷ (T ÷ 60), estimated time per package T ÷ max(expected, 1) rounded down and real time per package T ÷ max(N, 1), times in minutes.

#### Scenario: Interval that does not divide T
- **WHEN** T = 10 min and g = 3
- **THEN** 4 packages are expected

#### Scenario: Acceptance run AC-4
- **WHEN** a run with T = 60 min and g = 1.5 reaches its end
- **THEN** 40 packages were expected, 36 generated and 33 completed, with a real throughput of 36.00 packages per hour and a real time per package of 1.67 min

#### Scenario: Stopped early
- **WHEN** a run is stopped before T
- **THEN** all rates and expected packages still use the configured T

### Requirement: Packages over time, colour and lead time
The results SHALL give the number of packages created in each simulated hour from hour 0 to the hour of the latest one, the number of generated packages of each colour, and the average lead time of completed packages in simulated seconds, 0 if none was completed.

#### Scenario: Packages per hour
- **WHEN** the run of AC-5 (T = 150 min, g = 1.0) reaches its end
- **THEN** the packages per hour are 36, 34 and 16

#### Scenario: Nothing completed
- **WHEN** a run is stopped before any package was completed
- **THEN** the average lead time is 0

### Requirement: Energy and per-machine results
The results SHALL give the energy of each machine, the total energy, the energy per package as total ÷ N (0 if N = 0), and for each machine its `overheatingCounter` and `processedSteps`.

#### Scenario: Acceptance runs
- **WHEN** the runs of AC-2 to AC-6 reach their end
- **THEN** expected, generated and completed packages, total energy and overheating events match SRS Chapter 7 within its tolerances

#### Scenario: No package
- **WHEN** a run yields no package
- **THEN** the energy per package is 0

### Requirement: Energy series
The results SHALL give the total energy used in each simulated hour of the whole run and in each simulated minute of its most recent 300 minutes, in Wh. A final partial interval counts as one entry.

#### Scenario: Short run
- **WHEN** a run of 150 min reaches its end
- **THEN** there are 150 minute entries and 3 hour entries, and each series adds up to the total energy

#### Scenario: Long run
- **WHEN** a run of 1440 min reaches its end
- **THEN** there are 24 hour entries adding up to the total energy, and 300 minute entries for the last 300 minutes

#### Scenario: Stopped inside a minute
- **WHEN** a run is stopped after 5.5 simulated minutes
- **THEN** there are 6 minute entries and 1 hour entry, the last minute entry covering half a minute

#### Scenario: Independent of pacing
- **WHEN** the same run is advanced in one step or in many
- **THEN** both give the same series
