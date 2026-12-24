# Spec Delta

## ADDED Requirements

### Requirement: Stop a run
While a run is RUNNING it SHALL be possible to stop it. Every running slot SHALL end within 1 second of real time at any speed, also while waiting for a recovery time, enter state ERROR and keep the results it has reached, with duration 0. The run SHALL become FAILED with the failure reason "Stopped by user", even if another slot of a partial run had already failed, and in a full run later slots SHALL NOT start.

#### Scenario: Stop a full run
- **WHEN** a full run of 50 red and 50 blue workpieces at speed 1 is stopped 5 seconds after its start
- **THEN** within 1 second it is FAILED with the reason "Stopped by user", the sorting line is in ERROR with duration 0, the other five slots are still in INIT, and the run's duration is about 5 seconds

#### Scenario: Stop during a recovery wait
- **WHEN** a slot is waiting through a 60-second recovery time at speed 1 and the run is stopped
- **THEN** the slot and the run end within 1 second

#### Scenario: Earlier failure and stop
- **WHEN** one slot of a partial run has already failed and the run is stopped while another still works
- **THEN** the run's reason is "Stopped by user"

#### Scenario: Results kept
- **WHEN** a running slot is stopped after 3 workpieces
- **THEN** its result keeps processed 3, its errors, downtime, plant duration and consumption, and its duration is 0

### Requirement: Stopping an ended run
Stopping a run that has ended SHALL change nothing.

#### Scenario: Ended run
- **WHEN** a stop is requested for a finished run
- **THEN** the run is unchanged

### Requirement: Restart a run
An ended run SHALL offer a restart: a new run with the same name, parameters, machines and seed, started at once, while the old run stays unchanged. A run that is still RUNNING SHALL NOT be restarted.

#### Scenario: Same results
- **WHEN** a finished run with seed 42, errors and RANDOM order is restarted
- **THEN** the new run ends in the same state with the same failure reason, and each slot has the same processed workpieces, errors, downtime, plant duration and consumption

#### Scenario: Old run stays
- **WHEN** a run is restarted
- **THEN** both runs are listed, the old one with its original results

#### Scenario: Running run
- **WHEN** a restart is requested for a RUNNING run
- **THEN** it is refused and no run is created
