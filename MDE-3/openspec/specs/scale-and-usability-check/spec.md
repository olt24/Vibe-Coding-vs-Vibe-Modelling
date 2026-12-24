# scale-and-usability-check Specification

## Purpose
Keeps the checks of the quality requirements that need the complete system: speed with many runs, source rules, the first-use path, tolerance of bad messages and the acceptance table.

## Requirements

### Requirement: Speed with 20,000 runs
With 20,000 stored runs, the optimization request (loading the run index and `requestSuggestions`) SHALL complete within 10 seconds, and the first page of the run list, the data of the run comparison and the load of one run view SHALL each complete within 3 seconds. A `slow` test SHALL check this.

#### Scenario: Scale test
- **WHEN** the slow tests are run (`gradle test -PincludeSlow=true`) with 20,000 seeded runs
- **THEN** the optimization request takes at most 10 s and the first page, the comparison data and the run view load take at most 3 s each

### Requirement: Source rules
The backend sources SHALL contain no hand-written SQL (no `jdbc`, `prepareStatement` or `createStatement`) and no hard-coded credentials. A test SHALL check this.

#### Scenario: Source scan
- **WHEN** the tests run
- **THEN** a scan of `backend/src/main/java` finds none of these patterns

### Requirement: First-use path
A first-time user SHALL be able to start a run with the default parameters and open its results with at most five clicks, starting on the Monitoring page: the navigation entry "Simulation", the button "Start run", and, when the run has ended, the button "Open results" in the banner. The pages SHALL need no instruction text beyond labels.

#### Scenario: Click count
- **WHEN** a user on the Monitoring page opens "Simulation", clicks "Start run", stops the run and clicks "Open results"
- **THEN** the results page of that run is open after four clicks

### Requirement: Malformed messages
A malformed message on the broker SHALL NOT stop the processing of later messages: the message counts in the backend log SHALL keep growing.

#### Scenario: Bad message during replay
- **WHEN** a malformed message is published while the replay runs
- **THEN** the counts of the next log lines are higher than before and the backend stays up

### Requirement: Acceptance table
Each of AC-1 to AC-9 SHALL be checked by at least one named passing test or one recorded check on the running system, and the run of the AC-5 parameters through the user interface at s = 50 SHALL store 86 generated packages within 4 packages and a total energy of 731.10 Wh within 5 %.

#### Scenario: AC-5 at speed 50
- **WHEN** a run with T = 150 min, s = 50 and default g and m is run through the user interface
- **THEN** its stored results show 86 packages within 4 and 731.10 Wh within 5 %
