# machine-registry Specification

## Purpose

Defines the monitored machines of the production line: how they are registered from configuration, what they hold at the start and how they are ordered and identified.

## Requirements

### Requirement: Machines are registered from the configuration file
At start the backend SHALL register one monitored machine per instance listed in the machine configuration file, in the order of the file, and SHALL keep that registration order.

#### Scenario: Shipped configuration
- **WHEN** the backend starts with the shipped configuration
- **THEN** it holds six machines in the order of Table 3.2: ConveyorBelt01, HighBay01, MultiProcessing01, SortingLine01, VacuumGripper01, VacuumGripper02, each with the factors of its type

#### Scenario: Registration runs again
- **WHEN** registration runs while the machines already exist
- **THEN** no machine is added and no value changes

### Requirement: Machine identity
A machine's name SHALL be its configured type, its topic the base topic followed by the instance suffix, and its display name the type, ` #` and the number ending the machine ID without leading zeros. Each machine SHALL have a unique system-generated identifier.

#### Scenario: Multi-processing station
- **WHEN** type `MultiProcessingwithOven` has the instance `MultiProcessing/MultiProcessing01` below `PLC/Island 1/`
- **THEN** the machine has the topic `PLC/Island 1/MultiProcessing/MultiProcessing01` and the display name `MultiProcessingwithOven #1`

### Requirement: Attributes and initial values
Each machine SHALL hold the common attributes and the attributes of its type in Table 3.1 under those names, starting as STOPPED, with all booleans false, gripper `rotation`, `height` and `forward` 0, last maintenance "Never" and maintenance due "Unknown".

#### Scenario: Freshly started backend
- **WHEN** the backend has just started
- **THEN** every machine shows these initial values

#### Scenario: Client reads the machines
- **WHEN** a connected client loads the monitored machines
- **THEN** it receives all of them, each as its own type with its type's attributes

### Requirement: Invented temperature and RPM
At registration each machine SHALL get a temperature drawn uniformly from 43 to 65 °C rounded to two decimals and an RPM drawn uniformly from the integers 100 to 140. Both SHALL stay fixed while the backend runs.

#### Scenario: Values in range
- **WHEN** machines are registered
- **THEN** every temperature lies in 43.00–65.00 with at most two decimals and every RPM in 100–140

### Requirement: Line order
DTPS SHALL order machines in line order: SortingLine01, VacuumGripper01, ConveyorBelt01, VacuumGripper02, MultiProcessing01, HighBay01, followed by any other configured instance in registration order.

#### Scenario: Shipped configuration
- **WHEN** the machines are listed in line order
- **THEN** the display names are SortingLine #1, VacuumGripper #1, ConveyorBelt #1, VacuumGripper #2, MultiProcessingwithOven #1, HighBay #1

#### Scenario: Additional instance
- **WHEN** the configuration lists a further instance that is not one of the six
- **THEN** it follows the six in line order

### Requirement: Lookup by schedule key
DTPS SHALL find the machine of each schedule key of Table 1.2: sortingLine, vacuumGripper1, conveyorBelt, vacuumGripper2, multiProcessing, highBay.

#### Scenario: Gripper keys
- **WHEN** the machine for `vacuumGripper2` is looked up
- **THEN** the machine VacuumGripper #2 is found

#### Scenario: Unknown key or absent machine
- **WHEN** the key is unknown or its machine is not configured
- **THEN** no machine is found

### Requirement: Configurable instances and factors
Machine instances, factors and the base topic SHALL be changeable in a configuration file, which may lie outside the application, without code changes.

#### Scenario: External configuration
- **WHEN** the backend is pointed to an external file with a changed factor and a changed list of instances
- **THEN** the registered machines follow that file

#### Scenario: Unknown machine type
- **WHEN** the file lists a type that DTPS does not know
- **THEN** that type is logged and skipped and the other machines are registered

#### Scenario: Unusable configuration
- **WHEN** the file is missing, is not valid, lacks the base topic, a factor or the instances, repeats a machine ID or has a machine ID that does not end in a number
- **THEN** the backend does not start and names the problem
