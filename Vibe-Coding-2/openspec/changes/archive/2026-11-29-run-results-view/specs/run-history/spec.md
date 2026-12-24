# Spec Delta

## MODIFIED Requirements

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

## ADDED Requirements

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
