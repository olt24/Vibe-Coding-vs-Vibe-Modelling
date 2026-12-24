# run-history Specification

## Purpose

Lets a production analyst find every stored simulation run, open one, and compare the most recent ones side by side.

## Requirements

### Requirement: Run states
Every stored run SHALL be given a state: `ENDED` if its end is stored; `ACTIVE` if it is the run that is going on; otherwise `INTERRUPTED`, a run whose end was never stored (PLAN.md I-13). A run that is going on SHALL never be given as interrupted. Values that a run does not have SHALL be null in the API and "—" in the UI, and active and interrupted runs SHALL be marked as such.

#### Scenario: Active run
- **WHEN** runs are read while a run is going on, also as it starts or ends
- **THEN** it is `ACTIVE` or `ENDED`

#### Scenario: Interrupted run
- **WHEN** the backend ended without storing the end of a run and has started again
- **THEN** that run is `INTERRUPTED`, listed with its parameters and without duration or results, also while another run is active

### Requirement: Run list request
`GET /api/runs?page=0&size=50` SHALL give `total`, `page`, `size` and `runs`: the stored runs of that page, newest first (by ID), each `{id, name, state, timeStarted, durationMillis, speedMultiplier, packageGenerationInterval, changedMultipliers}`, the last counting the machines with m ≠ 1.0. `page` counts from 0 and `size` is 1 to 100, by default 0 and 50; other values SHALL give 400 with a message.

#### Scenario: Pages
- **WHEN** 5 runs are stored and pages of size 2 are read
- **THEN** page 0 holds runs 5 and 4, page 1 runs 3 and 2, page 2 run 1 and page 3 none, each with `total` 5

#### Scenario: Changed multipliers
- **WHEN** a run was started with m 1.0 for four machines, 0.9 and 2.0 for the other two
- **THEN** its `changedMultipliers` is 2

#### Scenario: Invalid page
- **WHEN** `page` is -1 or not a number, or `size` is 0 or 101
- **THEN** the response is 400 with a message

### Requirement: Recent runs request
`GET /api/runs/recent` SHALL give the three most recent runs, newest first, or all if fewer: `{id, name, state, timeStarted, durationMillis, packagesPerHour, totalEnergyWh, expectedPackages, generatedPackages, differencePercent}`. `packagesPerHour` is N ÷ (T ÷ 60) (PLAN.md I-16) and `differencePercent` is (generated − expected) ÷ expected × 100. A run whose end is not stored has null for duration and for all that follows it.

#### Scenario: Difference
- **WHEN** a run with 150 expected packages ended with 86 generated
- **THEN** its `differencePercent` is -42.67 to two decimals

#### Scenario: Four runs
- **WHEN** four runs are stored
- **THEN** only the three newest are given

### Requirement: Single run request
`GET /api/runs/{id}` SHALL give the run's `id`, `name`, `state`, `timeStarted`, `timeEnded`, `durationMillis`, `parameters`, in the form in which they were given at the start, and `results`, which is null unless the run is `ENDED`. For an ID with no run, also one that is not a number, it SHALL answer 404 with the message "Run not found".

#### Scenario: Stored parameters
- **WHEN** a stored run is read
- **THEN** its parameters are those it was started with

#### Scenario: Unknown run
- **WHEN** `GET /api/runs/999999` or `GET /api/runs/abc` is requested and there is no such run
- **THEN** the response is 404 with the message "Run not found"

#### Scenario: Without results
- **WHEN** an active or interrupted run is read
- **THEN** its `results` is null

### Requirement: Run list view
The UI SHALL offer a view at `/runs`, reachable from the navigation, that lists all stored runs newest first in pages of 50, with name, start time in the browser's local time, real duration as h:mm:ss, s, g and the number of machines with m ≠ 1.0 (ANA-1, PLAN.md I-22). It SHALL say how many runs there are, link to the comparison, and say so when there is no run. Selecting a run SHALL open `/runs/:id`. The page SHALL be part of the address.

#### Scenario: More than a page
- **WHEN** 60 runs are stored and the user goes to the next page
- **THEN** the first page showed the 50 newest and the second shows the other 10, and its address opens that page again

#### Scenario: Open a run
- **WHEN** the user selects a run in the list
- **THEN** the view of that run is shown

#### Scenario: No run yet
- **WHEN** no run is stored
- **THEN** the view says so, with a link to the simulation view

### Requirement: Comparison view
The UI SHALL offer a view at `/runs/compare` that shows the three most recent runs side by side, newest first, each a link to its run, with start date, real duration, packages per hour, total energy in Wh, expected packages, generated packages and their difference in % with its sign; packages per hour, energy and difference with two decimals (ANA-2).

#### Scenario: Three of four
- **WHEN** four runs are stored
- **THEN** exactly the three newest are compared

#### Scenario: Fewer than three
- **WHEN** one or two runs are stored
- **THEN** those are shown, and the view says how many there are; with none it says so, with a link to the simulation view

#### Scenario: Sign
- **WHEN** a run generated fewer, more or exactly as many packages as expected
- **THEN** its difference reads with "-", with "+", or as 0.00 %

### Requirement: Run view
The UI SHALL offer a view at `/runs/:id` with the run's name, marked if active or interrupted, its start time and stored parameters: duration, s, g and the six multipliers. For an unknown ID it SHALL say "Run not found", with a link to the list.

#### Scenario: Deep link
- **WHEN** a user opens the address of a stored run directly
- **THEN** its name and parameters are shown

#### Scenario: Unknown ID
- **WHEN** a user opens `/runs/999999` or `/runs/abc` and there is no such run
- **THEN** the view says "Run not found"

### Requirement: Run views follow the runs
An open run list, comparison or run view SHALL show a start or end of a run without a reload, wherever it happened, also one that happened while the UI had no connection, once it is connected again. When the runs cannot be loaded, the view SHALL say so.

#### Scenario: A run starts and ends
- **WHEN** a run is started and ends while the view is open
- **THEN** it appears marked as active, and then unmarked, with its duration and, in the comparison, its results

#### Scenario: Reconnected
- **WHEN** a run started and ended while the connection was lost
- **THEN** the view shows it after reconnecting

#### Scenario: Loading fails
- **WHEN** the backend does not answer the request for runs
- **THEN** the view says that the runs could not be loaded, and shows them once a later load succeeds

### Requirement: Results of a run
The `results` of an ended run SHALL hold SRS Table 4.3: `expectedPackages`, `generatedPackages`, `completedPackages`, `packagesPerColour`, `estimatedThroughput`, `realThroughput`, `estimatedTimePerPackage`, `realTimePerPackage`, `packagesPerHour`, `averageLeadTimeSeconds` (null without a completed package), `totalEnergyWh`, `energyPerPackageWh`, and the series `energyPerHourWh` and `energyPerMinuteWh`, each entry the energy used in its interval (PLAN.md I-17).

#### Scenario: As the model computed them
- **WHEN** a run has ended and is read
- **THEN** every result equals what the simulation model computed at its end

#### Scenario: Computed from the records
- **WHEN** a run is read
- **THEN** completed packages, packages per colour, average lead time and energy per package are computed from its package records and stored totals at that request (PLAN.md I-15)

### Requirement: Machine results of a run
The `results` SHALL also hold `machines`, the six in process order, each with `machineName`, `energyWh`, `energySharePercent` of the total, `energyPerPackageWh` per generated package, `overheatingCounter` and `processedSteps`, and `mostOverheated`, the names of every machine with the most overheating events, in process order, none if no machine overheated. A share or an energy per package whose divisor is 0 SHALL be 0 (PLAN.md I-18).

#### Scenario: Ties
- **WHEN** two or more machines share the highest number of overheating events
- **THEN** `mostOverheated` names all of them

#### Scenario: No overheating
- **WHEN** no machine overheated
- **THEN** `mostOverheated` is empty

#### Scenario: Shares
- **WHEN** a run used energy
- **THEN** the shares of the six machines add up to 100 %

### Requirement: Results in the run view
For an ended run the view at `/runs/:id` SHALL show, besides its parameters, every result of SRS Table 4.3: packages and their colours, estimated and real throughput and time per package, average lead time ("—" without a completed package), total energy and energy per package, and the machines' values. Energies, throughput and times per package, and the lead time, SHALL have two decimals and their units (ANA-3).

#### Scenario: AC-4
- **WHEN** a run with T = 60, g = 1.5 and every m 1.0 has ended and is opened
- **THEN** it reads 40 expected, 36 generated and 33 completed packages, within the tolerances of SRS chapter 7, a real throughput of 36.00 packages/h and a real time per package of 1.67 min

#### Scenario: No completed package
- **WHEN** an ended run has no completed package
- **THEN** the average lead time reads "—"

### Requirement: Result charts
The view SHALL chart, for an ended run: overheating events per machine; packages per simulated hour; estimated against real throughput; estimated against real time per package; total energy over simulated time, per interval, per minute when T ≤ 300 min and per hour otherwise; and energy per machine (ANA-4, PLAN.md I-17). Each chart SHALL be titled and have a named value axis; its other axis is named, or its bars are.

#### Scenario: All charts
- **WHEN** an ended run is opened
- **THEN** all six charts are shown with the run's values

#### Scenario: Series switch
- **WHEN** a run with T = 300 and one with T = 301 are opened
- **THEN** the energy of the first is charted per minute and that of the second per hour

#### Scenario: Stopped early
- **WHEN** a run with T = 600 that was stopped after 2 simulated minutes is opened
- **THEN** its energy is charted per hour, in one entry up to the stop

### Requirement: Machine table
The view SHALL list the machines in process order in a table with energy in Wh, share of the total energy in %, energy per generated package in Wh, overheating events and processed packages. It SHALL name the machine, or all tied machines, with the most overheating events, or say that no machine overheated (ANA-5, PLAN.md I-18).

#### Scenario: One machine
- **WHEN** only VacuumGripper01 has the most events, 2 of them
- **THEN** the view names VacuumGripper01 and the 2 events

#### Scenario: Tie in the view
- **WHEN** two machines share the most events
- **THEN** the view names both

#### Scenario: Nothing overheated
- **WHEN** no machine overheated
- **THEN** the view says that no machine overheated

### Requirement: Runs without results
For an active run the view SHALL show its parameters and say that its results appear when it ends, and SHALL show them without a reload once its end is stored. For an interrupted run it SHALL say that the run has no results. In both cases it SHALL show no result, chart or machine table.

#### Scenario: Run ends while open
- **WHEN** the view of an active run is open as the run ends
- **THEN** the results, charts and table appear

#### Scenario: Interrupted run
- **WHEN** an interrupted run is opened
- **THEN** the view says that it has no results
