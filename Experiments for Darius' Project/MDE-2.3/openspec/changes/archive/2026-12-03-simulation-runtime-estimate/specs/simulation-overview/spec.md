# Spec Delta

## ADDED Requirements

### Requirement: Runtime estimate in the form
The new-run form SHALL show the estimated plant time and real time of the configured run, both in seconds with at most three decimals, and SHALL update them while the user edits.

#### Scenario: Full run
- **WHEN** a full run with 1 red and 1 blue workpiece, COLOR_SORTED, no errors and speed 1 is configured
- **THEN** the form shows 89 s plant time and 89 s real time

#### Scenario: Partial run with errors
- **WHEN** a partial run of multiProcessing with 10 red and 10 blue, RANDOM, error chance 10 %, recovery 10 s and speed 100 is configured
- **THEN** the form shows 420 s plant time and 4.2 s real time

### Requirement: Estimated plant time
The plant-time estimate SHALL be the number N of workpieces times the cycle, which is the sum of the six machine cycles (44,000 ms) for a full run and the largest selected cycle for a partial run, plus 500 ms for each tool swap if the sorting line takes part, plus N times the transitions times the error chance times the recovery time. Colour surcharges are not part of it.

#### Scenario: Transitions of a partial run
- **WHEN** a partial run has errors
- **THEN** the transitions are those of the selected machine with the largest cycle, and the sorting line's if it ties with the conveyor belt

#### Scenario: Without the sorting line
- **WHEN** a partial run leaves out the sorting line
- **THEN** no tool swap is counted

### Requirement: Estimated tool swaps
The estimate SHALL count floor(N ÷ 2) + 1 swaps for the order RANDOM, 2 for COLOR_SORTED with both colours and 1 otherwise.

#### Scenario: Each case
- **WHEN** there are 5 red and 2 blue workpieces in random order, sorted with both colours, or sorted with one colour
- **THEN** 4, 2 and 1 swaps are counted

### Requirement: Estimated real time and warning
The real-time estimate SHALL be the plant-time estimate divided by the speed modifier. The form SHALL flag a real-time estimate above 10 minutes.

#### Scenario: Around the limit
- **WHEN** the real-time estimate is 10 minutes or less
- **THEN** no warning is shown, and one is shown as soon as it is longer

### Requirement: No estimate without a complete configuration
The form SHALL show no estimate while no workpiece or, for a partial run, no machine is selected, or while a value the estimate uses is not acceptable.

#### Scenario: Nothing selected
- **WHEN** both workpiece counts are 0 or a partial run has no machine
- **THEN** neither estimate nor warning is shown

#### Scenario: Unacceptable value
- **WHEN** a workpiece count, the error chance or the recovery time is empty or outside its range
- **THEN** no estimate is shown
