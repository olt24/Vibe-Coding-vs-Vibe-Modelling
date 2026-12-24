# run-results Specification

## Purpose
Defines the result values of a simulation run (SRS Table 4.3) computed from the simulated line, for finished and early-stopped runs.

## Requirements

### Requirement: Package counts and expectations
For a run with configured duration T (minutes, always the configured value, also when the run was stopped early) and package generation interval g (minutes) the results SHALL contain the expected packages as T ÷ g rounded up, the generated packages N (packages created so far) and the completed packages (completed by HighBay01).

#### Scenario: Expected packages
- **WHEN** T = 10 and g = 3
- **THEN** the expected packages are 4

#### Scenario: Counts
- **WHEN** a run with T = 60 and g = 1.5 ends
- **THEN** expected packages are 40, generated packages about 36 and completed packages about 33

### Requirement: Throughput and time per package
The results SHALL contain the estimated throughput (expected packages ÷ (T ÷ 60), rounded down, packages per hour), the real throughput (N ÷ (T ÷ 60)), the estimated time per package (T ÷ max(expected, 1), rounded down, minutes) and the real time per package (T ÷ max(N, 1), minutes).

#### Scenario: Real values
- **WHEN** a run with T = 60 and g = 1.5 generated 36 packages
- **THEN** the real throughput is 36.00 and the real time per package is 1.67 minutes

### Requirement: Packages per hour
The results SHALL contain, for each simulated hour k from 0 to the hour of the latest created package, the number of packages created in [60k, 60k + 60) minutes; with no package the list is empty.

#### Scenario: Hourly counts
- **WHEN** a run with T = 150 and g = 1.0 ends
- **THEN** the list has three entries of about 36, 34 and 16 packages

### Requirement: Colours and lead time
The results SHALL contain the number of generated packages per colour and the average lead time, the mean of completion time minus creation time over the completed packages in simulated seconds, or 0 if none is completed.

#### Scenario: Lead time
- **WHEN** one package of a 5-minute run with g = 5 is completed
- **THEN** the average lead time is 173.28 seconds

### Requirement: Energy results
The results SHALL contain the energy of each machine in Wh, the total energy, the energy per package (total ÷ N, 0 if N = 0) and the energy series: the total energy per simulated minute if T ≤ 300 minutes, otherwise per simulated hour, a final partial interval counting as one entry; the series sums to the total energy.

#### Scenario: Series granularity
- **WHEN** runs with T = 60, T = 150 and T = 1440 minutes end
- **THEN** their series have 60, 150 and 24 entries

#### Scenario: Stopped early
- **WHEN** a run of T = 10 minutes is stopped after 4.5 simulated minutes
- **THEN** the series has 5 entries, the last one covering the final half minute, the expected packages are still based on T = 10, and the series sums to the total energy

### Requirement: Machine results
The results SHALL contain for each machine in process order its overheating counter and its processed steps.

#### Scenario: Counters
- **WHEN** the 5-minute run with g = 5 ends
- **THEN** the processed steps are 1, 1, 1, 2, 1, 1 and no machine overheated

### Requirement: Storable values
The results SHALL be convertible to the values that are stored for a run (Table 5.1); completed packages, packages per colour, average lead time and energy per package are not stored.

#### Scenario: Conversion
- **WHEN** results are converted for storage
- **THEN** the expected, generated, throughput, time per package, packages per hour, total energy, energy series and the six machine results equal the computed values
