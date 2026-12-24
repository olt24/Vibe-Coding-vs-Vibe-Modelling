# Spec Delta

## Purpose

Defines how a user finds, compares and opens the stored simulation runs, through the API and in the views at `/runs`, `/runs/compare` and `/runs/:id`.

## ADDED Requirements

### Requirement: State of a stored run
Each run the API returns SHALL have a `state`: `ENDED` once its results are stored; `ACTIVE` while it is the run going on, until its results are stored; otherwise `INTERRUPTED`, a run that has no results and will get none (PLAN.md I-13). An active run SHALL never be shown as interrupted.

#### Scenario: Active, then ended
- **WHEN** a run is read while it is active and again after it has ended
- **THEN** its state is `ACTIVE`, then `ENDED`

#### Scenario: Left by an earlier start
- **WHEN** FT-DT was killed during a run and starts again
- **THEN** that run's state is `INTERRUPTED`, also while another run is active

#### Scenario: Results not stored
- **WHEN** storing a run's results failed
- **THEN** its state is `INTERRUPTED`

#### Scenario: While a run starts or ends
- **WHEN** runs are read while a run is starting or its results are being stored
- **THEN** that run is not shown as interrupted

### Requirement: Run list API
`GET /api/runs?page=p&size=n` SHALL return `total`, the number of stored runs, and `runs`: page p, from 0, of n runs (1 to 100; defaults 0 and 50), newest first. Each has `id`, `name`, `state`, `timeCreated`, `durationMillis` (null while there is none), `speedMultiplier`, `packageGenerationInterval` and `adjustedMachines`, the number with m ≠ 1.0. Other values of p or n SHALL be refused with 400 and a message.

#### Scenario: Newest first, by pages
- **WHEN** 120 runs are stored and pages 0, 1 and 2 of 50 are requested
- **THEN** they hold the runs from the newest to the oldest, 50, 50 and 20, each page with `total` 120

#### Scenario: Beyond the last page
- **WHEN** a page after the last is requested
- **THEN** `runs` is empty and `total` is unchanged

#### Scenario: Machines with another speed
- **WHEN** a run has m = 0.5 for one machine, 2.0 for another and 1.0 for the rest
- **THEN** its `adjustedMachines` is 2

#### Scenario: Invalid page or size
- **WHEN** `page` is negative or not a whole number, or `size` is 0, above 100 or not a whole number
- **THEN** the answer is 400 with `{"message": "..."}`

### Requirement: Recent runs API
`GET /api/runs/recent` SHALL return the three most recent runs at most, newest first, each with `id`, `name`, `state`, `timeCreated`, `durationMillis`, `packagesPerHour` (N ÷ (T ÷ 60), PLAN.md I-16), `totalEnergy` in Wh, `expectedPackages`, `generatedPackages` and `differencePercent`, (generated − expected) ÷ expected × 100. A figure a run does not have SHALL be null.

#### Scenario: More than three runs
- **WHEN** four runs are stored
- **THEN** the three newest are returned, and not the oldest

#### Scenario: Difference
- **WHEN** a run expected 150 packages and generated 147, and another expected 2 and generated 3
- **THEN** `differencePercent` is -2 and 50

#### Scenario: No results
- **WHEN** a run is active or interrupted
- **THEN** its duration, results and difference are null

#### Scenario: Fewer runs
- **WHEN** two runs or none are stored
- **THEN** two or none are returned

### Requirement: One run API
`GET /api/runs/{id}` SHALL return the run's `id`, `name`, `state`, `timeCreated`, `timeEnded`, `durationMillis` and its `parameters` as they were given. An ID that no run has, also one that is not a whole number, SHALL be answered with 404 and `{"message": "Run not found"}`.

#### Scenario: Stored run
- **WHEN** a stored run is requested
- **THEN** its parameters equal those it was started with

#### Scenario: Unknown ID
- **WHEN** `/api/runs/999999`, `/api/runs/abc`, `/api/runs/-1` or an ID too large for a run is requested
- **THEN** the answer is 404 with the message "Run not found"

### Requirement: List view
The view at `/runs` SHALL list all stored runs, newest first, 50 to a page, with name, start time in the browser's local time, real duration as h:mm:ss, s, g and the number of machines with m ≠ 1.0 (ANA-1, PLAN.md I-22). It SHALL mark active and interrupted runs and show "—" for a missing value. Selecting a run, also with the keyboard, SHALL open `/runs/:id`.

#### Scenario: Selecting a run
- **WHEN** the user selects a run in the list
- **THEN** the address is `/runs/` with its ID and the run is shown

#### Scenario: Pages
- **WHEN** more than 50 runs are stored
- **THEN** the view says which of how many it shows, and offers the other pages, each with an address of its own

#### Scenario: Missing duration
- **WHEN** a run is active or interrupted
- **THEN** it is marked as such and its real duration shows "—"

#### Scenario: No runs
- **WHEN** no run is stored
- **THEN** the view says so, with a link to the simulation view

#### Scenario: Page without runs
- **WHEN** the address names a page after the last
- **THEN** the view says that this page has no runs and links to the first

### Requirement: Comparison view
The view at `/runs/compare` SHALL show the three most recent runs side by side, newest first, each named and linked, with start date and time, real duration, packages per hour and total energy in Wh (two decimals), expected and generated packages and their difference in % with its sign and two decimals (ANA-2). It SHALL mark active and interrupted runs and show "—" for missing values.

#### Scenario: Three of more
- **WHEN** four runs are stored
- **THEN** exactly the three newest are compared

#### Scenario: Signs
- **WHEN** the differences are 50, -2 and 0
- **THEN** they show +50.00 %, -2.00 % and 0.00 %

#### Scenario: Narrow window
- **WHEN** the window is 360 px wide
- **THEN** the three runs are still side by side, without anything scrolling sideways

#### Scenario: Fewer than three
- **WHEN** one or two runs are stored
- **THEN** those are shown, and the view says how many there are to compare

#### Scenario: None
- **WHEN** no run is stored
- **THEN** the view says so instead of showing a comparison

### Requirement: Run view
The view at `/runs/:id` SHALL show the run's name, its state if active or interrupted, and its stored parameters: T as days, hours and minutes and in minutes, s, g and m of each machine in process order. For an ID that no run has it SHALL say "Run not found".

#### Scenario: Stored run
- **WHEN** a user opens a stored run, also directly by its address
- **THEN** its name and parameters are shown

#### Scenario: Unknown ID
- **WHEN** a user opens `/runs/999999`
- **THEN** the view says "Run not found"

### Requirement: Views follow the runs
The three views SHALL reload what they show when a run starts or ends, wherever that happens, without a page reload, and again after the connection to the backend returns. A request that fails SHALL be reported with a way to try again, keeping what was loaded before.

#### Scenario: Run starts elsewhere
- **WHEN** a run is started in another tab while the list is open
- **THEN** it appears at the top, marked as active

#### Scenario: Connection returns during a run
- **WHEN** the connection is lost and returns while the same run is still active
- **THEN** the view loads again

#### Scenario: Very short run
- **WHEN** a run starts and ends too quickly to be seen as active
- **THEN** the views show it, with its results

#### Scenario: Request fails
- **WHEN** loading fails
- **THEN** the view says why and offers to try again
