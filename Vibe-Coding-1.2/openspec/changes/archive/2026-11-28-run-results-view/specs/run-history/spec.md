# Spec Delta

## MODIFIED Requirements

### Requirement: Run view
The view at `/runs/:id` SHALL show the run's name, its state if active or interrupted, and its stored parameters: T as days, hours and minutes and in minutes, s, g and m of each machine in process order. For an ID that no run has it SHALL say "Run not found".

#### Scenario: Stored run
- **WHEN** a user opens a stored run, also directly by its address
- **THEN** its name and parameters are shown

#### Scenario: Unknown ID
- **WHEN** a user opens `/runs/999999`
- **THEN** the view says "Run not found"

#### Scenario: Active run
- **WHEN** a user opens the run that is going on
- **THEN** the view shows its parameters and says that the results appear when it ends, and shows them by itself once it has ended

#### Scenario: Interrupted run
- **WHEN** a user opens an interrupted run
- **THEN** the view shows its parameters and says that it has no results

## ADDED Requirements

### Requirement: Results of a run
`GET /api/runs/{id}` SHALL include `results`, null unless the run has ended, with every result of SRS Table 4.3: expected, generated and completed packages; estimated and real throughput; estimated and real time per package; packages per hour and per colour; average lead time in seconds; total energy and energy per package; the energy per hour and per minute; and per machine its energy, `overheatingCounter` and `processedSteps`.

#### Scenario: Same as the simulation
- **WHEN** an ended run is requested
- **THEN** every result equals that of the simulation at its end, with the machines in process order

#### Scenario: Without results
- **WHEN** an active or interrupted run is requested
- **THEN** `results` is null

#### Scenario: Stopped run
- **WHEN** a run was stopped before T
- **THEN** its energy series end at the stop, and its throughput and times per package are over the configured T

### Requirement: Figures computed when shown
Completed packages, packages per colour, average lead time and energy per package SHALL be computed on each request from the stored packages and totals (PLAN.md I-15). The lead time is over completed packages, null without one. The number of queries SHALL not grow with the number of packages or runs.

#### Scenario: Computed from the packages
- **WHEN** the stored packages of a run are 3, of which 2 are completed after 100 s and 200 s
- **THEN** completed is 2 and the average lead time 150 s

#### Scenario: No completion
- **WHEN** no package of a run was completed
- **THEN** completed is 0 and the average lead time null

#### Scenario: Largest run
- **WHEN** a run with 525,600 packages is requested
- **THEN** it is answered with the figures over all of them

### Requirement: Analysis per machine
The results SHALL list the six machines in process order with their energy in Wh, `energyShare` (% of total energy), `energyPerPackage` (energy ÷ generated packages), overheating events and processed packages, a share or per-package figure being 0 where its divisor is 0. `mostOverheated` SHALL name every machine with the highest number of overheating events, in process order, and none if no machine overheated (PLAN.md I-18).

#### Scenario: One machine
- **WHEN** VacuumGripper01 overheated twice and no other machine did
- **THEN** `mostOverheated` is VacuumGripper01

#### Scenario: Tie
- **WHEN** several machines share the highest number of overheating events
- **THEN** `mostOverheated` names all of them, in process order

#### Scenario: No overheating
- **WHEN** no machine overheated
- **THEN** `mostOverheated` is empty

#### Scenario: Nothing to divide by
- **WHEN** the total energy or the number of generated packages is 0
- **THEN** the figures divided by it are 0

### Requirement: Results in the run view
For an ended run the view SHALL show every result of SRS Table 4.3 as text, with energies, throughput, times and shares to two decimals (ANA-3); the energy series is the one it charts. It SHALL give the average lead time "—" without a completion.

#### Scenario: Acceptance case AC-4
- **WHEN** a run with T = 60 min, s = 60, g = 1.5 and every m = 1 has ended
- **THEN** the view shows, within the tolerances of SRS chapter 7, 40 expected, 36 generated and 33 completed packages, packages per hour 36, a real throughput of 36.00, a real time per package of 1.67 min and about 293.40 Wh, and names VacuumGripper01 with 2 overheating events

### Requirement: Charts of a run
The view SHALL chart overheating events per machine; packages per simulated hour; estimated against real throughput; estimated against real time per package; total energy over simulated time; and energy per machine (ANA-4). The energy chart SHALL show the energy used in each simulated minute if T is at most 300 min, and in each simulated hour otherwise, each value on its own, not cumulative (PLAN.md I-17).

#### Scenario: Six charts
- **WHEN** the view shows an ended run
- **THEN** it shows the six charts, each named, with the values of that run

#### Scenario: T of 300 min
- **WHEN** a run has T = 300 min
- **THEN** the energy chart shows its values per minute, and says so

#### Scenario: T of 301 min
- **WHEN** a run has T = 301 min
- **THEN** the energy chart shows its values per hour, and says so

#### Scenario: Stopped early
- **WHEN** a run of T = 600 min was stopped after 90.5 min
- **THEN** the energy chart shows two hourly values, ending with the hour of the stop

### Requirement: Readable axes
No label of a chart's axis SHALL be cut off, also at 360 px width, and an axis that counts or numbers events, packages, hours or minutes SHALL show whole numbers only.

#### Scenario: Few values
- **WHEN** a run has one hour of packages and at most two overheating events per machine
- **THEN** the axes show whole numbers, and every label is shown whole

### Requirement: Table per machine
The view SHALL list per machine, in process order, its energy in Wh, share of total energy in %, energy per generated package in Wh, overheating events and processed packages, with two decimals for energies and shares, and SHALL name the machine, or every tied machine, with the most overheating events, or say that no machine overheated (ANA-5).

#### Scenario: Table
- **WHEN** the view shows an ended run
- **THEN** the table has the six machines in process order with these five figures

#### Scenario: Phone
- **WHEN** the window is 360 px wide
- **THEN** all five figures of every machine are visible without scrolling sideways

#### Scenario: Most overheating
- **WHEN** one machine, or several tied ones, overheated most
- **THEN** the view names it, or all of them, with their number of events

#### Scenario: None
- **WHEN** no machine overheated
- **THEN** the view says that no machine overheated
