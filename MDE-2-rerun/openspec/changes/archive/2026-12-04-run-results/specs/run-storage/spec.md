## MODIFIED Requirements

### Requirement: Results stored at its end
When a run is finished, the system SHALL store its end time, its real duration in milliseconds, expected and generated packages, estimated and real throughput, estimated and real time per package, packages per hour, total energy, both energy series (per hour and per recent minute) and each machine's energy, `overheatingCounter` and `processedSteps`, and SHALL no longer flag it as running.

#### Scenario: Finishing a run
- **WHEN** a running run is finished with results
- **THEN** it shows these results, end time and duration, and is not running

#### Scenario: Long series
- **WHEN** a run is finished with an energy series of 8760 entries
- **THEN** all entries are stored in their order, repeated values included

#### Scenario: Results that do not fit
- **WHEN** results are handed in for an unknown or already finished run, or without exactly one result per machine
- **THEN** they are rejected and nothing stored is changed

#### Scenario: Both series
- **WHEN** a run is finished with the results of a simulated run
- **THEN** the hourly series and the series of the recent minutes are stored separately and survive a restart
