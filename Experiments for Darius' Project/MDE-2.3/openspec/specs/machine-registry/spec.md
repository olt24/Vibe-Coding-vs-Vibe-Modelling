# machine-registry Specification

## Purpose

Defines the monitored machines of the production line: how they are configured and registered, what they hold from the start, and how they are ordered and identified.

## Requirements

### Requirement: Machines are registered from the configuration file
At start the backend SHALL register one monitored machine per instance listed in the machine configuration, in the order of the file, and SHALL keep that registration order. A configured type that DTPS does not know SHALL be logged and skipped.

#### Scenario: Shipped configuration
- **WHEN** the backend starts with the shipped configuration
- **THEN** it holds six machines registered in the order ConveyorBelt, HighBay, MultiProcessingwithOven, SortingLine, VacuumGripper 01, VacuumGripper 02

#### Scenario: Unknown type
- **WHEN** the configuration lists a type DTPS does not know
- **THEN** that type is logged and skipped and all other instances are registered

#### Scenario: Invalid configuration
- **WHEN** the configuration cannot be read or lacks a required entry
- **THEN** the backend does not start and reports what is wrong

### Requirement: Configuration changes without code changes
Machine instances, the base topic and the invented factors per type SHALL come from a configuration file, and the operator SHALL be able to point DTPS to an external file instead of the shipped one.

#### Scenario: External configuration
- **WHEN** the backend is started with an external configuration that changes a factor and the instances
- **THEN** the registered machines and their factors follow that file

### Requirement: Naming of a monitored machine
A machine's name SHALL be its configured type, its topic the base topic followed by the instance suffix, and its display name the type, ` #` and the number ending its machine ID without leading zeros.

#### Scenario: Display names
- **WHEN** the shipped configuration is registered
- **THEN** the display names are ConveyorBelt #1, HighBay #1, MultiProcessingwithOven #1, SortingLine #1, VacuumGripper #1 and VacuumGripper #2

#### Scenario: Topic
- **WHEN** the instance `ConveyorBelt/ConveyorBelt01` is registered below `PLC/Island 1/`
- **THEN** its topic is `PLC/Island 1/ConveyorBelt/ConveyorBelt01`

### Requirement: Attributes and initial values
Each monitored machine SHALL hold the common attributes and the attributes of its type in SRS Table 3.1 and start with state STOPPED, all booleans false, gripper rotation, height and forward 0, last maintenance "Never", maintenance due "Unknown" and the factors of its type.

#### Scenario: Fresh machine
- **WHEN** a machine has just been registered
- **THEN** it has these initial values

#### Scenario: Visible to a client
- **WHEN** a client loads the monitored machines
- **THEN** it receives all of them and can read the attributes specific to each machine's type

### Requirement: Invented temperature and RPM
At registration each machine SHALL get a temperature drawn uniformly from 43 to 65 °C, rounded to two decimals, and an integer RPM drawn uniformly from 100 to 140. Both SHALL stay fixed while the backend runs.

#### Scenario: Ranges
- **WHEN** machines are registered
- **THEN** every temperature lies in 43.00–65.00 °C with at most two decimals and every RPM in 100–140

#### Scenario: Drawn once
- **WHEN** registration is requested again in a running backend
- **THEN** no machine is added and temperature and RPM do not change

### Requirement: Line order and identification by schedule key
DTPS SHALL provide the machines in line order, which is SortingLine #1, VacuumGripper #1, ConveyorBelt #1, VacuumGripper #2, MultiProcessingwithOven #1, HighBay #1, followed by any other configured instance in registration order. It SHALL find the machine belonging to a schedule key.

#### Scenario: Line order
- **WHEN** the machines of the shipped configuration are listed in line order
- **THEN** they appear in the order of SRS Table 1.2

#### Scenario: Additional instance
- **WHEN** an instance that Table 1.2 does not list is configured
- **THEN** it appears after the six listed ones, in registration order

#### Scenario: Schedule key
- **WHEN** the machine for the schedule key `vacuumGripper2` is requested
- **THEN** VacuumGripper #2 is returned, and nothing for an unknown key or a missing machine
