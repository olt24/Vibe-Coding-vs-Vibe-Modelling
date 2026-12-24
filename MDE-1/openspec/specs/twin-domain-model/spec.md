# twin-domain-model Specification

## Purpose
Defines the persistent FT-DT domain model: machine data hierarchy, live twins, snapshots, activity samples, and the exact SRS identifiers and constants.

## Requirements

### Requirement: Machine state and value vocabularies
The system SHALL define the machine states `IDLE`, `RUNNING` and `OVERHEATED`, and the value sets `Colour` (`NONE`, `RED`, `BLUE`, `WHITE`), `Branch` (`NONE`, `LEFT`, `MIDDLE`, `RIGHT`) and `GripperPosition` (`NONE`, `OVEN`, `MOVING`, `TURNTABLE`), where `NONE` stands for the SRS initial value "(none)".

#### Scenario: Vocabulary is complete
- **WHEN** the domain model is generated
- **THEN** each of the four value sets exists with exactly the constants listed above

### Requirement: Twin attributes per machine type
For each of the five machine types the system SHALL store, in addition to `machineName`, `state` (initially `IDLE`) and `timestamp`, the attributes of SRS Table 3.1 with their initial values: SortingLine (`conveyorRunning` false, `colorPresent` NONE, `ejectedToBranch` NONE); VacuumGripper (`rotation` 0.0, `height` 0, `forward` 0); ConveyorBelt (`forward` false, `conveyorRunning` false); MultiProcessing (`gripperPosition` NONE and `turntablePosVacuum`, `turntablePosBelt`, `turntablePosSaw`, `sensOven`, `ovenLight`, `compressorOn` all false); HighBay (`cantileverForward`, `cantileverBackward`, `cantileverUp`, `cantileverDown`, `conveyorForward`, `conveyorBackward` false, `horizontal` and `height` 0 as whole numbers of encoder counts).

#### Scenario: A new twin carries Table 3.1 initial values
- **WHEN** a twin of any type is created without explicit attribute values
- **THEN** every attribute that Table 3.1 lists for that type holds its Table 3.1 initial value and `state` is `IDLE`

### Requirement: Live twins and snapshots are separate persistent records
For each machine type the system SHALL be able to persist both a live twin and a snapshot, each with the full attribute set of that type, so that the current state and the history of a machine are stored independently.

#### Scenario: Both record kinds exist for every type
- **WHEN** the domain model is generated
- **THEN** each of the five machine types has a twin kind and a snapshot kind, ten in total

### Requirement: Activity samples
The system SHALL be able to persist an activity sample consisting of a machine name, a timestamp and a flag stating whether the machine was running.

#### Scenario: Sample is stored
- **WHEN** an activity sample is created with machine name, timestamp and running flag
- **THEN** it can be read back with exactly those values

### Requirement: Exact SRS identifiers and constants
The system SHALL use the machine names of SRS Table 1.2 (`SortingLine01`, `VacuumGripper02`, `ConveyorBelt01`, `VacuumGripper01`, `MultiProcessing01`, `HighBay01`, in this process order) and the SRS attribute names verbatim, and SHALL provide the Table 1.3 constants `IDLE_ENERGY_USAGE`, `ACTIVE_ENERGY_USAGE`, `RESTART_ENERGY_USAGE`, `HEAT_THRESHOLD`, `COOLING_INTERVAL_MS`, `OVERHEAT_TIMEOUT`, `RESTART_TIME`, `MAX_PACKETS`, `K` and `PREDICTION_RANDOM_SAMPLES` under exactly these names with the SRS values, time constants in milliseconds.

#### Scenario: Constants carry SRS values
- **WHEN** the constants are inspected
- **THEN** `HEAT_THRESHOLD` is 20, `COOLING_INTERVAL_MS` is 180000, `OVERHEAT_TIMEOUT` is 30000, `RESTART_TIME` is 5000, `RESTART_ENERGY_USAGE` is 60 and `MAX_PACKETS` is 100
