# run-results Specification

## Purpose
Defines how the results of a simulation run are computed from the engine according to SRS Table 4.3, for a finished or stopped run, and which of them are stored with the run.

## Requirements

### Requirement: Package counts and expected packages
The results SHALL give the number of generated packages N, the number of completed packages and the expected packages, which are the configured duration T divided by the package generation interval g, rounded up. T SHALL always be the configured duration, also when the run was stopped early.

#### Scenario: Expected packages
- **WHEN** T is 10 minutes and g is 3 minutes
- **THEN** the expected packages are 4

#### Scenario: Exact division
- **WHEN** T is 60 minutes and g is 1.5 minutes
- **THEN** the expected packages are 40

#### Scenario: Stopped run
- **WHEN** a run with T = 10 and g = 3 is stopped after 5 simulated minutes
- **THEN** the expected packages are still 4, and the generated and completed packages are those of the 5 minutes

### Requirement: Throughput and time per package
The estimated throughput SHALL be the expected packages divided by T in hours, rounded down to a whole number of packages per hour. The real throughput SHALL be N divided by T in hours. The estimated time per package SHALL be T divided by the larger of the expected packages and 1, in minutes, rounded down. The real time per package SHALL be T divided by the larger of N and 1, in minutes.

#### Scenario: One hour with 36 packages
- **WHEN** T is 60 minutes, g is 1.5 and 36 packages were generated
- **THEN** the estimated throughput is 40, the real throughput 36.00 packages per hour, the estimated time per package 1 minute and the real time per package 1.67 minutes

#### Scenario: No package
- **WHEN** no package was generated
- **THEN** the real throughput is 0 and the real time per package is T

### Requirement: Packages per hour
The packages per hour SHALL be a list with one entry for each simulated hour k from 0 to the hour of the latest created package, holding the number of packages created in the interval from 60k minutes up to, but not including, 60k + 60 minutes. Without any package the list SHALL be empty.

#### Scenario: One hour
- **WHEN** all 36 packages of the run with T = 60 and g = 1.5 were created in the first hour
- **THEN** the list is `[36]`

#### Scenario: Three hours
- **WHEN** the run with T = 150 and g = 1.0 is evaluated
- **THEN** the list is `[36, 34, 16]`

#### Scenario: Boundary
- **WHEN** a package is created exactly 60 minutes after the start
- **THEN** it counts for hour 1, not hour 0

### Requirement: Packages per colour and lead time
The results SHALL give the number of generated packages of each colour and the average lead time, which is the mean of completion time minus creation time over the completed packages in simulated seconds, or 0 if none is completed.

#### Scenario: Lead time
- **WHEN** a single package was created and completed in a run with T = 5 minutes and g = 5
- **THEN** the average lead time is 173.28 s

#### Scenario: Colours add up
- **WHEN** the colours are counted
- **THEN** red, blue and white packages add up to N

### Requirement: Energy results
The results SHALL give the energy of each machine in Wh in process order, the total energy as their sum, and the energy per package as the total divided by N, or 0 if N is 0.

#### Scenario: AC-2
- **WHEN** the run with T = 5 minutes and g = 5 is evaluated
- **THEN** the energy per machine is 2.14, 2.88, 2.10, 3.17, 2.88 and 3.71 Wh and the total 16.88 Wh, each within 5 %

#### Scenario: AC-4, AC-5 and AC-6
- **WHEN** the runs of AC-4, AC-5 and AC-6 are evaluated
- **THEN** the total energies are 293.40, 731.10 and 5578.14 Wh, each within 5 %

### Requirement: Energy series
The energy series SHALL list the total energy per simulated minute if T is at most 300 minutes, and per simulated hour otherwise; the final partial interval, up to the time the run reached, SHALL count as one entry. The entries SHALL add up to the total energy. For a run stopped early the series SHALL end at the stop instant. If the run has not advanced, the series SHALL be empty.

#### Scenario: Minutes
- **WHEN** a run with T = 5 minutes ends at 5 minutes
- **THEN** the series has 5 entries

#### Scenario: Hours
- **WHEN** a run with T = 1440 minutes ends at 1440 minutes
- **THEN** the series has 24 entries

#### Scenario: Partial interval
- **WHEN** a run with T = 5 minutes is stopped after 90 seconds
- **THEN** the series has 2 entries, a full minute and a partial interval of 30 seconds

#### Scenario: Entries add up
- **WHEN** the series is summed
- **THEN** the sum equals the total energy

### Requirement: Overheating events and processed steps
The results SHALL give for each machine in process order the number of overheating events and the number of processed packages, which counts the packages received by transfer and, for `SortingLine01`, those received by creation.

#### Scenario: AC-4
- **WHEN** the run with T = 60 minutes and g = 1.5 is evaluated
- **THEN** the overheating events per machine are 0, 0, 0, 2, 0, 0

#### Scenario: AC-2 steps
- **WHEN** the run with T = 5 minutes and g = 5 is evaluated
- **THEN** the processed packages per machine are 1, 1, 1, 2, 1, 1

### Requirement: Stored outcome
The results SHALL be convertible to the values that are stored with a run: expected and generated packages, throughputs, times per package, packages per hour, total energy, the energy series, and for each machine its energy, overheating events and processed packages.

#### Scenario: Not stored
- **WHEN** the stored values are listed
- **THEN** the completed packages, the packages per colour, the average lead time and the energy per package are not among them, and they remain available from the results for live statistics

#### Scenario: Round trip
- **WHEN** the outcome of a run is stored with the run and read back
- **THEN** the stored values equal those of the results and the run is no longer running

### Requirement: Valid inputs
Computing results SHALL be rejected with an error if no engine is given, T is less than 1 minute or g is not positive.

#### Scenario: Invalid arguments
- **WHEN** results are requested with T = 0
- **THEN** the call is rejected
