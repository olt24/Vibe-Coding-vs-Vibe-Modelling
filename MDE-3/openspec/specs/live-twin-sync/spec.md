# live-twin-sync Specification

## Purpose
Defines how the interpreted line data reaches the live twins, the stored snapshots and the activity samples, and how the twins are restored after a restart, so that every user interface shows changes quickly and the history survives restarts.

## Requirements

### Requirement: Twin update within 300 ms
The system SHALL copy the changed attributes of a machine from the in-memory state to its live twin, including `timestamp`, at least every 200 ms, so that an accepted message shows on the live twin within 300 ms.

#### Scenario: Attribute appears on the twin
- **WHEN** a message changes an attribute of a machine
- **THEN** the live twin of that machine holds the new value within 300 ms

#### Scenario: Only differing attributes are written
- **WHEN** a message changes one attribute and `timestamp`
- **THEN** only those two attributes of the live twin are set

### Requirement: One live twin per machine is updated
The system SHALL write the attributes of a machine only to the live twin of that machine and of the type of that machine.

#### Scenario: Two grippers
- **WHEN** `VacuumGripper01` changes its `rotation`
- **THEN** the twin of `VacuumGripper02` is unchanged

### Requirement: Snapshot after a change
The system SHALL store a snapshot of a machine within 1 second after an attribute value other than `timestamp` changed, with at most one snapshot per machine per second, containing all attributes and the state, with the time of writing as `timestamp`.

#### Scenario: Many messages in one second
- **WHEN** 1,000 messages change attributes of one machine within one second
- **THEN** at most one new snapshot exists for that machine and none for the other machines

#### Scenario: Snapshot content
- **WHEN** a snapshot is written
- **THEN** it carries the machine name, the state and the attributes of the machine's type with their current values

### Requirement: No snapshot without a value change
The system SHALL NOT store a snapshot when only the `timestamp` of a machine changed since its last snapshot, nor for a machine that never changed from its initial values.

#### Scenario: Repeated identical values
- **WHEN** a machine repeatedly reports the values it already has
- **THEN** no further snapshot is stored

#### Scenario: Quiet machine
- **WHEN** a machine never reports a change
- **THEN** it has no snapshot

### Requirement: Recent activity samples
The system SHALL add one activity sample per machine every second, with `running` true exactly when the state of the machine is RUNNING, and SHALL keep only the newest 60 samples per machine.

#### Scenario: Sample limit
- **WHEN** 100 sample ticks have passed
- **THEN** exactly 60 samples exist for each machine and they are the newest ones

#### Scenario: Running flag
- **WHEN** a machine is RUNNING at the time of the tick
- **THEN** its new sample has `running` true

### Requirement: Resume after restart
The system SHALL, after a restart and before the message subscriber starts, restore the in-memory state and the live twin of each machine from the latest snapshot of that machine, if one exists.

#### Scenario: Twin equals latest snapshot
- **WHEN** the system restarts on a database that holds several snapshots of a machine
- **THEN** its live twin and its in-memory state equal the latest of them

#### Scenario: Machine without snapshot
- **WHEN** a machine has no snapshot
- **THEN** its live twin keeps the initial values

### Requirement: Jobs wait for the resume
The periodic jobs SHALL do nothing until the resume has finished, so that no snapshot or sample is written from an unrestored state.

#### Scenario: Tick before resume
- **WHEN** a periodic job fires before the resume has finished
- **THEN** it writes nothing

### Requirement: Runs never change live twins
Simulation runs SHALL NOT read or change live twins, snapshots or activity samples.

#### Scenario: Active run
- **WHEN** a simulation run is active
- **THEN** live twins change only through received messages

### Requirement: Faults do not stop the jobs
Each periodic job SHALL catch and log every exception so that the next execution still takes place.

#### Scenario: Failing write
- **WHEN** one execution of a job throws an exception
- **THEN** the exception is logged and the job runs again at its next time
