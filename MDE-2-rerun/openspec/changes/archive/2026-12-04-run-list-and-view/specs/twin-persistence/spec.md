# Spec Delta

## MODIFIED Requirements

### Requirement: Activity samples
Every second the system SHALL record for each machine whether the `state` received from the live line is `RUNNING`, and SHALL keep only the newest 60 such live samples per machine. Samples of a simulation run are not live samples and do not count among them.

#### Scenario: Long operation
- **WHEN** the system has recorded for more than a minute
- **THEN** each machine has exactly 60 live samples, the newest ones

#### Scenario: Restart with simulated samples stored
- **WHEN** the live recording resumes while simulated samples are stored
- **THEN** it neither counts nor removes them

#### Scenario: Short of memory
- **WHEN** the backend has let older samples go from its memory, as with a large database
- **THEN** it still keeps only the newest 60 per machine
