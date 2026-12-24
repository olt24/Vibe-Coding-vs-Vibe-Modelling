# machine-catalog Specification

## Purpose

Names the six machines of Island 1 with their type, process order and accepted MQTT signals, so that every capability uses the same identifiers.

## Requirements

### Requirement: Machines in process order
The system SHALL know exactly the six machines of SRS Table 1.2, in the order `SortingLine01`, `VacuumGripper02`, `ConveyorBelt01`, `VacuumGripper01`, `MultiProcessing01`, `HighBay01`.

#### Scenario: Listing the machines
- **WHEN** the list of machines is requested
- **THEN** it holds the six names in process order

#### Scenario: Unknown machine
- **WHEN** a name outside Table 1.2, such as `PunchingMachine01`, is looked up
- **THEN** it is reported as unknown

### Requirement: Machine type
Each machine SHALL have the type given in SRS Table 1.2, with both vacuum grippers sharing the type VacuumGripper.

#### Scenario: Looking up a gripper
- **WHEN** the types of `VacuumGripper01` and `VacuumGripper02` are looked up
- **THEN** both are VacuumGripper

### Requirement: Accepted signals per type
For each machine type the system SHALL accept exactly the signal names that SRS Table 3.1 lists for that type, spelled as in the table, including `isExecuting` for every type.

#### Scenario: High bay lift signals
- **WHEN** the signals of the HighBay type are requested
- **THEN** they include `highbayActUp` and `highbayActDown`

#### Scenario: Signal of another type
- **WHEN** `sortingLineActRedEjector` is checked for the ConveyorBelt type
- **THEN** it is not accepted
