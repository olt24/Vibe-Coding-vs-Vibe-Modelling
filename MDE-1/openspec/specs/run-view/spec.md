# run-view Specification

## Purpose

Defines the page `gui/RunView/<id>` that shows the parameters and the stored results of one simulation run.

## Requirements

### Requirement: Parameters of the run
The run view SHALL show the parameters of the run: the simulated duration T in minutes, the speed multiplier s, the package generation interval g and the six machine power multipliers labelled with the machine names in process order.

#### Scenario: Parameters shown
- **WHEN** a run with T = 150 minutes and s = 2 is opened
- **THEN** the view shows T = 150 min, s = 2, g and the six multipliers by machine name

### Requirement: Stored results
The run view SHALL show the stored results of Table 4.3: expected and generated packages, estimated and real throughput, estimated and real time per package, packages per hour, total energy, the energy per package (total energy divided by the number of generated packages, 0 if there are none) and for each machine its energy, overheating counter and processed steps. Completed packages, packages per colour and the lead time are not shown, because they are not stored.

#### Scenario: No packages
- **WHEN** a run with 0 generated packages is opened
- **THEN** the energy per package is 0

### Requirement: Run not found
For an ID that does not belong to a run the view SHALL show the message "Run not found" instead of failing.

#### Scenario: Unknown ID
- **WHEN** the page `gui/RunView/999999` is opened and no such run exists
- **THEN** the message "Run not found" is shown

### Requirement: Run still running
While the run is still running the view SHALL say so.

#### Scenario: Running run
- **WHEN** the opened run has `running` true
- **THEN** the view says that the run is still running
