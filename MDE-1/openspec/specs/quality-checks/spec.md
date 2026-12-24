# quality-checks Specification

## Purpose

Defines the quality properties that are checked on the complete system and the measures they have to meet.

## Requirements

### Requirement: Response times with 20,000 runs
With 20,000 stored runs an optimization request SHALL complete in at most 10 seconds, and the first page of the run list, the data of the run comparison and the load of one run view SHALL each take at most 3 seconds.

#### Scenario: Scale test
- **WHEN** 20,000 runs are stored through the generated builders and the four operations are timed
- **THEN** the optimization takes at most 10 seconds and each of the other three at most 3 seconds

### Requirement: No hand-written SQL, configuration outside the code
The backend sources SHALL contain no `jdbc`, `prepareStatement` or `createStatement`, and the connection, the broker, the random seed and the replay SHALL be configured through properties and environment variables.

#### Scenario: Search
- **WHEN** the backend sources are searched for `jdbc`, `prepareStatement` and `createStatement`
- **THEN** nothing is found

### Requirement: Invalid messages do not stop the processing
A malformed MQTT message SHALL be counted as an error and SHALL NOT affect the processing of later messages.

#### Scenario: Malformed message during the replay
- **WHEN** a malformed message is published to the broker while the replay runs
- **THEN** the error count increases by one and the count of processed messages keeps growing

### Requirement: First-time use
A first-time user SHALL be able to start a run with the default parameters from the Monitoring page and open its results with at most five clicks and within five minutes, with no instruction beyond the labels of the pages.

#### Scenario: Walk through
- **WHEN** a user on the Monitoring page opens the Simulation page, starts a run with the default parameters and opens its results from the banner
- **THEN** at most five clicks are needed and the time is under five minutes

### Requirement: Acceptance criteria
The system SHALL meet the acceptance criteria AC-1 to AC-9 of the SRS: AC-1 on the deployed system and AC-2 to AC-9 through the engine, run-control and optimization tests; and with the default parameters at s = 50 the stored run SHALL show 86 generated packages within 4 packages and a total energy of 731.10 Wh within 5 %.

#### Scenario: Default run at s = 50
- **WHEN** a run with the default parameters and s = 50 is started through the user interface and ends
- **THEN** its stored results show 86 ± 4 generated packages and 731.10 Wh ± 5 % total energy
