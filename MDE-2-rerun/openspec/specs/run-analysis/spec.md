# run-analysis Specification

## Purpose

Lets a user find any stored simulation run and read its parameters and results.

## Requirements

### Requirement: Run list
A page "Runs" SHALL list the stored runs newest first, by descending run ID, each with its name, start time, real duration and the parameter summary "s = <s>, g = <g>, <n> machines with m ≠ 1.0", where n counts the `machinePowerMultipliers` other than 1.0. It SHALL show the newest `RUN_PAGE_SIZE` (50) runs and offer 50 more while older ones exist.

#### Scenario: Newest first
- **WHEN** three runs are stored
- **THEN** the list shows the one started last at the top

#### Scenario: Summary
- **WHEN** a run was configured with s = 2, g = 1.0 and only `VacuumGripper01` at 2.0
- **THEN** its summary reads "s = 2, g = 1.0, 1 machines with m ≠ 1.0"

#### Scenario: More than a page
- **WHEN** 60 runs are stored
- **THEN** 50 are listed with a button "Show more", and after pressing it all 60 are listed and the button is gone

#### Scenario: A run starts
- **WHEN** a run is started while the list is open
- **THEN** it appears at the top without a reload

#### Scenario: Many stored runs
- **WHEN** 20,000 runs are stored
- **THEN** the first page of the list is loaded within 3 s

### Requirement: Opening a run
Selecting a run in the list SHALL open `gui/RunView/<id>` of that run.

#### Scenario: Selecting a row
- **WHEN** a user selects a run
- **THEN** the view of that run opens

### Requirement: Run view
The view of a run SHALL show its parameters (simulated duration T in minutes, s, g and the multiplier of each machine by name) and its stored results: expected and generated packages, estimated and real throughput, estimated and real time per package, packages per simulated hour, total energy, energy per package (total energy ÷ generated packages, 0 if none) and per machine its energy, overheating counter and processed steps.

#### Scenario: A finished run
- **WHEN** a user opens a finished run
- **THEN** its parameters and results are shown

#### Scenario: No package
- **WHEN** a run generated no package
- **THEN** its energy per package reads 0

#### Scenario: Running run
- **WHEN** the shown run is still running
- **THEN** the view says so, and shows the results once the run has ended, without a reload

### Requirement: Unknown run
Opening a run ID that does not exist SHALL show the message "Run not found".

#### Scenario: Unknown ID
- **WHEN** a user opens `gui/RunView/999999` and there is no such run
- **THEN** the page shows "Run not found" and no results

### Requirement: Charts of a run
The view of a finished run SHALL chart: the overheating events of each machine, in process order; the generated packages of each simulated hour, labelled "h0", "h1", …; estimated against real throughput in packages per hour; estimated against real time per package in minutes; the total energy over simulated time in Wh; and the energy of each machine in Wh.

#### Scenario: Overheating events
- **WHEN** a user opens the run of AC-5
- **THEN** six bars show 0, 1, 1, 5, 1 and 1 overheating events from `SortingLine01` to `HighBay01`

#### Scenario: Estimated against real
- **WHEN** a run has an estimated time per package of 1 min and a real one of 1.67 min
- **THEN** the two bars have these two heights, not rounded to whole numbers

#### Scenario: Short run
- **WHEN** a run's simulated duration is at most 300 min
- **THEN** its energy over time is charted per simulated minute

#### Scenario: Long run
- **WHEN** a run's simulated duration is more than 300 min
- **THEN** its energy over time is charted per simulated hour

#### Scenario: Running run
- **WHEN** the shown run is still running
- **THEN** there are no charts until it has ended

### Requirement: Machine table of a run
The view of a finished run SHALL list per machine, in process order, its energy (Wh), its share of the total energy (%), its energy per generated package (Wh, 0 if no package was generated), its overheating events and its processed steps, and name the machine or machines with the most overheating events, none if no machine overheated.

#### Scenario: Shares
- **WHEN** a run has used energy
- **THEN** the shares of the six machines add up to 100 % within 0.1

#### Scenario: One machine overheated most
- **WHEN** a user opens the run of AC-5
- **THEN** `VacuumGripper01` is named with its 5 events

#### Scenario: Tie
- **WHEN** two machines share the highest number of overheating events
- **THEN** both are named

#### Scenario: No overheating
- **WHEN** no machine overheated
- **THEN** no machine is named and the view says that none overheated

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
