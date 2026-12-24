# run-compare Specification

## Purpose

Defines the page that compares the three most recent stored simulation runs side by side.

## Requirements

### Requirement: Page and links
The application SHALL offer a page "Compare runs", reachable from the navigation and from a link on the run list.

#### Scenario: Navigation entry
- **WHEN** a user looks at the navigation
- **THEN** it contains the entry "Compare runs" that opens the comparison

### Requirement: The three most recent runs
The page SHALL show the three stored runs with the highest IDs, newest first, side by side, and fewer if fewer runs exist; with no run it SHALL show a hint that no runs are stored. It SHALL select them without loading all runs.

#### Scenario: Four runs
- **WHEN** four runs are stored
- **THEN** the page shows the three newest in newest-first order and not the oldest

#### Scenario: No runs
- **WHEN** no run is stored
- **THEN** the page shows the hint "No runs stored yet"

### Requirement: Compared values
For each run the page SHALL show the start, the real duration, the packages per hour (the real throughput), the total energy in Wh, the expected and the generated packages and their difference in percent, `(generated − expected) ÷ expected × 100` with one decimal, and "-" if no package was expected.

#### Scenario: AC-5 run
- **WHEN** a run with 150 expected and 86 generated packages is shown
- **THEN** the difference is -42.7 %

### Requirement: Loading time
The newest three runs SHALL load in under 3 seconds with 20,000 stored runs (PER-5).

#### Scenario: Twenty thousand runs
- **WHEN** 20,000 runs are stored and the three newest are loaded
- **THEN** loading takes less than 3 seconds
