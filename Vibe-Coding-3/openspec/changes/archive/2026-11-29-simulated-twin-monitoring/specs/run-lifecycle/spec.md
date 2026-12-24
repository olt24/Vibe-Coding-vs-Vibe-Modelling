# Spec Delta

## MODIFIED Requirements

### Requirement: Run status
`GET /api/simulation` SHALL answer with `running`, `runId`, `parameters`, `elapsedSimulatedSeconds`, `totalSimulatedSeconds`, `percentageDone`, `expectedPackages`, `generatedPackages`, `completedPackages`, `overheatingEvents` and `machines`. It tells of the active run, else of the run that ended last since the backend started, else all but `running` are null. It MUST answer while a run's results are being stored. (SIM-6, MON-2, MON-3)

#### Scenario: During a run
- **WHEN** the status is read during a run
- **THEN** `running` is true and the values are those of the run now, at most 200 ms old

#### Scenario: After a run
- **WHEN** the status is read after a run has ended
- **THEN** `running` is false and the values are those at its end

#### Scenario: No run yet
- **WHEN** no run has been started since the backend started
- **THEN** `running` is false and every other value is null

#### Scenario: Simulated machines
- **WHEN** the status of a run is read
- **THEN** `machines` lists the six machines in process order, each with `machineName`, `state`, `stateName` of SRS Table 4.2, `heldPackage` as `{"id", "colour"}` or null, `heatLevel`, `overloadPercentage` and `overheatingCounter`
