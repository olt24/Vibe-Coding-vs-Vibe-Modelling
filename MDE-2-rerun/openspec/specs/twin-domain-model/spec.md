# twin-domain-model Specification

## Purpose

Defines the data FT-DT holds about the six machines of Island 1 and the constants of the SRS that all capabilities share.

## Requirements

### Requirement: Common twin data
Every machine twin and snapshot SHALL hold `machineName`, `state` (`IDLE`, `RUNNING` or `OVERHEATED`, initially `IDLE`) and `timestamp`.

#### Scenario: New twin
- **WHEN** a twin of any machine type is created with only a machine name and a timestamp
- **THEN** its `state` is `IDLE`

### Requirement: Type-specific twin attributes
Each of the five machine types SHALL have a twin and a snapshot holding exactly the attributes of SRS Table 3.1 for that type, under the names of that table.

#### Scenario: Sorting line initial values
- **WHEN** a sorting line twin is created without further values
- **THEN** `conveyorRunning` is false and `colorPresent` and `ejectedToBranch` are `NONE`

#### Scenario: Vacuum gripper initial values
- **WHEN** a vacuum gripper twin is created without further values
- **THEN** `rotation`, `height` and `forward` are 0

#### Scenario: Conveyor belt initial values
- **WHEN** a conveyor belt twin is created without further values
- **THEN** `forward` and `conveyorRunning` are false

#### Scenario: Multi processing initial values
- **WHEN** a multi processing twin is created without further values
- **THEN** `gripperPosition` is `NONE` and `turntablePosVacuum`, `turntablePosBelt`, `turntablePosSaw`, `sensOven`, `ovenLight` and `compressorOn` are false

#### Scenario: High bay initial values
- **WHEN** a high bay twin is created without further values
- **THEN** `cantileverForward`, `cantileverBackward`, `cantileverUp`, `cantileverDown`, `conveyorForward` and `conveyorBackward` are false and `horizontal` and `height` are 0

### Requirement: Activity samples
The model SHALL provide activity samples holding `machineName`, `timestamp` and a flag `running`.

#### Scenario: Recording a sample
- **WHEN** an activity sample is created for a machine
- **THEN** its machine name, time and running flag can be read back

### Requirement: Shared SRS constants
The system SHALL define the constants of SRS Table 1.3 once, under their exact names, with simulated durations in milliseconds.

#### Scenario: Constant values
- **WHEN** the constants are read
- **THEN** `IDLE_ENERGY_USAGE` is 24 W, `ACTIVE_ENERGY_USAGE` 120 W, `RESTART_ENERGY_USAGE` 60 W, `HEAT_THRESHOLD` 20, `COOLING_INTERVAL_MS` 180000, `OVERHEAT_TIMEOUT` 30000, `RESTART_TIME` 5000, `MAX_PACKETS` 100, `K` 5 and `PREDICTION_RANDOM_SAMPLES` 1000
