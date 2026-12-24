# machines-api Specification

## Purpose
Defines how clients read the registered machines and in which order they are listed.

## Requirements

### Requirement: List machines
The backend SHALL answer `GET /api/machines` with HTTP 200 and a JSON array holding every registered machine with its identifier, `machineId`, `lineIndex`, `registrationIndex`, `name`, `displayName`, `mqttTopic`, `state`, `temperature`, `rpm`, `co2PerEvent`, `electricityKwhPerEvent`, `lastMaintenance`, `maintenanceDue` and the attributes of its type.

#### Scenario: Six machines
- **WHEN** a client requests `GET /api/machines` after a start with the delivered file
- **THEN** the response holds six machines with all those fields

### Requirement: Line order
The list SHALL be in line order: SortingLine01, VacuumGripper01, ConveyorBelt01, VacuumGripper02, MultiProcessing01, HighBay01, followed by any further configured machines in registration order. `lineIndex` SHALL be the position in that order and `registrationIndex` the position in registration order.

#### Scenario: Order of the delivered line
- **WHEN** a client requests `GET /api/machines`
- **THEN** the machine IDs appear in the order SortingLine01, VacuumGripper01, ConveyorBelt01, VacuumGripper02, MultiProcessing01, HighBay01 with lineIndex 0 to 5, and registrationIndex 3, 4, 0, 5, 2, 1

#### Scenario: Additional machine
- **WHEN** the configuration lists a machine ID that is not one of the six
- **THEN** it is listed after the six, in registration order
