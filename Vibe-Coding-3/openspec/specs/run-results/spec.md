# run-results Specification

## Purpose

Defines the results of a simulation run and how each of them is computed from the simulated line.

## Requirements

### Requirement: Package results
A run's results SHALL give the expected packages ⌈T ÷ g⌉, computed exactly with g in tenths; the generated packages N created so far; the completed packages; N split by colour; and the average lead time, the mean of completion time minus creation time over completed packages in simulated seconds, absent while none is completed. (Table 4.3)

#### Scenario: Exact division
- **WHEN** T = 3 min and g = 0.1, or T = 10 min and g = 3
- **THEN** the expected packages are 30, or 4

#### Scenario: Nothing completed
- **WHEN** no package has been completed
- **THEN** there is no average lead time

### Requirement: Throughput and time per package
The results SHALL give the estimated throughput floor(expected × 60 ÷ T) and the real throughput N × 60 ÷ T, in packages per hour, and the estimated time per package floor(T ÷ max(expected, 1)) and the real time per package T ÷ max(N, 1), in minutes. T MUST be the configured duration, also for a run ended early. (Table 4.3)

#### Scenario: Stopped early
- **WHEN** a run with T = 60 min is ended after 5 minutes with 2 packages
- **THEN** its real throughput is 2.00 packages per hour and its real time per package 30 min

### Requirement: Packages per hour
For each simulated hour k, from 0 to the hour of the latest package, the results SHALL give the number of packages created from minute 60k up to, not including, minute 60k + 60. (Table 4.3)

#### Scenario: Hours without a package
- **WHEN** packages are created every 90 minutes for 300 minutes
- **THEN** the list is 1, 1, 0, 1, 1

### Requirement: Energy results
The results SHALL give the energy of each machine, the total energy, which is their sum, and the energy per package, the total divided by N, all in Wh. (Table 4.3)

#### Scenario: Total
- **WHEN** the results of a run are read
- **THEN** the total equals the sum of the six machine energies, and the energy per package times N equals the total

### Requirement: Energy series
The results SHALL give the energy of all machines within each simulated hour of the whole run, and within each simulated minute for the latest 300 minutes. Each entry holds only the energy of its own interval. A final partial interval is one entry, and a run ended early has no entry after its end. (Table 4.3, I-17)

#### Scenario: Split at a boundary
- **WHEN** an activity spans the end of a minute
- **THEN** each of the two minutes holds the energy used within it

#### Scenario: Longer than 300 minutes
- **WHEN** a run has passed 300.5 minutes
- **THEN** the minute series holds the latest 300 entries, the last of them for the half minute, and the hour series holds 6

### Requirement: Processed steps and overheating events
The results SHALL give for each machine its processed steps, the packages it received by transfer and, for `SortingLine01`, by creation, and its number of overheating events. (Table 4.3)

#### Scenario: One package through the line
- **WHEN** one package has been completed
- **THEN** the processed steps in process order are 1, 1, 1, 2, 1, 1

### Requirement: Acceptance values
The engine SHALL produce the expected values of SRS chapter 7 for AC-2 to AC-6, with every multiplier 1 unless a criterion says otherwise, within its tolerances: package counts ± max(1, 5 %), energies and times ± 5 %, overheating events ± 1 per machine. Neither the tolerances nor any duration of the model may be changed to meet them.

#### Scenario: AC-2
- **WHEN** a run with T = 5 min and g = 5 reaches its end
- **THEN** 1 package is expected, generated and completed, the average lead time is 173.28 s, the total energy 16.88 Wh, the energies in process order 2.14, 2.88, 2.10, 3.17, 2.88 and 3.71 Wh, the processed steps 1, 1, 1, 2, 1, 1, and nothing overheats

#### Scenario: AC-3
- **WHEN** a run with T = 10 min and g = 3 reaches its end
- **THEN** 4 packages are expected and generated, 3 completed, the total energy is 39.78 Wh and nothing overheats

#### Scenario: AC-4
- **WHEN** a run with T = 60 min and g = 1.5 reaches its end
- **THEN** 40 packages are expected, 36 generated and 33 completed, the packages per hour are 36, the real throughput 36.00 per hour, the real time per package 1.67 min, the total energy 293.40 Wh, and there are 2 overheating events, both at `VacuumGripper01`

#### Scenario: AC-5
- **WHEN** a run with T = 150 min and g = 1.0 reaches its end
- **THEN** 150 packages are expected, 86 generated and 83 completed, the packages per hour are 36, 34 and 16, the total energy is 731.10 Wh and the overheating events in process order are 0, 1, 1, 5, 1 and 1

#### Scenario: AC-6
- **WHEN** a run with T = 1440 min, g = 2.5 and the multiplier 2.0 for both vacuum grippers reaches its end
- **THEN** 576 packages are expected, generated and completed, the total energy is 5578.14 Wh and the overheating events in process order are 0, 4, 4, 32, 4 and 4
