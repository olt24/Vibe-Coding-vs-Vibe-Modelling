# monitoring-processing Specification

## Purpose

Defines how accepted signals of the production line change the monitored machines, how soon the change is held and what the backend logs about it.

## Requirements

### Requirement: Events are applied one by one in arrival order
Every accepted event SHALL update its monitored machine on its own, in arrival order. Replayed and live messages SHALL be treated identically, and ingestion SHALL run whether or not a UI is open or a run is active. A signal without a rule for its machine type SHALL change no attribute.

#### Scenario: One pass of M-1
- **WHEN** one complete pass of M-1 is processed after backend start
- **THEN** the machines end as in Table 7.1, with state changes 4, 22, 4, 7, 4 and 8 and RUNNING phases 1, 7, 1, 2, 1 and 2 in line order

#### Scenario: Signal of another machine type
- **WHEN** a conveyor belt receives a gripper signal
- **THEN** no attribute of any machine changes

### Requirement: Machine state
`isExecuting` true SHALL set RUNNING, false STOPPED and an unreadable payload ERROR. `machine_feedback` SHALL set the state only when its `status` names a state value, and never UNINITIALIZED_ACTIVE or INITIALIZED_ACTIVE.

#### Scenario: AC-3
- **WHEN** ConveyorBelt #1 receives `not json` and then `{"value": true}` on `isExecuting`, followed by a message for the punching machine
- **THEN** it becomes ERROR and then RUNNING, and the last message changes nothing

#### Scenario: Ignored feedback
- **WHEN** feedback names UNINITIALIZED_ACTIVE, INITIALIZED_ACTIVE or no state value
- **THEN** the state is unchanged

### Requirement: Sorting line, multi-processing station and high bay
Their actuator and sensor attributes SHALL take the value of their source signal. `isExecuting` false SHALL also clear the sorting line's `conveyorRunning`. The multi-processing station's `conveyorRunning` SHALL take the `isExecuting` value.

#### Scenario: Sorting line stops
- **WHEN** the sorting line's conveyor runs and `isExecuting` false arrives
- **THEN** its state is STOPPED and `conveyorRunning` is false

#### Scenario: Multi-processing executes
- **WHEN** the multi-processing station receives `isExecuting` true
- **THEN** its state is RUNNING and `conveyorRunning` is true

#### Scenario: Unreadable execution signal
- **WHEN** an unreadable `isExecuting` arrives
- **THEN** the state is ERROR and every other attribute is unchanged

### Requirement: Vacuum gripper values
Gripper actuator attributes SHALL take their signal's value. For an encoder count c, `rotation` SHALL be (c ÷ 61.2 × 360) mod 360 in [0, 360), and `height` and `forward` SHALL be round(c × 5 ÷ 75).

#### Scenario: Encoder counts
- **WHEN** the rotation counter reports 2690 and the vertical counter 810
- **THEN** `rotation` is about 343.53 and `height` is 54

#### Scenario: Negative rotation count
- **WHEN** the rotation counter reports a negative count
- **THEN** `rotation` still lies in [0, 360)

### Requirement: Conveyor belt values
The belt's `forward` SHALL take the value of `conveyorActForward`. Its `conveyorRunning` SHALL be true when the latest `conveyorActForward` or `conveyorActBackward` is true, and `isExecuting` false SHALL clear it.

#### Scenario: Backward only
- **WHEN** `conveyorActForward` is false and `conveyorActBackward` true
- **THEN** `conveyorRunning` is true and `forward` false

#### Scenario: Stop
- **WHEN** the belt runs and `isExecuting` false arrives
- **THEN** `conveyorRunning` is false

### Requirement: Timely writing
A state change SHALL be written to the machine at once, each one in order. Other changed attributes and the totals SHALL be written within 200 ms, and only when they differ from the held value. A connected client SHALL see the written values.

#### Scenario: Client sees a change
- **WHEN** signals are processed
- **THEN** a connected client reads the new state and attributes

### Requirement: Keeping up with the line
The backend SHALL process the replay of M-1, whose busiest second holds 416 messages, without losing messages or falling behind.

#### Scenario: Replayed pass
- **WHEN** one pass of M-1 is replayed through the broker
- **THEN** all accepted messages are counted, the queue ends empty and no status line shows a delay of 1 s or more

### Requirement: Logging of changes and progress
Each state change SHALL be logged at INFO. Every 10 s in which messages were accepted since the previous status line, one INFO status line SHALL give each machine's accepted count, both totals, the queue length and the longest delay from arrival to processing since the previous line.

#### Scenario: Quiet line
- **WHEN** no message was accepted since the previous status line
- **THEN** no status line is written
