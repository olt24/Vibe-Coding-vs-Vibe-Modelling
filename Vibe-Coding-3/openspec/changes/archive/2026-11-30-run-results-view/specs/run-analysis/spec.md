# Spec Delta

## MODIFIED Requirements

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

## ADDED Requirements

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
