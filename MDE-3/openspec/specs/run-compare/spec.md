# run-compare Specification

## Purpose
Shows the three most recent stored runs side by side so that the effect of changed parameters can be seen.

## Requirements

### Requirement: The three newest runs
The page `RunCompare` SHALL show the three stored runs with the highest IDs, newest first, one column per run. If fewer than three runs exist it SHALL show those. If no run exists it SHALL show a hint instead of columns.

#### Scenario: Four stored runs
- **WHEN** four runs are stored and the page is opened
- **THEN** it shows exactly the three newest, the run with the highest ID first, and not the oldest

#### Scenario: Two stored runs
- **WHEN** two runs are stored
- **THEN** the page shows two columns

#### Scenario: No run
- **WHEN** no run is stored
- **THEN** the page shows the hint "No runs are stored yet." and no column

### Requirement: Figures per run
Each column SHALL show the name of the run, its start date, its real duration, its packages per hour (the real throughput, one decimal), its total energy in Wh (one decimal), its expected packages, its generated packages and the difference between them in percent.

#### Scenario: AC-5 run
- **WHEN** a run with expected 150, generated 86, real throughput 34.4 and total energy 731.1 Wh is shown
- **THEN** its column shows "150", "86", "34.4", "731.1 Wh" and the difference "-42.7 %"

### Requirement: Difference in percent
The difference SHALL be (generated - expected) / expected x 100, rounded half up to one decimal on its magnitude, written with a sign for negative values ("-42.7 %", "12.5 %") and without one for zero ("0.0 %"). If the expected packages are 0 the difference SHALL be shown as "n/a".

#### Scenario: Fewer packages than expected
- **WHEN** expected is 150 and generated is 86
- **THEN** the difference is "-42.7 %"

#### Scenario: More packages than expected
- **WHEN** expected is 80 and generated is 90
- **THEN** the difference is "12.5 %"

#### Scenario: Nothing expected
- **WHEN** expected is 0
- **THEN** the difference is "n/a"

### Requirement: Selection without loading all runs
The page SHALL choose the runs by reading the IDs of all runs without loading any run, sorting them, and loading only the newest three runs with one batch call. With 20,000 stored runs the data of the page SHALL be ready within 3 seconds.

#### Scenario: Many runs
- **WHEN** 20,000 runs are stored and the page is opened
- **THEN** only the three newest runs are loaded into the client and the data is ready in under 3 seconds

### Requirement: Reaching the page
The run list page SHALL offer a button "Compare runs" that opens the page, and the navigation SHALL have an entry "Compare" with the target `/gui/RunCompare`.

#### Scenario: Navigation entry
- **WHEN** the navigation of any page is shown
- **THEN** it has the entry "Compare" next to "Runs"
