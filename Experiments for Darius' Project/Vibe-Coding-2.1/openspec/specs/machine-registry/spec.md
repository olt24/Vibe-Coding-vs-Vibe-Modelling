# machine-registry Specification

## Purpose

Defines which machines of the production line DTPS monitors, how they are configured, which attributes they hold and how they are read.

## Requirements

### Requirement: Machines come from a configuration file
At start the backend SHALL register the machines listed in the machine configuration file, which gives a base topic and, per machine type, the invented factors `co2PerEvent` (g) and `electricityKwhPerEvent` (kWh) and the instances as topic suffixes (ING-2). Instances and factors SHALL be changeable without code changes or rebuild (MAI-1).

#### Scenario: Delivered configuration
- **WHEN** the backend starts with the delivered file
- **THEN** six machines of base topic `PLC/Island 1/` are registered with the types and factors of Table 3.2: ConveyorBelt 0.8 and 0.001, HighBay 1.4 and 0.006, MultiProcessingwithOven 2.2 and 0.015, SortingLine 1.0 and 0.0015, VacuumGripper 1.2 and 0.0012

#### Scenario: Changed factor
- **WHEN** a factor in the file is changed and the backend is restarted
- **THEN** the machines of that type are served with the new value

#### Scenario: Other file
- **WHEN** the property `dtps.machines-file` names another file
- **THEN** that file is used

### Requirement: Invalid configuration stops startup
When the configuration file is missing or invalid, the backend SHALL NOT start and SHALL report the file and the reason.

#### Scenario: Missing file
- **WHEN** the file does not exist
- **THEN** startup fails with a message that names the path

#### Scenario: Invalid content
- **WHEN** the file is not valid JSON, lacks a required field, has a negative or non-numeric factor, names an unknown machine type, or lists an instance that does not give a unique machine ID ending in a number
- **THEN** startup fails with a message that says what is wrong

#### Scenario: Over-long names
- **WHEN** an instance gives a machine ID of more than 100 characters or a topic of more than 500 characters
- **THEN** startup fails with a configuration message that states the limit

### Requirement: Registration order and identity
Machines SHALL be registered in the file's order. Each SHALL have a unique system-generated identifier (DAT-2), `name` equal to its type, `mqttTopic` equal to the base topic followed by its suffix, a `machineId` equal to the last topic segment, and `displayName` equal to its type, ` #` and the number that ends the machine ID.

#### Scenario: Delivered registration order
- **WHEN** the backend starts with the delivered file
- **THEN** the registration order is ConveyorBelt #1, HighBay #1, MultiProcessingwithOven #1, SortingLine #1, VacuumGripper #1, VacuumGripper #2

#### Scenario: Display name
- **WHEN** a machine of type `MultiProcessingwithOven` has the machine ID `MultiProcessing01`
- **THEN** its display name is `MultiProcessingwithOven #1`

### Requirement: Attributes and initial values
Every machine SHALL start in state `STOPPED` with `lastMaintenance` "Never" and `maintenanceDue` "Unknown", and with the attributes of its type in Table 3.1 at their initial values: booleans false and the gripper's `rotation`, `height` and `forward` 0. The states are STOPPED, RUNNING, UNINITIALIZED_IDLE, INITIALIZED_IDLE, UNINITIALIZED_ACTIVE, INITIALIZED_ACTIVE and ERROR.

#### Scenario: Attributes per type
- **WHEN** the machines are read right after start
- **THEN** SortingLine has `conveyorRunning`, `compressorRunning`, `actRedEjector`; VacuumGripper has `actVerticalUp`, `actVerticalDown`, `actRotRight`, `actRotLeft`, `actArmOut`, `actArmIn`, `compressorOn`, `valve`, `rotation`, `height`, `forward`; ConveyorBelt has `forward`, `conveyorRunning`; MultiProcessingwithOven has `conveyorRunning`, `actOvenInward`, `sensOven`, `ovenLight`, `actGripperToOven`, `sensTurntablePosVacuum`, `actRotClockwise`, `sensTurntablePosSaw`, `actSaw`, `conveyorForward`, `compressor`; HighBay has `actDown`, `actUp`, `actCantileverForward`, `actCantileverBackward`

#### Scenario: Meaning of forward
- **WHEN** a conveyor belt and a vacuum gripper are read
- **THEN** the belt's `forward` is a boolean and the gripper's `forward` is a number in mm

### Requirement: Invented temperature and RPM
At registration each machine SHALL get a temperature drawn uniformly from 43 to 65 °C, rounded to two decimals, and an RPM drawn uniformly from the integers 100 to 140. Both SHALL stay fixed while the backend runs (MON-7).

#### Scenario: Ranges
- **WHEN** machines are registered
- **THEN** every temperature lies in 43 to 65 with at most two decimals and every RPM is an integer from 100 to 140

#### Scenario: Fixed values
- **WHEN** the machines are read twice
- **THEN** temperature and RPM are the same

### Requirement: Machines are held in the database
The backend SHALL hold the machines, with all their attributes, in its database while it runs (DAT-1).

#### Scenario: Stored change
- **WHEN** an attribute of a stored machine is changed and saved
- **THEN** reading the machines returns the new value

### Requirement: Machines are readable in line order
`GET /api/machines` SHALL answer with the machines in line order SortingLine01, VacuumGripper01, ConveyorBelt01, VacuumGripper02, MultiProcessing01, HighBay01, followed by other configured machines in registration order. Each SHALL carry `machineId`, `lineIndex`, `registrationIndex` and the attribute names of Tables 5.1 and 3.1.

#### Scenario: Line order
- **WHEN** `GET /api/machines` is called with the delivered configuration
- **THEN** the six machines appear in line order with `lineIndex` 0 to 5 and their registration positions in `registrationIndex`, starting at 0

#### Scenario: Additional instance
- **WHEN** the file configures an instance that is not one of the six line machines
- **THEN** it is served after the line machines
