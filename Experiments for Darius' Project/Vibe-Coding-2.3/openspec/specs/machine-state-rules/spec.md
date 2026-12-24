# machine-state-rules Specification

## Purpose
Defines how each MQTT signal changes the attributes of each machine type, following SRS Table 3.1.

## Requirements

### Requirement: Execution state
`isExecuting` with `true` SHALL set the machine RUNNING and with `false` STOPPED. An `isExecuting` message whose payload is empty, not a JSON object, without `value`, or with a non-boolean `value` SHALL set the machine ERROR, be logged, count as accepted, and change no other attribute.

#### Scenario: Running and stopped
- **WHEN** `{"value": true}` and later `{"value": false}` arrive on a machine's `isExecuting`
- **THEN** the machine is RUNNING and then STOPPED

#### Scenario: Unreadable payload
- **WHEN** `not json` arrives on `PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/internal/isExecuting`
- **THEN** ConveyorBelt #1 becomes ERROR, and a following `{"value": true}` makes it RUNNING

### Requirement: Machine feedback state
`machine_feedback` SHALL carry a string `value` holding a JSON object with `jsonType`, `status` and `info`. If `status` equals a state name exactly (case-sensitive) the machine SHALL take that state, except that `UNINITIALIZED_ACTIVE` and `INITIALIZED_ACTIVE` SHALL be ignored as state changes while the message still counts.

#### Scenario: Status names a state
- **WHEN** a feedback with status `INITIALIZED_IDLE` arrives
- **THEN** the machine is INITIALIZED_IDLE

#### Scenario: Active states ignored
- **WHEN** a feedback with status `INITIALIZED_ACTIVE` arrives
- **THEN** the state is unchanged and the message counts

#### Scenario: Unknown status
- **WHEN** a feedback with status `initialized_idle` or `FOO` arrives
- **THEN** the state is unchanged

### Requirement: Sorting line attributes
For the sorting line, `sortingLineActMotorConveyor` SHALL set `conveyorRunning`, `sortingLineActCompressorOn` SHALL set `compressorRunning` and `sortingLineActRedEjector` SHALL set `actRedEjector`, each to the received boolean; `isExecuting` false SHALL also set `conveyorRunning` false.

#### Scenario: Motor and stop
- **WHEN** `sortingLineActMotorConveyor` true arrives and later `isExecuting` false
- **THEN** `conveyorRunning` is true and then false

### Requirement: Vacuum gripper actuators
For a vacuum gripper, `vacuumActVerticalUp`, `vacuumActVerticalDown`, `vacuumActRotRight`, `vacuumActRotLeft`, `vacuumActArmOut`, `vacuumActArmIn`, `vacuumActCompressorOn` and `vacuumActValve` SHALL set `actVerticalUp`, `actVerticalDown`, `actRotRight`, `actRotLeft`, `actArmOut`, `actArmIn`, `compressorOn` and `valve` to the received boolean.

#### Scenario: Valve
- **WHEN** `vacuumActValve` true arrives
- **THEN** `valve` is true

### Requirement: Vacuum gripper positions
For a vacuum gripper, `vacuumSensRotEncoderCounter` with count c SHALL set `rotation` to (c ÷ 61.2 × 360) mod 360 in degrees, kept in the range 0 up to but excluding 360 also for negative counts. `vacuumSensVerticalEncoderCounter` SHALL set `height` and `vacuumSensArmEncoderCounter` SHALL set `forward` to round(c × 5 ÷ 75) mm.

#### Scenario: Rotation wraps
- **WHEN** the rotation counter 306 arrives, and later -153
- **THEN** `rotation` is 0 and then 180

#### Scenario: Height and forward
- **WHEN** the vertical counter 1770 and the arm counter 909 arrive
- **THEN** `height` is 118 and `forward` is 61

### Requirement: Conveyor belt attributes
For the conveyor belt, `conveyorActForward` SHALL set `forward` to the received boolean. `conveyorRunning` SHALL be the latest `conveyorActForward` value OR the latest `conveyorActBackward` value, both false at start, recomputed whenever one of the two signals arrives; `isExecuting` false SHALL set it false until the next of those two signals.

#### Scenario: Backward runs the belt
- **WHEN** `conveyorActBackward` true arrives
- **THEN** `conveyorRunning` is true and `forward` is false

#### Scenario: Stop
- **WHEN** the belt is running and `isExecuting` false arrives
- **THEN** `conveyorRunning` is false

### Requirement: Multi-processing conveyor
For the multi-processing station, `isExecuting` SHALL set `conveyorRunning` to its value.

#### Scenario: Conveyor follows execution
- **WHEN** `isExecuting` true and later false arrive for the station
- **THEN** `conveyorRunning` is true and then false

### Requirement: Multi-processing oven and turntable signals
For the multi-processing station, `multiProcessingActOvenInward`, `multiProcessingSensOven`, `multiProcessingOvenLight`, `multiProcessingActGripperToOven`, `multiProcessingSensTurntablePosVacuum`, `multiProcessingSensTurntablePosSaw` SHALL set `actOvenInward`, `sensOven`, `ovenLight`, `actGripperToOven`, `sensTurntablePosVacuum`, `sensTurntablePosSaw` to the received boolean.

#### Scenario: Oven sensor
- **WHEN** `multiProcessingSensOven` true arrives
- **THEN** `sensOven` is true

### Requirement: Multi-processing drive signals
For the multi-processing station, `multiProcessingActRotClockwise`, `multiProcessingActSaw`, `multiProcessingActConveyorForward` and `multiProcessingCompressor` SHALL set `actRotClockwise`, `actSaw`, `conveyorForward` and `compressor` to the received boolean.

#### Scenario: Conveyor forward signal
- **WHEN** `multiProcessingActConveyorForward` true arrives
- **THEN** `conveyorForward` is true

### Requirement: High bay attributes
For the high bay, `highbayActDown`, `highbayActUp`, `highbayActCantileverForward` and `highbayActCantileverBackward` SHALL set `actDown`, `actUp`, `actCantileverForward` and `actCantileverBackward` to the received boolean.

#### Scenario: Cantilever
- **WHEN** `highbayActCantileverForward` true arrives
- **THEN** `actCantileverForward` is true

### Requirement: Signals are independent
Each signal SHALL be processed on its own when it arrives, and a signal that no rule lists SHALL change no attribute.

#### Scenario: Unlisted signal
- **WHEN** `vacuumSensVerticalEndUp` arrives for a gripper
- **THEN** no attribute changes

### Requirement: Recorded data end state
After one pass of the recorded data `material/simple_process.csv` is processed into freshly started machines, all six SHALL be INITIALIZED_IDLE, with vacuum gripper #1 at rotation 296.47�, height 0 mm and forward 0 mm, and vacuum gripper #2 at rotation 124.71�, height 54 mm and forward 124 mm.

#### Scenario: Gripper end positions
- **WHEN** all 31,911 recorded messages are processed in order
- **THEN** the two grippers have the positions above and all their eight booleans are false

#### Scenario: Other machines at the end
- **WHEN** all 31,911 recorded messages are processed in order
- **THEN** the multi-processing `sensOven` is true with its other ten booleans false, and the sorting line, conveyor belt and high bay have all booleans false

### Requirement: Recorded data state changes
While the recorded pass is processed, the state changes SHALL be 4, 22, 4, 7, 4 and 8 in line order, and the machines SHALL be RUNNING in 1, 7, 1, 2, 1 and 2 separate phases.

#### Scenario: Counts per machine
- **WHEN** the recorded pass is processed
- **THEN** SortingLine, VacuumGripper #1, ConveyorBelt, VacuumGripper #2, MultiProcessing and HighBay show 4, 22, 4, 7, 4 and 8 state changes and 1, 7, 1, 2, 1 and 2 RUNNING phases
