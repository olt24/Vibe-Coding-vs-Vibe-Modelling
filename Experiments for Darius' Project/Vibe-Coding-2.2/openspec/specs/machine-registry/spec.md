# machine-registry Specification

## Purpose
Defines how the six monitored machines of the production line are configured from a file, registered at start with their Table 3.1 attributes and initial values, persisted in H2 and served by GET /api/machines.

## Requirements

### Requirement: Machine configuration file
The machines SHALL be configured in a JSON file (path in property `dtps.machines-file`, default `config/machines.json` relative to the working directory) holding a base topic and an ordered list of types, each with `type`, `co2PerEvent`, `electricityKwhPerEvent` and `instances` (topic suffixes below the base topic).

#### Scenario: Change without code
- **WHEN** a factor in `config/machines.json` is changed and the backend restarted
- **THEN** `GET /api/machines` shows the new value

#### Scenario: Invalid or missing file
- **WHEN** the file is missing, is not valid JSON, lacks a required field, has a negative factor, an unsupported type, an empty instance list, or a duplicate machine ID
- **THEN** startup stops with a message naming the file and the problem

### Requirement: Delivered configuration
The delivered `config/machines.json` SHALL hold exactly Table 3.2: base topic `PLC/Island 1/` and the types ConveyorBelt (0.8 g, 0.001 kWh), HighBay (1.4, 0.006), MultiProcessingwithOven (2.2, 0.015), SortingLine (1.0, 0.0015) and VacuumGripper (1.2, 0.0012) in that order, with the instances ConveyorBelt01, HighBay01, MultiProcessing01, SortingLine01, VacuumGripper01 and VacuumGripper02.

#### Scenario: Delivered file
- **WHEN** `config/machines.json` is read
- **THEN** it lists those five types and six instances in that order

### Requirement: Registration at start
At start the backend SHALL register one machine per configured instance, in file order (ConveyorBelt #1, HighBay #1, MultiProcessingwithOven #1, SortingLine #1, VacuumGripper #1, VacuumGripper #2 for the delivered file), as a `MonitoringMachine` of the subtype of its type. `name` SHALL be the type, `mqttTopic` the base topic plus the instance suffix, and `displayName` the type, ` #` and the number ending the machine ID.

#### Scenario: Display name
- **WHEN** type `MultiProcessingwithOven` has the instance `MultiProcessing/MultiProcessing01`
- **THEN** its `displayName` is `MultiProcessingwithOven #1` and its `mqttTopic` is `PLC/Island 1/MultiProcessing/MultiProcessing01`

### Requirement: Initial attribute values
Each machine SHALL start with `state` STOPPED, `lastMaintenance` "Never", `maintenanceDue` "Unknown", the `co2PerEvent` and `electricityKwhPerEvent` of its type, and the attributes of its type from Table 3.1 at their initial values: booleans false and numbers 0. ConveyorBelt `forward` SHALL be a boolean and VacuumGripper `forward` a number in mm.

#### Scenario: Initial values
- **WHEN** the backend has just started
- **THEN** every machine is STOPPED with all Table 3.1 booleans false and `rotation`, `height` and gripper `forward` 0

### Requirement: Invented temperature and RPM
At registration each machine SHALL get a temperature drawn uniformly from 43 to 65 °C and rounded to two decimals, and an RPM drawn uniformly from the integers 100 to 140 inclusive. Both SHALL stay fixed while the backend runs.

#### Scenario: Ranges
- **WHEN** the machines are registered
- **THEN** each temperature is between 43.00 and 65.00 with at most two decimals and each RPM is an integer from 100 to 140

### Requirement: Persistence with unique identifiers
The machines SHALL be persisted in H2 in one table with a system-generated unique identifier per machine, without surviving a restart.

#### Scenario: Unique ids
- **WHEN** the machines are listed
- **THEN** all identifiers are distinct

### Requirement: Machines endpoint
`GET /api/machines` SHALL return the machines in line order (SortingLine01, VacuumGripper01, ConveyorBelt01, VacuumGripper02, MultiProcessing01, HighBay01; configured instances with other machine IDs after them in registration order), each with its entity attributes plus `machineId`, `lineIndex` and `registrationIndex`.

#### Scenario: Line order
- **WHEN** `GET /api/machines` is requested
- **THEN** the six machines are returned with `lineIndex` 0 to 5 in the order above and `registrationIndex` 0 to 5 in file order
