## 1. Model types

- [x] 1.1 Write `Colour`, `PackageOrder`, `SimConfig`, `Workpiece`, `Batch` and the constants
- [x] 1.2 Write `Transition`, `SlotAttributes`, `SlotDefinition` and the `Slots` catalog of Table 4.1
- [x] 1.3 Write `Pacer`, `InstantPacer`, `ActionLog` and `SlotResult`

## 2. Processing

- [x] 2.1 Write `SlotProcessor` (transitions, extra times, errors and retries, results, snapshot)
- [x] 2.2 Write `ModelRunner` and `RunResult` (full and partial runs)

## 3. Tests

- [x] 3.1 Write catalog and batch tests
- [x] 3.2 Write slot processor tests (effects, extra times, errors, stop, pacing, snapshot, logs)
- [x] 3.3 Write runner tests (Table 7.2, AC-6, AC-7, AC-8, equal seeds, first failure)

## 4. Verification

- [x] 4.1 Run `gradle build` and check `gradle bootRun` still starts; document the model in `README.md`
