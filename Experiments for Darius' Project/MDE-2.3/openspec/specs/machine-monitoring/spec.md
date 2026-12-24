# machine-monitoring Specification

## Purpose

Defines how the monitored machines follow the signals of the production line, and how DTPS derives its invented metrics and reports on its processing.

## Requirements

### Requirement: Events update machines in arrival order
Every accepted event SHALL update its monitored machine, each signal on its own, in arrival order. A signal that SRS Table 3.1 does not list for the machine's type SHALL change no attribute. Replayed and live messages SHALL be treated alike, with or without an open UI or a run.

#### Scenario: One pass of the recording
- **WHEN** one complete pass of M-1 is processed from a fresh start
- **THEN** the six machines end with the values of SRS Table 7.1, keeping last maintenance "Never" and maintenance due "Unknown"

#### Scenario: Unlisted signal
- **WHEN** a machine receives a signal not listed for it
- **THEN** none of its attributes changes

### Requirement: Machine state
`isExecuting` true SHALL set RUNNING, false STOPPED and an unreadable one ERROR. The status of `machine_feedback` SHALL set the state only when it names a state value other than UNINITIALIZED_ACTIVE and INITIALIZED_ACTIVE. Every change of state SHALL be logged and visible on the machine at once.

#### Scenario: Execution state
- **WHEN** ConveyorBelt #1 receives `not json` and then `{"value": true}` on `isExecuting`
- **THEN** it becomes ERROR and then RUNNING, and no other machine changes

#### Scenario: Feedback status
- **WHEN** feedback names INITIALIZED_IDLE, INITIALIZED_ACTIVE or an unknown status
- **THEN** only the first sets the state

#### Scenario: State changes of the recording
- **WHEN** one pass of M-1 is processed
- **THEN** in line order the states change 4, 22, 4, 7, 4 and 8 times and the machines are RUNNING in 1, 7, 1, 2, 1 and 2 separate phases

### Requirement: Type attributes
The attributes of a machine's type SHALL follow the source signals and rules of SRS Table 3.1.

#### Scenario: Gripper encoders
- **WHEN** a gripper receives an encoder count c
- **THEN** its rotation is (c ÷ 61.2 × 360) mod 360 degrees, or its height or forward is c × 5 ÷ 75 mm rounded to a whole number

#### Scenario: Conveyor belt
- **WHEN** either of `conveyorActForward` and `conveyorActBackward` was last true
- **THEN** the belt's conveyorRunning is true, and `forward` follows `conveyorActForward` alone

#### Scenario: Execution stops
- **WHEN** `isExecuting` is false
- **THEN** conveyorRunning of the sorting line and the conveyor belt is false, and for MultiProcessing conveyorRunning always takes the `isExecuting` value

### Requirement: CO2 and energy totals
The backend SHALL count the accepted messages of each machine and, at every 100th of a machine, add 100 times its CO2 factor to the CO2 total in g and 100 times its energy factor to the energy total in kWh. Counters and totals SHALL start at 0 when the backend starts.

#### Scenario: Step of 100
- **WHEN** a machine has sent 99 messages and then a 100th
- **THEN** the totals change only with the 100th

#### Scenario: One pass of the recording
- **WHEN** one pass of M-1 is processed
- **THEN** the machines count 374, 11,368, 117, 6,080, 538 and 13,407 messages in line order, and the totals are 41,000.00 g and 109.21 kWh

### Requirement: Health score
The health score SHALL be the rounded mean of the machine scores over the machines whose maintenance values are dates with due after last, each score being round(100 × (1 − d ÷ D)) clamped to 0–100 and at most 25 while the machine is in ERROR, with d the days from last maintenance to today and D from last maintenance to due. Without such machines it SHALL be −1.

#### Scenario: No dates
- **WHEN** no machine has maintenance dates
- **THEN** the health score is −1

#### Scenario: One scheduled machine
- **WHEN** a machine was maintained 10 days ago and is due in 20 days
- **THEN** the score is 67, and 25 while it is in ERROR

### Requirement: Health score follows changes
The health score SHALL be recomputed on every state change of a machine and whenever maintenance dates are applied.

#### Scenario: State change
- **WHEN** a machine with maintenance dates changes into ERROR
- **THEN** the global health score is updated

### Requirement: Keeping up and reporting
Attributes other than the state, and the totals, SHALL reach the stored data within 200 ms and only be written when they differ. Every 10 s in which messages were accepted since the previous status line, the backend SHALL log one status line with each machine's count, both totals, the number of waiting messages and the longest delay since the previous line. It SHALL process the replay of M-1 without losing messages or falling behind.

#### Scenario: Status line
- **WHEN** messages were accepted since the previous status line
- **THEN** one line with counts, totals, queue length and longest delay is logged, and none when nothing was accepted

#### Scenario: Replayed pass
- **WHEN** one pass of M-1 is replayed to the running backend
- **THEN** the counts and totals are complete, no message waits at the end and no status line reports a delay of 1 s or more
