# machine-registry Specification

## Purpose

Defines which monitored machines DTPS knows: how they are configured, registered and initialised at backend start, what each of them holds, and in which order and by which key they are found.

## Requirements

### Requirement: Machine configuration file
The backend SHALL read the machines from a configuration file that states the base topic and, in order, each machine type with its CO2 factor (g per event), its energy factor (kWh per event) and its instances as topic suffixes below the base topic. The delivered file SHALL hold base topic `PLC/Island 1/` and exactly the rows, values and order of SRS Table 3.2.

#### Scenario: Delivered configuration
- **WHEN** the backend starts with the delivered configuration
- **THEN** it knows ConveyorBelt (0.8, 0.001), HighBay (1.4, 0.006), MultiProcessingwithOven (2.2, 0.015), SortingLine (1.0, 0.0015) and VacuumGripper (1.2, 0.0012), the last with two instances

### Requirement: Configuration changes need no code change
The user SHALL be able to point the backend to an external configuration file with the setting `dtps.machines.config`. Changing instances or factors in that file SHALL change the registered machines accordingly, without a code change.

#### Scenario: External file with other values
- **WHEN** the backend starts with an external file that changes a factor and the instances
- **THEN** the registered machines have the changed factor and exactly the listed instances

### Requirement: Machines are registered in file order
At start the backend SHALL register one monitored machine per configured instance, in the order of the file, and SHALL keep that registration order.

#### Scenario: Delivered configuration
- **WHEN** the backend has started with the delivered configuration
- **THEN** six machines exist in the registration order ConveyorBelt01, HighBay01, MultiProcessing01, SortingLine01, VacuumGripper01, VacuumGripper02

### Requirement: Machine names and topic
A registered machine's name SHALL be its type, its topic SHALL be the base topic followed by its suffix, and its display name SHALL be its type, a space, `#` and the number that ends its machine ID without leading zeros. The machine ID is the last topic segment.

#### Scenario: Display names
- **WHEN** the six delivered machines are registered
- **THEN** their display names are SortingLine #1, VacuumGripper #1, ConveyorBelt #1, VacuumGripper #2, MultiProcessingwithOven #1 and HighBay #1

#### Scenario: Type differs from the machine ID
- **WHEN** an instance of type MultiProcessingwithOven has the ID MultiProcessing01
- **THEN** its display name is `MultiProcessingwithOven #1`
- **AND** its topic is `PLC/Island 1/MultiProcessing/MultiProcessing01`

### Requirement: Attributes of a monitored machine
Every monitored machine SHALL hold name, display name, topic, state, temperature, RPM, both factors, last maintenance and maintenance due, plus exactly the attributes SRS Table 3.1 lists for its type, under those names. The state SHALL be one of STOPPED, RUNNING, UNINITIALIZED_IDLE, INITIALIZED_IDLE, UNINITIALIZED_ACTIVE, INITIALIZED_ACTIVE and ERROR.

#### Scenario: A client loads the machines
- **WHEN** a connected client loads all monitored machines as one list
- **THEN** it receives every registered machine
- **AND** can read the attributes of each machine's own type, with the identifiers and values the backend holds

### Requirement: Initial values
A registered machine SHALL start in state STOPPED, with every boolean attribute false, a gripper's rotation, height and forward 0, last maintenance "Never" and maintenance due "Unknown".

#### Scenario: Freshly started backend
- **WHEN** the backend has just started
- **THEN** every machine shows these initial values

### Requirement: Invented temperature and RPM
At registration each machine SHALL get a temperature drawn uniformly from 43 to 65 °C and rounded to two decimals, and an RPM drawn uniformly from the integers 100 to 140. Both SHALL stay fixed while the backend runs.

#### Scenario: Ranges
- **WHEN** machines are registered
- **THEN** every temperature lies between 43.00 and 65.00 with at most two decimals
- **AND** every RPM is an integer from 100 to 140

### Requirement: Lookup in line order
The backend SHALL provide all monitored machines in line order: SortingLine01, VacuumGripper01, ConveyorBelt01, VacuumGripper02, MultiProcessing01, HighBay01. Any other configured instance SHALL follow these in registration order.

#### Scenario: Delivered configuration
- **WHEN** the machines are listed in line order
- **THEN** they appear in the order of SRS Table 1.2

#### Scenario: Additional instance
- **WHEN** the configuration lists further instances before and between the six
- **THEN** the six keep line order and the further ones follow in registration order

### Requirement: Lookup by schedule key
The backend SHALL find the monitored machine of each schedule key of SRS Table 1.2: sortingLine, vacuumGripper1, conveyorBelt, vacuumGripper2, multiProcessing and highBay. A key that is unknown, or whose machine is not registered, SHALL find no machine.

#### Scenario: Each key
- **WHEN** each of the six keys is looked up with the delivered configuration
- **THEN** it yields SortingLine01, VacuumGripper01, ConveyorBelt01, VacuumGripper02, MultiProcessing01 and HighBay01 respectively

#### Scenario: Nothing to find
- **WHEN** an unknown key, or the key of an instance missing from the configuration, is looked up
- **THEN** no machine is found

### Requirement: Invalid or unsupported configuration
The backend SHALL NOT start with a configuration that it cannot read or that is invalid, and SHALL say what is wrong. A configured type that DTPS does not support SHALL be logged and skipped, and the other machines SHALL still be registered.

#### Scenario: Invalid configuration
- **WHEN** the file is missing or not JSON, lacks a value, has a negative factor, lists an instance whose ID does not end in a number or is not a topic of four segments, or lists a machine ID twice
- **THEN** the start fails with a message that names the problem, and no machine is registered

#### Scenario: Unsupported type
- **WHEN** the file lists a type without support, such as PunchingMachine
- **THEN** a warning names it and all supported machines are registered
