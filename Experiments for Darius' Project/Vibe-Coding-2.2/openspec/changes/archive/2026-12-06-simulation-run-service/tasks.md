## 1. Request handling

- [x] 1.1 Write `RunRequest`, `InvalidRequestException` and `RunRequestParser` (strict types, SIM-1, I-9, SIM-9 defaults)
- [x] 1.2 Write `RealPacer`

## 2. Persistence and views

- [x] 2.1 Add the four tables to `schema.sql` and write `SimulationRepository`
- [x] 2.2 Write the JSON view records

## 3. Run engine and API

- [x] 3.1 Share `ModelRunner.firstFailure`; write `ActiveRun` and `SimulationService` (full and partial runs, tick, results, failure handling)
- [x] 3.2 Write `SimulationController` (POST, GET list, GET one, 400 and 404)

## 4. Tests

- [x] 4.1 Write `RealPacerTest` and `RunRequestParserTest`
- [x] 4.2 Write the service and API tests: AC-5, AC-6, AC-7, AC-8, speed independence, agreement with the model, seeds, concurrency, mid-run view, validation, persistence, ING-7, PER-4, robustness

## 5. Verification

- [x] 5.1 Run `gradle build`; check a `curl` POST of the AC-5 configuration finishes about 1 s later with 144 Wh; update `README.md`
