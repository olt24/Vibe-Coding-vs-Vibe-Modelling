# Spec Delta

## Purpose

Carries the values received from the line into the live twins that users see, and preserves them as history that survives a restart.

## ADDED Requirements

### Requirement: Live twin update
The system SHALL apply changed values of a machine, including `timestamp`, to its live twin within 300 ms, changing only the attributes that differ.

#### Scenario: A message arrives
- **WHEN** a message changes an attribute of a machine
- **THEN** its live twin shows the new value and the arrival time within 300 ms

#### Scenario: Nothing changed
- **WHEN** no message arrived for a machine
- **THEN** its live twin is not written

### Requirement: Snapshots
The system SHALL store a snapshot of a machine's `state` and attributes within 1 s after a change of them, at most one per machine per second, stamped with the time it is written.

#### Scenario: Many messages
- **WHEN** 1,000 messages change one machine within one second
- **THEN** at most one new snapshot is stored for it

#### Scenario: Timestamp only
- **WHEN** a message changes no value except `timestamp`
- **THEN** no snapshot is stored

#### Scenario: Continuous changes
- **WHEN** a machine changes continuously for several seconds
- **THEN** its snapshots are about one second apart

### Requirement: Resume after restart
At start-up, before messages are received, the system SHALL set the values of each machine and its live twin to those of the machine's latest snapshot, if it has one.

#### Scenario: Restart
- **WHEN** the backend is restarted on the same database
- **THEN** each live twin equals the latest snapshot of its machine and no new snapshot is written for it

#### Scenario: No snapshot
- **WHEN** a machine has no snapshot
- **THEN** its live twin is left as it is

### Requirement: Activity samples
Every second the system SHALL record for each machine whether its `state` is `RUNNING`, and SHALL keep only the newest 60 samples per machine.

#### Scenario: Long operation
- **WHEN** the system has recorded for more than a minute
- **THEN** each machine has exactly 60 samples, the newest ones

### Requirement: Failures do not stop synchronisation
A failure in one update, snapshot or sampling round SHALL be logged and SHALL NOT stop later rounds.

#### Scenario: A round fails
- **WHEN** writing fails once
- **THEN** the failure is logged and the next round runs

### Requirement: Snapshot log
The system SHALL log regularly how many snapshots it has stored since the start.

#### Scenario: Running system
- **WHEN** the backend runs
- **THEN** a log line states the number of stored snapshots every 10 seconds
