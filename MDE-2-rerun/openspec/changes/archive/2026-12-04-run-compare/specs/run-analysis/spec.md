# Spec Delta

## ADDED Requirements

### Requirement: Comparison of the latest runs
A page SHALL show the three most recent stored runs, by descending run ID, side by side, each with its name, start date, real duration, packages per hour (its real throughput), total energy in Wh, expected and generated packages and their difference in percent, (generated − expected) ÷ expected × 100 with one decimal. With fewer stored runs it SHALL show those, and without any say that there are none. It SHALL be reachable from the navigation and from the run list.

#### Scenario: More than three runs
- **WHEN** four runs are stored
- **THEN** the three newest are shown, the newest first

#### Scenario: Difference
- **WHEN** a run expected 150 packages and generated 86
- **THEN** its difference reads "-42.7 %"

#### Scenario: Fewer runs
- **WHEN** one run is stored
- **THEN** it alone is shown

#### Scenario: No run
- **WHEN** no run is stored
- **THEN** the page says that there are no runs to compare

#### Scenario: Running run
- **WHEN** one of the three runs is still running
- **THEN** it is marked as running without results, and shows them once it has ended, without a reload

#### Scenario: Run without results
- **WHEN** a run was interrupted and expected no packages
- **THEN** no difference is computed for it

#### Scenario: From the run list
- **WHEN** a user follows the link of the run list
- **THEN** the comparison opens

#### Scenario: Many stored runs
- **WHEN** 20,000 runs are stored
- **THEN** the runs to compare are loaded within 3 s
