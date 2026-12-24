# run-analysis Specification

## Purpose

Defines how an analyst finds the stored simulation runs, opens one and compares the latest ones, and the API that serves this.

## Requirements

### Requirement: Run list API
`GET /api/runs?page=0&size=50` SHALL answer with `total`, `page`, `size` and `runs`, newest first, `page` counting from 0; the parameters may be left out. Each run has `id`, `name`, `status`, `timeStarted`, `durationMillis`, `speedMultiplier`, `packageGenerationInterval` and `changedMachines`, the number of multipliers that are not 1.0. A negative or non-numeric `page`, or a `size` outside 1 to 100, MUST be answered 400 with a message. (ANA-1, I-22)

#### Scenario: Newest first, in pages
- **WHEN** 120 runs are stored and pages 0, 1 and 2 are read with the default size
- **THEN** they hold 50, 50 and 20 runs, from the highest ID down without gaps or repeats, and `total` is 120

#### Scenario: Changed machines
- **WHEN** a run's multipliers are 1.0 for four machines, 0.9 for one and 2.0 for another
- **THEN** its `changedMachines` is 2

#### Scenario: Beyond the last page
- **WHEN** a page after the last one is read, or nothing is stored
- **THEN** `runs` is empty and `total` is the number of stored runs

#### Scenario: Unusable paging
- **WHEN** `page` is -1 or `x`, or `size` is 0 or 101
- **THEN** the answer is 400 with a message

### Requirement: Run states
Every stored run SHALL be listed with its `status`: `ENDED` once its end is stored, `RUNNING` while it is the active run, and `INTERRUPTED` if it has no end and is not active. Values a run does not have MUST be null. (I-13)

#### Scenario: Active run
- **WHEN** the runs are read while a run is active
- **THEN** it is listed as `RUNNING` with no duration

#### Scenario: Interrupted run
- **WHEN** the backend starts again after ending without shutting down during a run
- **THEN** that run is listed as `INTERRUPTED`, also while a new run is active

### Requirement: Recent runs API
`GET /api/runs/recent` SHALL answer with the three runs created last, newest first, or all there are. Each has the fields of a listed run and `packagesPerHour` (generated packages ÷ (T ÷ 60)), `totalEnergyWh`, `expectedPackages`, `generatedPackages` and `differencePercent` = (generated − expected) ÷ expected × 100. A run without stored results MUST have null for all of these. (ANA-2, I-16)

#### Scenario: Three most recent
- **WHEN** four runs are stored
- **THEN** the answer holds the three created last, newest first

#### Scenario: Difference
- **WHEN** a run was expected to generate 4 packages and generated 3
- **THEN** its `differencePercent` is -25

#### Scenario: No results
- **WHEN** one of the three is active or interrupted
- **THEN** it is included, with null result values

### Requirement: Single run API
`GET /api/runs/{id}` SHALL answer with `id`, `name`, `status`, `timeStarted`, `timeEnded`, `durationMillis`, `parameters` as they were sent at the start, and `results`, which is null unless the run has ended. An ID that is no stored run's, also one that is not a number, MUST be answered 404 with `{"message": "Run not found"}`. Times are ISO-8601 in UTC.

#### Scenario: Stored run
- **WHEN** a stored run is read
- **THEN** its parameters equal those it was started with

#### Scenario: Unknown run
- **WHEN** `/api/runs/999999`, `/api/runs/abc` or `/api/runs/99999999999999999999` is read
- **THEN** the answer is 404 with the message "Run not found"

#### Scenario: No results
- **WHEN** an active or interrupted run is read
- **THEN** `results` is null

### Requirement: Run list view
The view at `/runs`, reachable from the navigation, SHALL list the stored runs newest first, 50 per page, with name, start time in the browser's local time, real duration, s, g and the number of machines with a multiplier other than 1.0, and let the user reach every page. Selecting a run MUST open `/runs/:id`. (ANA-1, I-22)

#### Scenario: Open a run
- **WHEN** a user selects a run in the list, with the mouse or the keyboard
- **THEN** the view of that run opens at `/runs/:id`

#### Scenario: Pages
- **WHEN** more than 50 runs are stored
- **THEN** the user can go to older and newer pages and sees which page is shown and how many runs there are

#### Scenario: No runs
- **WHEN** nothing is stored
- **THEN** the view says that there are no runs yet

#### Scenario: Marks
- **WHEN** the list holds an active and an interrupted run
- **THEN** each is marked as such, and shows `—` as its real duration

### Requirement: Comparison view
The view at `/runs/compare`, reachable from the list, SHALL show the three most recent runs side by side, newest first, with start date and time, real duration, packages per hour, total energy in Wh, expected packages, generated packages and their difference in percent with its sign. Decimals are shown with two places. A missing value MUST show `—`, and active and interrupted runs MUST be marked. (ANA-2)

#### Scenario: Four runs
- **WHEN** four runs are stored
- **THEN** exactly the three most recent are compared, each in a column of its own

#### Scenario: Signs
- **WHEN** differences are positive, negative and zero
- **THEN** they show as for example `+5.00 %`, `-25.00 %` and `0.00 %`

#### Scenario: Fewer than three
- **WHEN** one run is stored, or none
- **THEN** the one run is shown in one column, or the view says that there are no runs yet

### Requirement: Run view
The view at `/runs/:id` SHALL show the run's name, its state if active or interrupted, its start time, its stored parameters and, once the run has ended, its results. For an unknown run it MUST say "Run not found". (ANA-3)

#### Scenario: Parameters
- **WHEN** a user opens a stored run
- **THEN** the view shows its name, T, s, g and the six multipliers in process order

#### Scenario: Unknown
- **WHEN** a user opens `/runs/999999` or `/runs/abc`
- **THEN** the view says "Run not found"

#### Scenario: Active run
- **WHEN** a user opens the active run and it then ends
- **THEN** the view first says that the results appear when it ends, and then shows them without a reload

#### Scenario: Interrupted run
- **WHEN** a user opens an interrupted run
- **THEN** the view says that it has no results

### Requirement: Run views stay current
The list, the comparison and a run view SHALL show a run's start and end without a reload, and MUST load again after a lost connection returns. When loading fails, they MUST say so and offer to try again.

#### Scenario: A run starts and ends
- **WHEN** a run is started and later ends while one of these views is open
- **THEN** the view shows it as active and then as ended by itself

#### Scenario: Loading fails
- **WHEN** the backend cannot be reached while a view loads
- **THEN** the view says so, and trying again loads it

### Requirement: Results in the API
The `results` of an ended run SHALL hold every result of SRS Table 4.3. Completed packages, packages per colour, average lead time and energy per package MUST be computed on each request from the stored package records and totals. They equal what the simulation reported at the end. The average lead time is null with no completed package. (ANA-3, I-15)

#### Scenario: As simulated
- **WHEN** a stored run is read
- **THEN** each result equals that of the simulation at its end

#### Scenario: Nothing completed
- **WHEN** a run ended before any package was completed
- **THEN** `completedPackages` is 0 and `averageLeadTimeSeconds` null

### Requirement: Machine figures
The `results` SHALL list the six machines in process order with energy, share of the total energy in percent, energy per generated package, overheating events and processed packages, and name every machine with the most overheating events, in process order. A share or energy per package MUST be 0 when its divisor is 0, and no machine is named when none overheated. (ANA-5, I-18)

#### Scenario: One machine
- **WHEN** only `VacuumGripper01` overheated, twice
- **THEN** it alone is named

#### Scenario: Tie
- **WHEN** two machines have the same most overheating events
- **THEN** both are named, in process order

#### Scenario: No overheating
- **WHEN** no machine overheated
- **THEN** no machine is named

#### Scenario: Shares
- **WHEN** a run used energy
- **THEN** the six shares add up to 100 percent

### Requirement: Results shown
The view SHALL show every result of SRS Table 4.3 of an ended run, with energies, throughputs and times with two decimals and the average lead time `—` with no completed package. The energy series per hour and per minute MUST both be available as values. (ANA-3)

#### Scenario: AC-4
- **WHEN** a user opens a run with the parameters of AC-4
- **THEN** it shows 40 expected, 36 generated and 33 completed packages, 36 packages in hour 0, a real throughput of 36.00 per hour, a real time per package of 1.67 min and a total energy within 5 % of 293.40 Wh

#### Scenario: All values
- **WHEN** a user opens the values of the energy series
- **THEN** the energy of each hour and of each of the latest minutes is listed

### Requirement: Result charts
The view of an ended run SHALL chart overheating events per machine, packages per simulated hour, estimated against real throughput, estimated against real time per package, total energy over simulated time and energy per machine. Each chart MUST also be described in text. (ANA-4)

#### Scenario: All charts
- **WHEN** a user opens an ended run
- **THEN** the six charts are drawn

### Requirement: Energy over time
The chart of total energy over simulated time SHALL show the energy of each interval, not a running sum: of each minute when T is at most 300 minutes, and of each hour otherwise. A run ended early has no interval after its end. (ANA-4, I-17)

#### Scenario: 300 and 301 minutes
- **WHEN** runs with T = 300 and T = 301 minutes are opened
- **THEN** the first is charted per minute and the second per hour, and the chart says which

### Requirement: Machine table
The view of an ended run SHALL list for each machine in process order its energy in Wh, its share of the total energy in percent, its energy per generated package in Wh, its overheating events and its processed packages, and name the machine or all tied machines with the most overheating events. When none overheated it MUST say so. (ANA-5, I-18)

#### Scenario: Named
- **WHEN** one machine, or several tied ones, overheated most
- **THEN** the view names it or all of them with their number of events

#### Scenario: Nothing overheated
- **WHEN** no machine overheated
- **THEN** the view says that no machine overheated
