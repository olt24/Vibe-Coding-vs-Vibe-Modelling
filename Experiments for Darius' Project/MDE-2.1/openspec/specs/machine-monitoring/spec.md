# machine-monitoring Specification

## Purpose

Defines how the monitored machines follow the production line: how each signal changes a machine's values and state, how the invented CO2, energy and health metrics are derived, when changes become visible, and what the backend reports about ingestion.

## Requirements

### Requirement: Every event updates its machine in arrival order
Every accepted event SHALL be applied to its monitored machine, each signal on its own and in arrival order. A signal that SRS Table 3.1 does not list for the machine's type SHALL change no attribute. Replayed and live messages SHALL be treated identically, whether or not a UI is open or a simulation run is active.

#### Scenario: One complete pass of M-1
- **WHEN** one complete pass of M-1 is processed from a fresh start
- **THEN** the six machines end with the values of SRS Table 7.1 and keep last maintenance "Never" and maintenance due "Unknown"
- **AND** their states changed 4, 22, 4, 7, 4 and 8 times and they were RUNNING in 1, 7, 1, 2, 1 and 2 separate phases, in line order

#### Scenario: Signal without a rule for the machine
- **WHEN** a signal that the machine's type has no rule for arrives
- **THEN** none of its attributes changes

### Requirement: State from isExecuting and machine_feedback
`isExecuting` true SHALL set the state RUNNING, false STOPPED, and an unreadable one ERROR. A `machine_feedback` status that names a state SHALL set it, except UNINITIALIZED_ACTIVE and INITIALIZED_ACTIVE, which SHALL be ignored, as is any other status.

#### Scenario: Feedback statuses
- **WHEN** feedback with the status INITIALIZED_IDLE, then INITIALIZED_ACTIVE, then an unknown status arrives
- **THEN** the state becomes INITIALIZED_IDLE and stays so

#### Scenario: Error and recovery
- **WHEN** `not json`, then `{"value": true}` arrive on ConveyorBelt01's `isExecuting`, then `{"value": true}` on the same signal of PunchingMachine01
- **THEN** ConveyorBelt #1 becomes ERROR, then RUNNING
- **AND** the last message changes nothing, and no other machine changes

### Requirement: Attribute rules of the sorting line, multi-processing station and high bay
Each boolean attribute of these types SHALL take the value of its source signal in SRS Table 3.1. `isExecuting` false SHALL also set `conveyorRunning` of the sorting line to false. `conveyorRunning` of the multi-processing station SHALL take every readable `isExecuting` value. An unreadable `isExecuting` SHALL change only the state.

#### Scenario: Sorting line stops
- **WHEN** the sorting line's conveyor runs and `isExecuting` false arrives
- **THEN** `conveyorRunning` becomes false

#### Scenario: Multi-processing station
- **WHEN** `isExecuting` true, and later false, arrive for the multi-processing station
- **THEN** its `conveyorRunning` becomes true, and later false

### Requirement: Gripper position
A vacuum gripper's `rotation` SHALL be (c ÷ 61.2 × 360) mod 360 degrees, in [0, 360), for the rotation counter c, and `height` and `forward` SHALL be round(c × 5 ÷ 75) mm for the vertical and the arm counter. Its eight boolean attributes SHALL take the values of their signals.

#### Scenario: Counters
- **WHEN** the rotation counter is 2690 and the arm counter 1860
- **THEN** `rotation` is about 343.53 and `forward` is 124

#### Scenario: Negative rotation counter
- **WHEN** the rotation counter is negative
- **THEN** `rotation` still lies in [0, 360)

### Requirement: Conveyor belt
The conveyor belt's `forward` SHALL take the value of `conveyorActForward`. After each `conveyorActForward` or `conveyorActBackward`, `conveyorRunning` SHALL be true exactly when the latest value of either is true. `isExecuting` false SHALL set `conveyorRunning` to false.

#### Scenario: Both directions
- **WHEN** forward becomes true, backward true, then forward false
- **THEN** `conveyorRunning` stays true
- **AND** it becomes false when backward becomes false too

### Requirement: CO2 and energy totals
The backend SHALL count the accepted messages of each machine, including unreadable `isExecuting` ones. At every 100th message of a machine it SHALL add 100 × its CO2 factor to the CO2 total (g) and 100 × its energy factor to the energy total (kWh). Counters and totals SHALL start at 0 at backend start.

#### Scenario: Fewer than a step
- **WHEN** a machine has received 99 messages
- **THEN** it has added nothing, and the 100th adds a full step

#### Scenario: One complete pass of M-1
- **WHEN** one complete pass of M-1 is processed
- **THEN** the machines have 374, 11,368, 117, 6,080, 538 and 13,407 counted messages in line order, the CO2 total is 41,000.00 g and the energy total 109.21 kWh

### Requirement: Health score
The health score SHALL be the rounded mean score of the machines whose two maintenance values are dates with due after last, and −1 without such a machine. A machine's score SHALL be round(100 × (1 − d ÷ D)) kept within 0 to 100, d being the days from last maintenance to today and D to the due date, and at most 25 while it is in ERROR.

#### Scenario: Mean of machine scores
- **WHEN** one machine is 10 of 30 days after its maintenance and another 15 of 30 days
- **THEN** the health score is the rounded mean of 67 and 50, which is 59

#### Scenario: Error cap
- **WHEN** a machine that would score 67 is in ERROR
- **THEN** it scores 25

#### Scenario: No usable dates
- **WHEN** no machine has two dates with due after last, as after M-1
- **THEN** the health score is −1

### Requirement: Health score is kept current
The health score SHALL be recomputed on every state change of a machine, and the backend SHALL offer the same recomputation for use after maintenance dates change.

#### Scenario: A state change
- **WHEN** a machine with usable maintenance dates changes to ERROR
- **THEN** the health score reflects the cap at once

#### Scenario: Dates changed
- **WHEN** maintenance dates change and the recomputation is requested
- **THEN** the health score reflects the new dates

### Requirement: Changes become visible
Each state change SHALL be written to the monitored machine at once, one after another, so that a state that lasts only a moment is not lost. Other changed attributes and the totals SHALL be written within about 200 ms, only when they differ. All writes SHALL reach connected clients without a reload being needed.

#### Scenario: Short-lived state
- **WHEN** a machine becomes ERROR and RUNNING again immediately
- **THEN** both states are written, in that order

#### Scenario: A client
- **WHEN** events change a machine and the totals while a client has loaded them
- **THEN** the client sees the new values

#### Scenario: Unchanged value
- **WHEN** a signal repeats a value
- **THEN** nothing is written for it

### Requirement: Keeping up with the line
The backend SHALL process the replay of M-1, whose busiest second holds 416 messages, without losing messages or falling behind.

#### Scenario: A replayed pass
- **WHEN** one pass of M-1 is replayed to a running backend
- **THEN** all messages are counted, the queue is empty afterwards, and no message waited 1 s or longer

### Requirement: Backend log
The backend SHALL log every state change at information level. Every 10 s in which messages were accepted since the previous status line, it SHALL log one information line with each machine's accepted count, both totals, the queue length, and the longest delay between arrival and processing since the previous line.

#### Scenario: While messages arrive
- **WHEN** messages arrive
- **THEN** a status line with these values appears about every 10 s

#### Scenario: No messages
- **WHEN** no message was accepted since the previous status line
- **THEN** no status line is logged
