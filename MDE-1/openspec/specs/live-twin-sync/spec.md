# live-twin-sync Specification

## Purpose
Defines how the current machine values held in memory reach the stored live twins, how snapshots and activity samples are written, and how the twins are resumed from their latest snapshot after a restart.

## Requirements

### Requirement: Live twins follow the machine values
A change of a machine value in memory SHALL appear on the corresponding live twin within 300 ms, including its `state` and `timestamp`. Only attributes whose value differs from the twin SHALL be written.

#### Scenario: Message reaches the twin
- **WHEN** a message changes an attribute of a machine and the next update runs
- **THEN** the live twin of that machine holds the new value within 300 ms of the message

#### Scenario: Unchanged attributes
- **WHEN** a message changes only one attribute
- **THEN** only that attribute, `state` and `timestamp` of the twin are written

#### Scenario: Timestamp follows the arrival
- **WHEN** an accepted message arrives for a machine
- **THEN** the `timestamp` of its live twin is updated even if no other attribute changed

### Requirement: Live twins change only through messages
Live twins SHALL be changed only by incoming messages and by the resume at start-up, never by a simulation run.

#### Scenario: Active run
- **WHEN** a simulation run is active
- **THEN** the live twins do not change except through incoming messages

### Requirement: Snapshots after changes
After a change of a machine the backend SHALL store a timestamped snapshot of that machine within one second, and SHALL store at most one snapshot per machine per second.

#### Scenario: One change
- **WHEN** an attribute of a machine changes
- **THEN** a snapshot of that machine is stored within one second

#### Scenario: Burst of messages
- **WHEN** 1,000 messages change a machine within one second
- **THEN** at most one new snapshot of that machine is stored

### Requirement: No snapshot without a change
A snapshot SHALL be stored only if an attribute of the machine, including `state` but not `timestamp`, differs from its last snapshot. A machine without any snapshot SHALL be compared with the values it had at start-up.

#### Scenario: Only the timestamp changes
- **WHEN** messages arrive that leave every attribute unchanged
- **THEN** no new snapshot is stored

#### Scenario: Fresh start
- **WHEN** the backend starts on an empty database and no message has changed anything
- **THEN** no snapshot is stored

### Requirement: Snapshot content
A snapshot SHALL have the type of its machine, hold a copy of all attributes and the state, carry the machine name, and have the time of writing as its timestamp.

#### Scenario: Snapshot of a gripper
- **WHEN** a snapshot of `VacuumGripper01` is stored
- **THEN** it is a VacuumGripper snapshot with machine name `VacuumGripper01` and the rotation, height and forward values of that moment

### Requirement: Recent activity samples
The backend SHALL store one activity sample per machine per second stating whether the machine was running, and SHALL keep only the newest 60 samples per machine.

#### Scenario: Running flag
- **WHEN** a machine is in state RUNNING when its sample is taken
- **THEN** the sample says it was running

#### Scenario: Limit
- **WHEN** more than 60 samples exist for a machine
- **THEN** the oldest are deleted so that 60 remain

### Requirement: Resume after a restart
At start-up, after the live twins exist and before the subscriber starts, the backend SHALL set the in-memory value and the live twin of every machine to the values of the machine's latest snapshot, if one exists. A machine without a snapshot keeps its initial values.

#### Scenario: Restart
- **WHEN** the backend is restarted on the same database
- **THEN** each live twin equals its latest snapshot

#### Scenario: Two grippers
- **WHEN** snapshots of `VacuumGripper01` and `VacuumGripper02` are interleaved in the database
- **THEN** each machine is resumed from its own latest snapshot

#### Scenario: No snapshot
- **WHEN** a machine has no snapshot
- **THEN** its live twin and in-memory value keep the initial values

#### Scenario: Resume does not count as a change
- **WHEN** a machine is resumed from a snapshot
- **THEN** no state change is counted and no new snapshot is stored for it

### Requirement: Nothing is written before the resume
No twin update, snapshot or sample SHALL be written until the resume has finished.

#### Scenario: Early tick
- **WHEN** a scheduled task fires before the resume has finished
- **THEN** it does nothing

### Requirement: Faults do not stop the synchronisation
An exception in one scheduled task SHALL be logged and SHALL NOT prevent the next run of that task or of the other tasks.

#### Scenario: Failing update
- **WHEN** an update of a twin fails
- **THEN** the failure is logged and the next run proceeds

### Requirement: Synchronisation statistics
Every 10 seconds the backend SHALL log the number of twin updates, snapshots and samples written.

#### Scenario: Statistics line
- **WHEN** 10 seconds have passed
- **THEN** a line with the three counts is logged

### Requirement: Persistence
Live twins, snapshots and activity samples SHALL be stored in the database and SHALL survive a restart of the backend.

#### Scenario: Stored values
- **WHEN** the backend is stopped and started again on the same database file
- **THEN** the twins, snapshots and samples written before the stop are still there
