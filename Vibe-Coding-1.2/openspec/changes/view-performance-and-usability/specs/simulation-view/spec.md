# Spec Delta

## ADDED Requirements

### Requirement: First run without help
A user who has not seen FT-DT SHALL be able, from the start page and from what is written on the pages, to open the simulation view, start a run with the prefilled defaults, stop it and open its results from the offer at its end (USE-1, PLAN.md I-20).

#### Scenario: First run
- **WHEN** a user selects "Simulation" on the start page, then "Start run", then "Stop run", then "Open results"
- **THEN** the results of that run are shown

### Requirement: Plain words for a run
The buttons that start and stop a run SHALL say "Start run" and "Stop run". By those buttons the view SHALL say that a run with the default parameters takes 75 minutes and that a run can be stopped at any time, with its results kept. The defaults SHALL stay those of SRS Table 3.2.

#### Scenario: Hint
- **WHEN** a user opens the simulation view, with or without a run going on
- **THEN** it says how long the defaults take and that stopping keeps the results
