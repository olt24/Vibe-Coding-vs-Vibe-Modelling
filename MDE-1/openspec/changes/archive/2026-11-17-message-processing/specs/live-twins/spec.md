## MODIFIED Requirements

### Requirement: Machine catalog
The system SHALL provide a catalog that maps each machine name to its machine type, lists the machines in process order and lists the allowed signal names per machine type according to Table 3.1.

#### Scenario: Process order
- **WHEN** the catalog lists the machines
- **THEN** the order is the process order of Table 1.2

#### Scenario: Unknown machine
- **WHEN** the catalog is asked for a machine name not in Table 1.2
- **THEN** it reports that the machine is unknown

#### Scenario: HighBay up and down signals
- **WHEN** the catalog lists the allowed signals of the HighBay type
- **THEN** it contains `highbayActUp` and `highbayActDown` and does not contain `highbayActCantileverUp` or `highbayActCantileverDown`
